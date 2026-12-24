// 銀行の入金の自動取り込みと、入金のお知らせ（2026-12-24）。
//
// 本番VPSが銀行APIで入金を読み、署名を付けてここへ送る。ここでは「入出金明細」に追記し、
// 振込名義から利用者を特定し、回数券を計算し直して、本人・家族と担当スタッフへLINEで知らせる。
// 自動で判断できない入金は「要確認」として残し、本人とスタッフには送らず運営へ知らせる。
//
// このリポジトリは公開なので、署名の鍵はスクリプトプロパティだけに置く。
// 通知は最初「お試し」（全部を管理者1人だけに送る）。メニューから本番に切り替える。

const BANK_DEPOSIT_SECRET_PROPERTY = "BANK_DEPOSIT_SECRET";
const BANK_DEPOSIT_START_PROPERTY = "BANK_DEPOSIT_START_DATE";
const BANK_DEPOSIT_MODE_PROPERTY = "BANK_DEPOSIT_NOTICE_MODE";
const BANK_DEPOSIT_REPLY_PROPERTY = "BANK_DEPOSIT_REPLY";
const BANK_DEPOSIT_LAST_PROPERTY = "BANK_DEPOSIT_LAST_AT";
const BANK_DEPOSIT_ERROR_PROPERTY = "BANK_DEPOSIT_ERROR_NOTIFIED";
const BANK_DEPOSIT_AUTH_PROPERTY = "BANK_DEPOSIT_AUTH_NOTIFIED";
const BANK_DEPOSIT_SIGNATURE_WINDOW_MS = 5 * 60 * 1000;
const BANK_DEPOSIT_ID_HEADER = "銀行明細ID";
const BANK_DEPOSIT_NOTICE_HEADER = "通知";
const BANK_DEPOSIT_ID_PREFIX = "GMO-";
const BANK_DEPOSIT_PENDING = "未通知";
const BANK_DEPOSIT_SENDING = "送信中";
const BANK_DEPOSIT_REVIEW = "要確認";
const BANK_DEPOSIT_REPLY_DAYS = 14;
const BANK_DEPOSIT_AUTH_DAYS = 90;
const BANK_DEPOSIT_AUTH_WARNING_DAYS = 10;

function bankDepositProps_() {
  return PropertiesService.getScriptProperties();
}

function isBankDepositLive_() {
  return bankDepositProps_().getProperty(BANK_DEPOSIT_MODE_PROPERTY) === "live";
}

// ---- 受け取り ----

function bankDepositRequest_(json) {
  if (!verifyBankDepositSignature_(json, Date.now())) return { success: false, message: "unauthorized" };
  try {
    const data = JSON.parse(json.payload);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    if (data.error) {
      notifyBankDepositError_(ss, String(data.error));
      return { success: true, reported: true };
    }
    const result = importBankDeposits_(ss, data.deposits || []);
    const props = bankDepositProps_();
    props.setProperty(BANK_DEPOSIT_LAST_PROPERTY, String(Date.now()));
    if (props.getProperty(BANK_DEPOSIT_ERROR_PROPERTY)) props.deleteProperty(BANK_DEPOSIT_ERROR_PROPERTY);
    warnBankDepositAuthorization_(ss, data.authorizedAt);
    return Object.assign({ success: true }, result);
  } catch (error) {
    console.error("bankDepositRequest_ failed: " + (error && error.stack ? error.stack : error));
    return { success: false, message: "error" };
  }
}

