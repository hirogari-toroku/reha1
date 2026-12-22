// スタッフによる利用者の代理登録（2026-12-22）。
//
// 利用者がLINE登録やフォーム入力をしなくても始められるように、スタッフが
// 「お名前・住所・生年月日」の3つだけを入力して利用者マスタへ登録する。
// 同じ画面で、料金と振込先（入金口座）をスタッフが見て、口頭やコピーで伝えられる。
//
// 住所・生年月日を書き込み、振込先を返すので、画面が名乗るIDは信用せず、
// LINEのアクセストークンで本人を確かめてからスタッフか管理者だけに許可する。
// 振込先は公開リポジトリに書かず、スクリプトプロパティに置く（メニューから設定）。

const USER_BIRTH_DATE_HEADER = "生年月日";
const PAYMENT_ACCOUNT_PROPERTY = "USER_PAYMENT_ACCOUNT_TEXT";
const PAYMENT_DEADLINE_TEXT = "ご利用日の2日前まで";

function staffProxyRequest_(data) {
  try {
    const profile = userLinkVerify_(data.accessToken);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const operator = staffProxyOperatorName_(ss, profile);
    if (data.action === "staffPaymentGuide") {
      return Object.assign({ success: true }, buildPaymentGuide_());
    }
    return staffRegisterUser_(ss, operator, data);
  } catch (error) {
    if (!error.userLinkSafe) console.error("staffProxyRequest_ failed: " + (error && error.message ? error.message : error));
    return { success: false, message: error.userLinkSafe
      ? error.message
      : "処理に失敗しました。もう一度押しても続く場合は、管理者へご連絡ください。" };
  }
}

// キャッシュを使わず毎回マスタを見る（外したスタッフが、しばらく登録できてしまうのを防ぐ）。
function staffProxyOperatorName_(ss, profile) {
  const staffName = getStaffName_(ss, profile.userId);
  if (staffName && staffName !== "未登録") return String(staffName);
  if (isAdminLiffUser_(ss, profile.userId)) return "管理者";
  return userLinkFail_("代理登録は、登録済みのスタッフだけが使えます。");
}

