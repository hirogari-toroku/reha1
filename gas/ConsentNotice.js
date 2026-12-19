// 重要事項説明の同意フォームに回答が届いたら、管理者のLINEへ1通知らせる（2026-12-19）。
//
// 仕組みは利用者登録フォームと同じ：フォームの回答先スプレッドシートに「フォーム送信時」トリガーを付ける。
// FormApp を使わないので、スクリプトに新しい権限（再承認）は要らない。
// 回答先スプレッドシートのIDは公開リポジトリに書かず、スクリプトプロパティに置く。
//
// 通知に載せるのは「利用者のお名前・説明者・送信日時」だけ。そのほかの回答内容は送らない。
// 送信に失敗しても止めず、結果は sendPushMessage_ が「LINE送受信ログ」に残す。

const CONSENT_FORM_SPREADSHEET_PROPERTY = "CONSENT_FORM_RESPONSE_SPREADSHEET_ID";
const CONSENT_FORM_TRIGGER_HANDLER = "handleConsentFormSubmit";

function handleConsentFormSubmit(e) {
  return notifyAdminConsentFormSubmitted_(e);
}

function notifyAdminConsentFormSubmitted_(event) {
  try {
    if (!ADMIN_LINE_USER_ID) {
      return { success: false, message: "管理者のLINEユーザーIDが未設定です。" };
    }
    const ss = SpreadsheetApp.openById(MAIN_SPREADSHEET_ID);
    const text = buildConsentFormNoticeText_(event);
    const result = sendPushMessage_(ss, ADMIN_LINE_USER_ID, "管理者通知", text);
    return {
      success: !!(result && result.success),
      message: result && result.message ? result.message : (result && result.success ? "管理者へ通知しました。" : "管理者への通知に失敗しました。")
    };
  } catch (error) {
    const message = error && error.message ? error.message : String(error);
    console.error("notifyAdminConsentFormSubmitted_ failed: " + message);
    return { success: false, message: "管理者への通知に失敗しました：" + message };
  }
}

// 例：「重要事項説明の同意：山田 花子 様（説明者 佐藤）12/19 18:06」
function buildConsentFormNoticeText_(event) {
  const named = (event && event.namedValues) || {};
  const userName = findConsentFormAnswer_(named, [
    /利用者.*(名前|氏名)/,
    /^(お名前|氏名|名前)/
  ], [/入力/, /説明/]) || "（お名前未取得）";
  const explainer = findConsentFormAnswer_(named, [
    /説明.*(スタッフ|担当|者)/,
    /担当.*スタッフ/
  ], []);
  const when = formatConsentFormTimestamp_(findConsentFormAnswer_(named, [/タイムスタンプ|Timestamp/i], []));
  return "重要事項説明の同意：" + userName + " 様" +
    (explainer ? "（説明者 " + explainer + "）" : " ") +
    when;
}

// 質問のタイトルは少しずつ変わることがあるので、言葉の一部で探す。
function findConsentFormAnswer_(named, patterns, excludes) {
  const keys = Object.keys(named);
  for (let p = 0; p < patterns.length; p++) {
    for (let k = 0; k < keys.length; k++) {
      const key = String(keys[k]).trim();
      if (!patterns[p].test(key)) continue;
      if (excludes.some(ex => ex.test(key))) continue;
      const raw = named[keys[k]];
      const value = String(Array.isArray(raw) ? raw.join(" ") : (raw == null ? "" : raw)).trim();
      if (value) return value;
    }
  }
  return "";
}

function formatConsentFormTimestamp_(text) {
  const m = String(text || "").match(/(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})\s+(\d{1,2}):(\d{2})/);
  if (m) {
    return Number(m[2]) + "/" + Number(m[3]) + " " + ("0" + Number(m[4])).slice(-2) + ":" + m[5];
  }
  return Utilities.formatDate(new Date(), "Asia/Tokyo", "M/d HH:mm");
}

function extractSpreadsheetIdFromText_(text) {
  const s = String(text || "").trim();
  const m = s.match(/\/spreadsheets\/d\/([a-zA-Z0-9_-]{20,})/);
  if (m) return m[1];
  return /^[a-zA-Z0-9_-]{20,}$/.test(s) ? s : "";
}

// 管理者メニュー：回答先スプレッドシートのURLを聞いて、トリガーを付け直す。
function setupConsentFormNoticeTrigger() {
  const ui = SpreadsheetApp.getUi();
  const props = PropertiesService.getScriptProperties();
  const current = props.getProperty(CONSENT_FORM_SPREADSHEET_PROPERTY) || "";
  const response = ui.prompt(
    "重要事項説明の同意フォーム：LINE通知の設定",
    "同意フォームの回答先スプレッドシートのURLを貼ってください。\n" +
      "（フォームの「回答」タブ →「スプレッドシートにリンク」で作ったもの）\n" +
      (current ? "空欄のままOKを押すと、いま登録されているシートで付け直します。\n" : "") +
      "\n回答が届くたびに、管理者のLINEへ「お名前・説明者・送信日時」だけを1通送ります。",
    ui.ButtonSet.OK_CANCEL
  );
  if (response.getSelectedButton() !== ui.Button.OK) {
    ui.alert("同意フォームの通知設定はキャンセルしました。");
    return;
  }
  const input = String(response.getResponseText() || "").trim();
  const id = input ? extractSpreadsheetIdFromText_(input) : current;
  if (!id) {
    ui.alert("スプレッドシートのURLを読み取れませんでした。URLをそのまま貼ってください。");
    return;
  }
  const result = setupConsentFormNoticeTriggerCore_(id);
  ui.alert(result.message);
}

function setupConsentFormNoticeTriggerCore_(spreadsheetId) {
  const id = String(spreadsheetId || "").trim();
  if (!id) return { success: false, message: "回答先スプレッドシートが未登録です。" };
  // 他のフォームの回答先と同じシートだと、そちらの回答でも通知が飛ぶので断る。
  if (id === MAIN_SPREADSHEET_ID || id === USER_QUESTIONNAIRE_SPREADSHEET_ID) {
    return {
      success: false,
      message: "そのスプレッドシートは他の処理で使っています。同意フォーム専用の回答先スプレッドシートを指定してください。"
    };
  }
  const sourceSs = SpreadsheetApp.openById(id);
  let deletedCount = 0;
  ScriptApp.getProjectTriggers().forEach(trigger => {
    if (trigger.getHandlerFunction() === CONSENT_FORM_TRIGGER_HANDLER) {
      ScriptApp.deleteTrigger(trigger);
      deletedCount++;
    }
  });
  ScriptApp.newTrigger(CONSENT_FORM_TRIGGER_HANDLER).forSpreadsheet(sourceSs).onFormSubmit().create();
  PropertiesService.getScriptProperties().setProperty(CONSENT_FORM_SPREADSHEET_PROPERTY, id);
  return {
    success: true,
    message:
      "同意フォームのLINE通知トリガーを設定しました。\n" +
      "回答先：" + sourceSs.getName() + "\n" +
      "既存トリガー削除：" + deletedCount + "件\n" +
      "新規トリガー作成：1件\n" +
      "次回以降、同意フォームに回答が届くと管理者のLINEへ1通送ります。"
  };
}