function verifyBankDepositSignature_(json, nowMs) {
  const secret = String(bankDepositProps_().getProperty(BANK_DEPOSIT_SECRET_PROPERTY) || "");
  if (!secret || !json || typeof json.payload !== "string" || typeof json.sig !== "string") return false;
  const ts = Number(json.ts);
  if (!ts || Math.abs(nowMs - ts) > BANK_DEPOSIT_SIGNATURE_WINDOW_MS) return false;
  const bytes = Utilities.computeHmacSha256Signature(json.ts + "." + json.payload, secret, Utilities.Charset.UTF_8);
  const expected = bytes.map(b => ("0" + (b & 0xff).toString(16)).slice(-2)).join("");
  if (expected.length !== json.sig.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ json.sig.charCodeAt(i);
  return diff === 0;
}

// { id, date: "yyyy-MM-dd", summary, amount } だけを受け付ける。
function normalizeBankDeposit_(item) {
  const id = String((item && item.id) || "");
  const date = String((item && item.date) || "");
  const amount = Number(item && item.amount);
  const summary = String((item && item.summary) || "").trim().slice(0, 255);
  if (!/^[0-9A-Za-z]{1,40}$/.test(id) || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  if (!(amount > 0) || Math.floor(amount) !== amount) return null;
  return { id: BANK_DEPOSIT_ID_PREFIX + id, date: date, amount: amount, summary: summary };
}

function importBankDeposits_(ss, deposits) {
  const start = String(bankDepositProps_().getProperty(BANK_DEPOSIT_START_PROPERTY) || "");
  if (!start) throw new Error("入金の取り込み開始日が未設定です。");
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) throw new Error("他の処理と重なりました。次回の取り込みでやり直します。");
  const result = { added: 0, linked: 0, skipped: 0, invalid: 0 };
  let interrupted = [];
  try {
    const sheet = ss.getSheetByName("入出金明細");
    if (!sheet) throw new Error("入出金明細シートがありません。");
    ensureNyushukkinHeader_(sheet);
    ensureBankDepositColumns_(sheet);
    const context = bankDepositContext_(ss);
    const values = sheet.getDataRange().getValues();
    const known = {};
    values.slice(1).forEach((row, index) => {
      if (row[8]) known[String(row[8])] = true;
      // 前回、送信の途中で止まった行。二重に送らないよう、自動では送り直さない。
      if (row[9] === BANK_DEPOSIT_SENDING) interrupted.push({ rowNumber: index + 2, row: row });
    });
    const output = [];
    deposits.forEach(raw => {
      const item = normalizeBankDeposit_(raw);
      if (!item) { result.invalid++; return; }
      if (known[item.id]) return;
      known[item.id] = true;
      if (item.date < start || isNonUserBankDepositSummary_(item.summary)) { result.skipped++; return; }
      const match = classifyBankDeposit_(context, item);
      const manualRow = findManualDepositRow_(values, item, match.userName);
      if (manualRow) {
        sheet.getRange(manualRow, 9, 1, 2).setValues([[item.id, "手入力済み（通知なし）"]]);
        values[manualRow - 1][8] = item.id;
        result.linked++;
        return;
      }
      output.push([
        item.date.replace(/-/g, ""), bankDepositCellText_(item.summary), item.amount, "", "",
        match.reason ? match.reason : "",
        match.userName && !match.unconvertible ? match.userName : "",
        match.userName && !match.unconvertible ? "照合済" : BANK_DEPOSIT_REVIEW,
        item.id, BANK_DEPOSIT_PENDING
      ]);
    });
    if (output.length) {
      sheet.getRange(sheet.getLastRow() + 1, 1, output.length, output[0].length).setValues(output);
      result.added = output.length;
    }
    interrupted.forEach(entry => sheet.getRange(entry.rowNumber, 10).setValue(BANK_DEPOSIT_REVIEW + "：送信が途中で止まりました"));
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
  interrupted.forEach(entry => notifyBankDepositReview_(ss, bankDepositFromRow_(entry.row), "お知らせの送信が途中で止まりました（届いたかどうかを確認してください）"));
  result.notified = notifyPendingBankDeposits_(ss);
  return result;
}

function ensureBankDepositColumns_(sheet) {
  const range = sheet.getRange(1, 9, 1, 2);
  const current = range.getValues()[0].map(value => String(value || "").trim());
  if (current[0] === BANK_DEPOSIT_ID_HEADER && current[1] === BANK_DEPOSIT_NOTICE_HEADER) return;
  if (current[0] || current[1]) throw new Error("入出金明細のI列・J列が別の用途で使われています。");
  range.setValues([[BANK_DEPOSIT_ID_HEADER, BANK_DEPOSIT_NOTICE_HEADER]]);
}

// 摘要は振込人が決められる文字なので、数式として動かないようにする。
function bankDepositCellText_(text) {
  return /^[=+\-@'＝＋－＠]/.test(text) ? "'" + text : text;
}

function bankDepositFromRow_(row) {
  return { date: getCouponDateKey_(row[0]) || String(row[0]), summary: String(row[1]), amount: Number(row[2]) || 0 };
}

// 手入力やCSVで先に入れた同じ入金があれば、二重に足さず、その行に明細IDを付ける。
function findManualDepositRow_(values, item, userName) {
  const day = item.date.replace(/-/g, "");
  for (let i = 1; i < values.length; i++) {
    const row = values[i];
    if (row[8] || Number(row[2]) !== item.amount) continue;
    const date = parseDateForCoupon_(row[0]);
    if (!date) continue;
    const rowDay = String(date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate());
    if (rowDay !== day) continue;
    const sameUser = userName && normalizeName_(row[6]) === normalizeName_(userName);
    if (sameUser || bankDepositKana_(row[1]) === bankDepositKana_(item.summary)) return i + 1;
  }
  return 0;
}

// ---- 照合 ----

// 半角カナ・小さいカナ・長音の書き方の違いをそろえる（銀行の摘要は半角カナや大きいカナになることがある）。
function bankDepositKana_(text) {
  const small = "ァィゥェォッャュョヮヵヶ", large = "アイウエオツヤユヨワカケ";
  return String(text || "").normalize("NFKC")
    .replace(/[ぁ-ゖ]/g, ch => String.fromCharCode(ch.charCodeAt(0) + 0x60))
    .replace(/[ァィゥェォッャュョヮヵヶ]/g, ch => large.charAt(small.indexOf(ch)))
    .replace(/[ー‐‑–—―−-]/g, "ー")
    .replace(/[\s・.,、。]/g, "")
    .toUpperCase();
}

function bankDepositContext_(ss) {
  const userSheet = ss.getSheetByName(USER_MASTER_SHEET_NAME);
  if (!userSheet) throw new Error("利用者マスタシートがありません。");
  const kana = [];
  userSheet.getDataRange().getValues().slice(1).forEach(row => {
    if (!row[0]) return;
    [row[1], row[2], row[3]].forEach(value => {
      const key = bankDepositKana_(value);
      // 短すぎる名義は、ほかの人の摘要にも当たるので使わない。
      if (key.length >= 4) kana.push({ key: key, userName: String(row[0]) });
    });
  });
  const users = {};
  getCouponUsers_(userSheet).forEach(user => { users[normalizeName_(user.userName)] = user; });
  return { kana: kana, users: users };
}

function classifyBankDeposit_(context, item) {
  const summary = bankDepositKana_(item.summary);
  const names = {};
  context.kana.forEach(entry => {
    if (summary.indexOf(entry.key) !== -1) names[normalizeName_(entry.userName)] = entry.userName;
  });
  const keys = Object.keys(names);
  if (!keys.length) return { userName: "", reason: "名義に合う利用者がいません" };
  if (keys.length > 1) return { userName: "", reason: "名義に合う利用者が2人以上います" };
  const userName = names[keys[0]];
  const user = context.users[keys[0]];
  if (isTestUserName_(userName)) return { userName: userName, unconvertible: true, reason: "テスト利用者の名義です" };
  if (!user) return { userName: userName, unconvertible: true, reason: "利用者マスタを確認してください" };
  // 回数券の対象外の方は、入金としては記録し、案内は運営が行う。
  if (user.excluded) return { userName: userName, reason: "回数券管理の対象外の方です" };
  if (user.pricingPolicy === PENDING_PRICING) return { userName: userName, unconvertible: true, reason: "利用料金区分が未確定です" };
  const convertible = user.pricingPolicy === NEW_PRICING
    ? !!newPricingCouponBreakdown_(item.amount)
    : item.amount % (Number(user.unitPrice) || DEFAULT_REHAB_UNIT_PRICE) === 0;
  // 換算できない金額を「照合済」で入れると回数券の計算全体が止まるので、要確認として入れる。
  if (!convertible) return { userName: userName, unconvertible: true, reason: "金額が料金と合いません（" + userName + "様の名義）" };
  return { userName: userName, reason: "" };
}

// ---- お知らせ ----

function notifyPendingBankDeposits_(ss) {
  const sheet = ss.getSheetByName("入出金明細");
  let count = 0;
  sheet.getDataRange().getValues().forEach((row, index) => {
    if (index === 0 || !row[8] || row[9] !== BANK_DEPOSIT_PENDING) return;
    const cell = sheet.getRange(index + 1, 10);
    // 送る前に印を付ける。途中で止まっても、次の取り込みで同じ人に二度送らない。
    cell.setValue(BANK_DEPOSIT_SENDING);
    SpreadsheetApp.flush();
    let status;
    try {
      status = notifyBankDeposit_(ss, row);
    } catch (error) {
      console.error("notifyBankDeposit_ failed: " + (error && error.stack ? error.stack : error));
      notifyBankDepositReview_(ss, bankDepositFromRow_(row), "お知らせの処理に失敗しました");
      status = BANK_DEPOSIT_REVIEW + "：お知らせの処理に失敗";
    }
    cell.setValue(status);
    count++;
  });
  SpreadsheetApp.flush();
  return count;
}

function notifyBankDeposit_(ss, row) {
  const deposit = bankDepositFromRow_(row);
  const userName = String(row[6] || "").trim();
  const reason = String(row[5] || "").trim();
  if (row[7] !== "照合済" || !userName || reason) {
    notifyBankDepositReview_(ss, deposit, reason || "利用者を確認できません");
    return BANK_DEPOSIT_REVIEW + "：運営へ連絡";
  }
  try {
    updateCouponManagement(userName);
  } catch (error) {
    console.error("bankDeposit coupon: " + String(error));
    notifyBankDepositReview_(ss, deposit, "回数券を計算できませんでした（" + userName + "様）");
    return BANK_DEPOSIT_REVIEW + "：回数券を計算できません";
  }

  const info = bankDepositNoticeInfo_(ss, userName, deposit.amount);
  const userText = buildBankDepositUserMessage_(info);
  const staffText = buildBankDepositStaffMessage_(info);
  const recipients = couponNoticeRecipients_(ss, userName);
  const staff = bankDepositStaff_(ss, userName);
  const stamp = Utilities.formatDate(new Date(), "Asia/Tokyo", "M/d H:mm");

  if (!isBankDepositLive_()) {
    sendAdminTrialNotice_(ss,
      "【お試し：入金のお知らせ】\n本人とスタッフには送っていません。\n\n" +
      "■ 本人・家族へ（LINE連携 " + recipients.length + "件）\n" + userText +
      "\n\n■ 担当スタッフへ（" + (staff.map(item => item.name).join("、") || "送り先なし") + "）\n" + staffText);
    return "お試し " + stamp;
  }

  const sentUsers = recipients.filter(id => bankDepositPush_(ss, id, userName + "（入金のお知らせ）", userText)).length;
  const sentStaff = staff.filter(item => bankDepositPush_(ss, item.lineUserId, item.name, staffText)).length;
  const problems = [];
  if (!recipients.length) problems.push("ご本人・ご家族へLINEで連絡できません（電話でお知らせください）");
  else if (sentUsers < recipients.length) problems.push("ご本人・ご家族へのLINEの送信に失敗しました");
  if (!staff.length) problems.push("担当スタッフの送り先がありません");
  else if (sentStaff < staff.length) problems.push("担当スタッフへのLINEの送信に失敗しました");
  if (problems.length) notifyBankDepositReview_(ss, deposit, userName + "様：" + problems.join("／"));
  return "送信 " + stamp + "（本人・家族" + sentUsers + "、スタッフ" + sentStaff + "）";
}

function bankDepositPush_(ss, to, name, text) {
  try {
    const result = sendPushMessage_(ss, to, name, text);
    return !!(result && result.success);
  } catch (error) {
    console.error("bankDepositPush_ failed: " + String(error));
    return false;
  }
}

function bankDepositNoticeInfo_(ss, userName, amount) {
  const key = normalizeName_(userName);
  const user = getCouponUsers_(ss.getSheetByName(USER_MASTER_SHEET_NAME)).filter(item => normalizeName_(item.userName) === key)[0];
  const visits = getCouponUsageEventsByUser_(ss.getSheetByName(VISIT_RESULT_SHEET_NAME))[key] || [];
  const coupon = readCouponDisplayMap_(ss)[key];
  return {
    name: String(userName).replace(/\s*様$/, ""),
    amountText: bankDepositYen_(amount),
    first: !!user && user.pricingPolicy === NEW_PRICING && visits.length === 0,
    balance: coupon ? coupon.balance : null,
    nextVisit: bankDepositNextVisitText_(ss, userName, new Date())
  };
}

function bankDepositYen_(amount) {
  return String(Math.round(Number(amount) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "円";
}

function bankDepositDateText_(date) {
  return (date.getMonth() + 1) + "月" + date.getDate() + "日（" + "日月火水木金土".charAt(date.getDay()) + "）";
}

// 今日以降で、いちばん近い「予定」。時刻は予定の文字の中にあるときだけ付ける。
function bankDepositNextVisitText_(ss, userName, now) {
  const sheet = ss.getSheetByName(SCHEDULE_SHEET_NAME);
  if (!sheet || sheet.getLastRow() < 2) return "";
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  let next = null;
  sheet.getDataRange().getValues().slice(1).forEach(row => {
    if (normalizeName_(row[2]) !== normalizeName_(userName)) return;
    if (isCancelledScheduleStatus_(row[8]) || /完了|終了/.test(String(row[8] || ""))) return;
    const date = parseComparisonDate_(row[3], row[0]);
    if (!date || date.getTime() < today) return;
    if (next && next.date.getTime() <= date.getTime()) return;
    const time = (String(row[10] || "") + " " + String(row[4] || "")).match(/(\d{1,2})[:：](\d{2})/);
    next = { date: date, time: time ? Number(time[1]) + "時" + (time[2] === "00" ? "" : Number(time[2]) + "分") : "" };
  });
  return next ? bankDepositDateText_(next.date) + next.time : "";
}

function bankDepositStaff_(ss, userName) {
  const sheet = ss.getSheetByName(STAFF_USER_MASTER_SHEET_NAME);
  if (!sheet) return [];
  const staffMap = getAdminStaffMap_(ss).byName;
  const seen = {};
  const list = [];
  sheet.getDataRange().getValues().slice(1).forEach(row => {
    const key = normalizeName_(row[0]);
    if (!key || seen[key] || normalizeName_(row[1]) !== normalizeName_(userName)) return;
    seen[key] = true;
    const staff = staffMap[key];
    if (staff && staff.messagingLineUserId && !staff.lineLinkPending) {
      list.push({ name: staff.name, lineUserId: staff.messagingLineUserId });
    }
  });
  return list;
}

// 文面の本体は統合台帳の「依頼対応チャート」14番。直すときは両方をそろえる。
function buildBankDepositUserMessage_(info) {
  const head = info.name + "様\n\n訪問リハビリ ひろがりです。\n" +
    info.amountText + "のご入金を確認いたしました。ありがとうございます。\n";
  if (info.first) {
    return head + (info.nextVisit ? "\n" + info.nextVisit + "に、担当スタッフがうかがいます。" : "") +
      "\nどうぞよろしくお願いいたします。";
  }
  const lines = bankDepositStatusLines_(info);
  return head + (lines ? "\n" + lines : "") + "\n今後ともよろしくお願いいたします。";
}

function buildBankDepositStaffMessage_(info) {
  const head = "お疲れさまです。\n" + info.name + "様のご入金" + info.amountText + "を確認しました。\n";
  if (info.first) {
    return head + (info.nextVisit ? info.nextVisit + "の訪問をお願いします。\n" : "") +
      "\n初回は、重要事項説明の動画（約5分）、同意フォーム、リハビリの順です。\n開始と終了の登録もお願いします。";
  }
  const lines = bankDepositStatusLines_(info);
  return head + (lines ? "\n" + lines : "") + "\nよろしくお願いします。";
}

// 残りがマイナス（未精算が残っている）のときは、回数を自動では伝えない。
function bankDepositStatusLines_(info) {
  return (info.balance !== null && info.balance >= 0 ? "回数券の残りは" + info.balance + "回です。\n" : "") +
    (info.nextVisit ? "次回の訪問は" + info.nextVisit + "です。\n" : "");
}

function notifyBankDepositReview_(ss, deposit, reason) {
  const date = parseDateForCoupon_(deposit.date);
  const text = "【入金の確認をお願いします】\n" +
    (date ? bankDepositDateText_(date) : deposit.date) + " " + bankDepositYen_(deposit.amount) + "\n" +
    "振込名義：" + deposit.summary + "\n\n理由：" + reason + "\n\n「入出金明細」を確認してください。";
  bankDepositAdminNotice_(ss, text);
}

function bankDepositAdminNotice_(ss, text) {
  try {
    if (isBankDepositLive_()) sendTeamNotice_(ss, text);
    else sendAdminTrialNotice_(ss, text);
  } catch (error) {
    console.error("bankDepositAdminNotice_ failed: " + String(error));
  }
}

// ---- 見張り ----

// 取得の失敗は、直るまで1日1回だけ知らせる。
function notifyBankDepositError_(ss, message) {
  const props = bankDepositProps_();
  const today = Utilities.formatDate(new Date(), "Asia/Tokyo", "yyyy-MM-dd");
  if (props.getProperty(BANK_DEPOSIT_ERROR_PROPERTY) === today) return false;
  props.setProperty(BANK_DEPOSIT_ERROR_PROPERTY, today);
  bankDepositAdminNotice_(ss, "【入金の自動取り込みが止まっています】\n銀行から入金を取得できませんでした。\n内容：" +
    message.slice(0, 200) + "\n\n続くときは、銀行へのログイン（認可）のやり直しが必要かもしれません。");
  return true;
}

// 最後に認可した日から90日で切れるものとして、10日前に1回知らせる。
function warnBankDepositAuthorization_(ss, authorizedAt) {
  const at = Number(authorizedAt) * 1000;
  if (!at) return false;
  const left = Math.floor((at + BANK_DEPOSIT_AUTH_DAYS * 86400000 - Date.now()) / 86400000);
  const props = bankDepositProps_();
  if (left > BANK_DEPOSIT_AUTH_WARNING_DAYS || props.getProperty(BANK_DEPOSIT_AUTH_PROPERTY) === String(authorizedAt)) return false;
  props.setProperty(BANK_DEPOSIT_AUTH_PROPERTY, String(authorizedAt));
  bankDepositAdminNotice_(ss, "【銀行の認可の期限が近づいています】\n最後の認可から90日の期限まで、あと" + Math.max(left, 0) +
    "日です。\n期限までに、銀行へのログイン（認可）をもう一度お願いします。");
  return true;
}

// 毎日の点検から呼ぶ。サーバーごと止まると失敗の連絡も来ないので、最後の取り込みからの時間を見る。
function checkBankDepositHeartbeat_(ss) {
  const last = Number(bankDepositProps_().getProperty(BANK_DEPOSIT_LAST_PROPERTY));
  if (!last || Date.now() - last < 26 * 60 * 60 * 1000) return false;
  return notifyBankDepositError_(ss, "1日以上、取り込みの連絡がありません");
}

// 自動取り込みの開始日以降か（CSV貼付で同じ入金を二重に入れないため）。
function isBankDepositAutoDate_(tradeDate) {
  const start = parseDateForCoupon_(bankDepositProps_().getProperty(BANK_DEPOSIT_START_PROPERTY));
  const date = parseDateForCoupon_(tradeDate);
  return !!(start && date && date.getTime() >= start.getTime());
}

// ---- 「入金」と送られたときの返信 ----

function isBankDepositQuestion_(text) {
  return /^(ご?入金|お?振り?込み?)(の?確認|ました|しました|済みです|済み|済|いたしました|致しました|は?まだですか|できていますか|お願いします)*[。！!？?\s]*$/
    .test(String(text || "").trim());
}

// LINE連携を確認済みの本人・家族にだけ返す。公式アカウント側の自動返信と重ならないことを確かめるまでは動かない。
function bankDepositReply_(ss, lineUserId, text) {
  try {
    if (!isBankDepositQuestion_(text) || !isBankDepositLive_()) return "";
    if (bankDepositProps_().getProperty(BANK_DEPOSIT_REPLY_PROPERTY) !== "on") return "";
    const ids = {};
    userLinkSheet_(ss).getDataRange().getValues().slice(1).forEach(row => {
      if (String(row[1] || "").trim() === lineUserId && row[3] === "確認済み" && row[5] === "連携済み") ids[String(row[0])] = true;
    });
    if (Object.keys(ids).length !== 1) return "";
    const user = userLinkMaster_(ss, Object.keys(ids)[0]);
    const since = Date.now() - BANK_DEPOSIT_REPLY_DAYS * 86400000;
    const recent = (getCouponPaymentEventsByUser_(ss.getSheetByName("入出金明細"))[normalizeName_(user.name)] || [])
      .filter(item => item.date.getTime() >= since)
      .sort((a, b) => b.date.getTime() - a.date.getTime())[0];
    if (!recent) {
      return user.name + "様\n\nご連絡ありがとうございます。\n新しいご入金は、まだ確認できておりません。お振り込みから確認まで、お時間をいただくことがあります。\n\n確認できましたら、このLINEでお知らせいたします。";
    }
    const coupon = readCouponDisplayMap_(ss)[normalizeName_(user.name)];
    return user.name + "様\n\n" + (recent.date.getMonth() + 1) + "月" + recent.date.getDate() + "日に" + bankDepositYen_(recent.amount) +
      "のご入金を確認しております。ありがとうございます。" +
      (coupon && coupon.balance >= 0 ? "\n回数券の残りは" + coupon.balance + "回です。" : "");
  } catch (error) {
    if (!error.userLinkSafe) console.error("bankDepositReply_ failed: " + String(error));
    return "";
  }
}

// ---- 初期設定（メニュー） ----

function setupBankDepositImport() {
  const ui = SpreadsheetApp.getUi();
  const props = bankDepositProps_();
  const exists = !!props.getProperty(BANK_DEPOSIT_SECRET_PROPERTY);
  const answer = ui.alert("入金の自動取り込みを設定",
    (exists ? "設定済みです。続けると鍵を作り直します（サーバー側にも新しい鍵の入力が必要です）。\n" : "") +
    "今日以降の入金を取り込みます。通知は「お試し」（管理者だけに届く）で始まります。\n続けますか？", ui.ButtonSet.OK_CANCEL);
  if (answer !== ui.Button.OK) return;
  const secret = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, "");
  props.setProperty(BANK_DEPOSIT_SECRET_PROPERTY, secret);
  if (!props.getProperty(BANK_DEPOSIT_START_PROPERTY)) {
    props.setProperty(BANK_DEPOSIT_START_PROPERTY, Utilities.formatDate(new Date(), "Asia/Tokyo", "yyyy-MM-dd"));
  }
  props.setProperty(BANK_DEPOSIT_MODE_PROPERTY, "test");
  ui.alert("サーバーに入力する鍵",
    "次の文字をコピーして、サーバーの入力画面に貼り付けてください。チャットやメモには残さないでください。\n\n" + secret, ui.ButtonSet.OK);
}

function toggleBankDepositNotice() {
  const ui = SpreadsheetApp.getUi();
  const props = bankDepositProps_();
  const live = isBankDepositLive_();
  const answer = ui.alert("入金のお知らせ",
    live
      ? "今は「本番」です。「お試し」（管理者だけに届く）に戻しますか？"
      : "今は「お試し」です。「本番」に切り替えると、これからの入金は、ご本人・ご家族と担当スタッフへ自動でLINEが届きます。切り替えますか？",
    ui.ButtonSet.OK_CANCEL);
  if (answer !== ui.Button.OK) return;
  props.setProperty(BANK_DEPOSIT_MODE_PROPERTY, live ? "test" : "live");
  ui.alert(live ? "お試しに戻しました。" : "本番に切り替えました。");
}