function staffProxyText_(value, label, maxLength) {
  const text = String(value == null ? "" : value).replace(/[\s　]+/g, " ").trim();
  if (!text) userLinkFail_(label + "を入力してください。");
  if (text.length > maxLength) userLinkFail_(label + "が長すぎます。");
  // 先頭が記号だとスプレッドシートで数式として動くため受け付けない。
  if (/^[=+\-@'＝＋－＠]/.test(text)) userLinkFail_(label + "の先頭の記号を消してください。");
  return text;
}

// "yyyy-MM-dd" を確かめて、シートに書く "yyyy/MM/dd" で返す。
function staffProxyBirthDate_(value) {
  const match = String(value || "").trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) userLinkFail_("生年月日を選んでください。");
  const year = Number(match[1]), month = Number(match[2]), day = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (year < 1900 || date.getMonth() !== month - 1 || date.getDate() !== day || date.getTime() > Date.now()) {
    userLinkFail_("生年月日を確認してください。");
  }
  return match[1] + "/" + match[2] + "/" + match[3];
}

function staffRegisterUser_(ss, operator, data) {
  const userName = staffProxyText_(data.userName, "お名前", 60);
  const nameKey = normalizeName_(userName);
  if (!nameKey) userLinkFail_("お名前を確認してください。");
  const address = staffProxyText_(data.address, "住所", 200);
  const birthDate = staffProxyBirthDate_(data.birthDate);

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) userLinkFail_("登録が混み合っています。少し待ってからもう一度押してください。");
  try {
    const sheet = ss.getSheetByName(USER_MASTER_SHEET_NAME);
    if (!sheet) userLinkFail_("利用者マスタを確認できません。管理者へご連絡ください。");
    ensureUserMasterBaseColumns_(sheet);
    ensureHeaderColumn_(sheet, USER_BIRTH_DATE_HEADER);
    const headerMap = getHeaderColumnMap_(sheet);
    const nameCol = getColumnIndex_(headerMap, ["利用者名", "氏名", "名前"], 0);
    // 予定・回数券・給与は氏名で照合するので、同じ氏名は2人登録しない（二度押しもここで止まる）。
    if (getExistingUserNameMap_(sheet, nameCol)[nameKey]) {
      return { success: false, duplicate: true,
        message: userName + " 様は、すでに登録されています。今登録した方なら完了しています。同姓同名の別の方は、管理者へご連絡ください。" };
    }

    const rowNumber = sheet.getLastRow() + 1;
    if (rowNumber > sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(), 20);
    // 参照用の数式が入った列に触れないよう、必要なセルだけを書く。氏名は最後に書く
    // （途中で失敗しても、氏名のない行は利用者として扱われない）。
    const registeredOn = Utilities.formatDate(new Date(), "Asia/Tokyo", "yyyy/MM/dd");
    [
      [["住所", "ご住所"], address],
      [[USER_BIRTH_DATE_HEADER], birthDate],
      [["状態"], "利用中"],
      // この画面で新料金を案内して登録するので、「要確認」ではなく新料金で始める。
      [[USER_PRICING_HEADER], NEW_PRICING],
      [["その他", "備考"], registeredOn + " " + operator + "が代理登録"]
    ].forEach(([headers, value]) => {
      const col = getColumnIndex_(headerMap, headers, -1);
      if (col >= 0) sheet.getRange(rowNumber, col + 1).setValue(value);
    });
    sheet.getRange(rowNumber, nameCol + 1).setValue(userName);
    ensureUserMasterIds_(ss);
    SpreadsheetApp.flush();
    bumpReadCache_("adminData");
  } finally {
    lock.releaseLock();
  }

  // ここから先が失敗しても登録は済んでいるので、結果は成功のまま返す。
  try {
    appendUserRegistrationLog_(ss, { receivedAt: new Date(), userName: userName, status: "完了",
      importMessage: "スタッフの代理登録（" + operator + "）", lineMessage: "", idMessage: "",
      referralMessage: "", liffMessage: "", errorMessage: "" });
  } catch (error) {
    console.error("staffRegisterUser_ log failed: " + error);
  }
  let notified = false;
  try {
    // 住所・生年月日は送らない。
    notified = !!sendPushMessage_(ss, ADMIN_LINE_USER_ID, "管理者通知",
      "【利用者の代理登録】\n氏名：" + userName + "\n入力：" + operator +
      "\n利用者マスタへ登録済みです。管理画面で担当スタッフとの紐づけをお願いします。").success;
  } catch (error) {
    console.error("staffRegisterUser_ notice failed: " + error);
  }
  return Object.assign({ success: true, message: userName + " 様を登録しました。料金と振込先をお伝えください。" +
    (notified ? "" : "\n管理者へのLINE通知を確認できませんでした。登録したことを管理者へお知らせください。") },
    buildPaymentGuide_());
}

// 金額は回数券の換算と同じ対応表から取り、案内と計算がずれないようにする。
function buildPaymentGuide_() {
  const price = label => {
    const item = NEW_PRICING_COUPON_ITEMS.find(entry => entry.label === label);
    return String(item.amount).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "円";
  };
  const account = String(PropertiesService.getScriptProperties().getProperty(PAYMENT_ACCOUNT_PROPERTY) || "").trim();
  return {
    accountReady: !!account,
    guideText: [
      "【ひろがり 料金とお振込のご案内】",
      "初回：" + price("初回"),
      "2回目以降：1回 " + price("単発"),
      "回数券（4回分）：" + price("4回セット"),
      "※1回60分。税込・交通費込みです。",
      "",
      "お振込先：" + (account || "別途ご案内します"),
      "ご入金の期日：" + PAYMENT_DEADLINE_TEXT
    ].join("\n")
  };
}

// 管理者メニュー：スタッフの画面に出す振込先を設定する。
function setupUserPaymentAccount() {
  const ui = SpreadsheetApp.getUi();
  const props = PropertiesService.getScriptProperties();
  const current = props.getProperty(PAYMENT_ACCOUNT_PROPERTY) || "";
  const response = ui.prompt(
    "利用者へ案内する振込先の設定",
    "銀行名・支店名・種別・番号・名義を1行で入力してください。\n" +
      "登録済みスタッフの代理登録画面に、このまま表示されます。\n\n" +
      "いまの設定：" + (current || "未設定") + "\n（空欄のままOKを押すと変更しません）",
    ui.ButtonSet.OK_CANCEL
  );
  if (response.getSelectedButton() !== ui.Button.OK) return;
  const text = String(response.getResponseText() || "").trim();
  if (!text) {
    ui.alert("振込先は変更していません。");
    return;
  }
  props.setProperty(PAYMENT_ACCOUNT_PROPERTY, text);
  ui.alert("振込先を設定しました。\n\n" + buildPaymentGuide_().guideText);
}
