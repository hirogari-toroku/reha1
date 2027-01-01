// 口座登録フォームに回答が届いたら、その1件をスタッフマスタへ自動で取り込む（2026-12-27）。
//
// 仕組みは他のフォームと同じ：回答先スプレッドシートに「フォーム送信時」トリガーを付ける。
// 取り込むのは届いた行だけ。毎回すべての行を取り込むと、あとで運営が直した口座が
// 古い回答と食い違い、登録状況が「要確認」に戻ってしまうため。
// 登録済みの口座は上書きしない（違う内容が届いたら「要確認」にして運営が確かめる）。
//
// 運営への通知に載せるのは、氏名・登録状況・足りない項目の名前だけ。口座の内容とマイナンバーは送らず、ログにも書かない。

const BANK_FORM_TRIGGER_HANDLER = "handleStaffBankFormSubmit";

function handleStaffBankFormSubmit(e) {
  const ss = SpreadsheetApp.openById(MAIN_SPREADSHEET_ID);
  const staffName = getStaffNameFromFormSubmitEvent_(e);
  const lock = LockService.getScriptLock();
  let locked = false;
  let outcome;
  let myNumber = "";
  try {
    locked = lock.tryLock(30000);
    if (!locked) throw new Error("ほかの処理と重なりました。");
    outcome = importStaffBankFormRow_(ss, e);
    SpreadsheetApp.flush();
  } catch (error) {
    console.error("handleStaffBankFormSubmit failed: " + (error && error.message ? error.message : error));
    outcome = { status: "失敗", missing: [] };
  } finally {
    // 口座の取り込みに失敗しても、マイナンバーは別に登録する。
    myNumber = locked ? saveMyNumberFromForm_(ss, e, staffName) : "未登録（ほかの処理と重なりました）";
    if (locked) lock.releaseLock();
  }
  // 通知に失敗しても、取り込みは終わっているので止めない。
  const notice = notifyStaffBankFormSubmitted_(ss, staffName, outcome, myNumber);
  return { success: outcome.status === "登録済", status: outcome.status, missing: outcome.missing, myNumber: myNumber, notice: notice };
}

function importStaffBankFormRow_(ss, e) {
  const range = e && e.range;
  const rowNumber = range ? range.getRow() : 0;
  if (rowNumber < 2 || range.getSheet().getSheetId() !== STAFF_BANK_QUESTIONNAIRE_SHEET_ID) {
    throw new Error("回答の行を確認できません。");
  }
  const result = importStaffBankQuestionnaireToStaffMasterCore_(ss, rowNumber);
  if (!result.success) throw new Error("取り込めませんでした。");
  if (result.unmatchedCount > 0) return { status: "氏名不一致", missing: [] };
  if (!result.rowNumbers || result.rowNumbers.length !== 1) throw new Error("氏名を読み取れません。");
  if (result.conflictCount > 0) return { status: "登録済みの口座と相違", missing: [] };

  const sheet = ss.getSheetByName(STAFF_SHEET_NAME);
  const cols = getStaffMasterColumnMap_(sheet);
  const row = sheet.getRange(result.rowNumbers[0], 1, 1, sheet.getLastColumn()).getValues()[0];
  const missing = [["銀行コード", cols.bankCode], ["支店番号", cols.branchCode], ["口座番号", cols.accountNumber], ["受取人名（カナ）", cols.receiverName]]
    .filter(item => !String(row[item[1]] || "").trim())
    .map(item => item[0]);
  return { status: missing.length ? "要確認" : "登録済", missing: missing };
}

function buildStaffBankFormNoticeText_(staffName, outcome, myNumber) {
  const lines = ["【口座登録フォームの回答】", "氏名：" + (String(staffName || "").trim() || "（氏名未取得）")];
  if (outcome.status === "登録済") {
    lines.push("スタッフマスタ：登録済");
  } else if (outcome.status === "要確認") {
    lines.push("スタッフマスタ：要確認", "足りない項目：" + outcome.missing.join("、"));
  } else if (outcome.status === "登録済みの口座と相違") {
    lines.push("スタッフマスタ：要確認", "登録済みの口座と違う内容が届きました。上書きしていません。");
  } else if (outcome.status === "氏名不一致") {
    lines.push("スタッフマスタに同じ氏名がないため、取り込んでいません。");
  } else {
    lines.push("自動の取り込みに失敗しました。", "シートのメニュー「口座登録フォームをスタッフマスタへ取込」を実行してください。");
  }
  if (myNumber) lines.push("マイナンバー：" + myNumber);
  return lines.join("\n");
}

function notifyStaffBankFormSubmitted_(ss, staffName, outcome, myNumber) {
  try {
    const result = sendTeamNotice_(ss, buildStaffBankFormNoticeText_(staffName, outcome, myNumber));
    return { success: !!(result && result.success) };
  } catch (error) {
    console.error("notifyStaffBankFormSubmitted_ failed: " + (error && error.message ? error.message : error));
    return { success: false };
  }
}

// 管理者メニュー：トリガーを付ける（何度実行しても1つだけになる）。
function setupStaffBankFormTrigger() {
  const ui = SpreadsheetApp.getUi();
  const answer = ui.alert(
    "口座登録フォームの自動取り込み",
    "口座登録フォームに回答が届くたびに、その回答をスタッフマスタへ取り込み、結果（氏名と登録状況だけ）を通知先のLINEへ送ります。\n設定してよろしいですか？",
    ui.ButtonSet.OK_CANCEL
  );
  if (answer !== ui.Button.OK) {
    ui.alert("自動取り込みの設定はキャンセルしました。");
    return;
  }
  ui.alert(setupStaffBankFormTriggerCore_().message);
}

function setupStaffBankFormTriggerCore_() {
  const sourceSs = SpreadsheetApp.openById(STAFF_BANK_QUESTIONNAIRE_SPREADSHEET_ID);
  const old = ScriptApp.getProjectTriggers().filter(trigger => trigger.getHandlerFunction() === BANK_FORM_TRIGGER_HANDLER);
  old.forEach(trigger => ScriptApp.deleteTrigger(trigger));
  ScriptApp.newTrigger(BANK_FORM_TRIGGER_HANDLER).forSpreadsheet(sourceSs).onFormSubmit().create();
  return {
    success: true,
    message:
      "口座登録フォームの自動取り込みを設定しました。\n" +
      "回答先：" + sourceSs.getName() + "\n" +
      "既存トリガー削除：" + old.length + "件\n" +
      "新規トリガー作成：1件"
  };
}
