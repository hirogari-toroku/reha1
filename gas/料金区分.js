// Blank policies preserve pre-existing contracts. New users are 新料金; newly imported staff require review.
const PRICING_POLICY_VERSION = "2026-09-15-v3";
const USER_PRICING_HEADER = "利用料金区分";
const STAFF_PRICING_HEADER = "報酬区分";
const TRAVEL_PRICING_HEADER = "交通費区分";
const NEW_PRICING = "新料金";
const LEGACY_PRICING = "旧料金";
const PENDING_PRICING = "要確認";

function pricingPolicy_(value) {
  const policy = String(value || "").trim();
  if (!policy || policy === LEGACY_PRICING) return LEGACY_PRICING;
  if (policy === NEW_PRICING || policy === PENDING_PRICING) return policy;
  throw new Error("料金区分が不正です: " + policy);
}

function pricingColumn_(headers, name) {
  return headers.indexOf(name);
}

function pricingTravel_(policy, distance, fallback) {
  policy = pricingPolicy_(policy);
  if (policy === PENDING_PRICING) throw new Error("交通費区分を確認してください。");
  if (policy === LEGACY_PRICING) {
    return {
      payroll: calculatePayrollTravelCost_(Number(distance) || 0, Number(fallback) || 0),
      direct: calculateDirectTravelCostForUser_(Number(distance) || 0)
    };
  }
  if (distance === "" || distance == null || !Number.isFinite(Number(distance)) || Number(distance) < 0) {
    throw new Error("新料金の片道距離を入力してください。未入力を0kmとして計算しません。");
  }
  return { payroll: Math.round(Number(distance) * 20), direct: 0 };
}

function pricingUserMap_(ss) {
  const sheet = ss.getSheetByName(USER_MASTER_SHEET_NAME);
  const map = {};
  if (!sheet) return map;
  const values = sheet.getDataRange().getValues();
  const col = pricingColumn_(values[0], USER_PRICING_HEADER);
  values.slice(1).forEach(row => {
    if (row[0]) map[normalizeName_(row[0])] = pricingPolicy_(row[col]);
  });
  return map;
}

function pricingStaffMap_(ss) {
  const sheet = ss.getSheetByName(STAFF_SHEET_NAME);
  const map = {};
  if (!sheet) return map;
  const values = sheet.getDataRange().getValues();
  const col = pricingColumn_(values[0], STAFF_PRICING_HEADER);
  values.slice(1).forEach(row => {
    if (row[0]) map[normalizeName_(row[0])] = pricingPolicy_(row[col]);
  });
  return map;
}

// 新料金（2026-10-02 以降に契約した方）の入金を回数券の回数へ換算する対応表。金額は税込・交通費込み。
// 旧料金の利用者は従来どおり「入金額 ÷ 利用者マスタの1回単価（7,500円）」で換算し、この表は使わない。
// 入金1件を、上から順に多い口数を優先して分解する（4回セット → 初回 → 単発）。
// 例: 44,000円 = 4回セット1口＋初回1回 = 5回分。17,000円 = 初回1回＋単発1回 = 2回分。
// 初回は1人1回だけなので、1件の入金の中では1口までしか使わない（12,000円は分解できず確認停止）。
const NEW_PRICING_COUPON_ITEMS = [
  { label: "4回セット", amount: 38000, count: 4 },
  { label: "初回", amount: 6000, count: 1, once: true },
  { label: "単発", amount: 11000, count: 1 }
];
// 新料金で回数券が不足したときの1回分の金額（回数券管理の「不足金額」に使う。単発料金で請求する）。
const NEW_PRICING_SHORTAGE_UNIT_PRICE = 11000;
// 回数券管理の「1回単価」欄に新料金の利用者はこの文字を書く（金額は上の対応表で決まるため）。
const NEW_PRICING_UNIT_LABEL = "新料金";
const NEW_PRICING_ITEMS_TEXT = "初回6,000円・単発11,000円・4回セット38,000円";

// 新料金の入金額を回数へ分解する。分解できなければ null（自動換算せず確認停止にする）。
// 戻り値: { count: 回数, parts: [{ label, amount, times: 口数, count: その回数 }] }
function newPricingCouponBreakdown_(amount) {
  const total = Math.round(Number(amount) || 0);
  if (total <= 0) return null;
  const items = NEW_PRICING_COUPON_ITEMS;
  const search = (index, remain) => {
    if (remain === 0) return [];
    if (index >= items.length) return null;
    const item = items[index];
    const most = Math.floor(remain / item.amount);
    for (let times = item.once ? Math.min(1, most) : most; times >= 0; times--) {
      const rest = search(index + 1, remain - times * item.amount);
      if (!rest) continue;
      return times ? [{ label: item.label, amount: item.amount, times: times, count: item.count * times }].concat(rest) : rest;
    }
    return null;
  };
  const parts = search(0, total);
  if (!parts) return null;
  return { count: parts.reduce((sum, part) => sum + part.count, 0), parts: parts };
}

// 「4回セット1口＋初回1回（5回分）」のような文字にする。
function formatNewPricingBreakdownText_(breakdown) {
  if (!breakdown) return "";
  const parts = breakdown.parts.map(part => part.label + (part.label === "4回セット" ? part.times + "口" : part.times + "回"));
  return parts.join("＋") + "（" + breakdown.count + "回分）";
}

function newPricingUnconvertibleMessage_(userName, payment) {
  const date = payment && payment.date;
  const dateText = date && typeof date.getFullYear === "function"
    ? "（" + date.getFullYear() + "/" + (date.getMonth() + 1) + "/" + date.getDate() + "）"
    : "";
  return userName + "の入金" + formatYenAmountText_(payment.amount) + dateText +
    "は新料金（" + NEW_PRICING_ITEMS_TEXT + "）の組み合わせに分解できません。" +
    "入出金明細の金額・利用者名を確認してください。回数券に自動換算しません。";
}

// 入金の一覧（[{ date, amount }]）を回数券の回数へ換算する。
// 旧料金: 合計額 ÷ 1回単価（端数切り捨て。従来の計算をそのまま維持）。
// 新料金: 入金1件ずつ対応表で分解して回数を合計する。分解できない入金があれば例外（確認停止）。
function couponPaidCount_(user, unitPrice, events) {
  const list = events || [];
  if (user && user.pricingPolicy === NEW_PRICING) {
    return list.reduce((sum, payment) => {
      if (!(Number(payment.amount) > 0)) return sum;
      const breakdown = newPricingCouponBreakdown_(payment.amount);
      if (!breakdown) throw new Error(newPricingUnconvertibleMessage_(user.userName, payment));
      return sum + breakdown.count;
    }, 0);
  }
  const price = Number(unitPrice) || DEFAULT_REHAB_UNIT_PRICE;
  const total = list.reduce((sum, payment) => sum + (Number(payment.amount) || 0), 0);
  return Math.floor(total / price);
}

// 新料金の利用者の回数券管理メモ: 「12/14 6,000円＝初回1回（1回分）」のように、数えた入金の内訳を残す。
function newPricingPaymentsMemo_(events) {
  const list = (events || []).filter(payment => Number(payment.amount) > 0);
  if (!list.length) return NEW_PRICING_UNIT_LABEL + "（" + NEW_PRICING_ITEMS_TEXT + "）。基準日より後の入金はまだありません。";
  return NEW_PRICING_UNIT_LABEL + "。入金の内訳：" + list.map(payment =>
    formatCouponShortDateText_(parseDateForCoupon_(payment.date)) + " " + formatYenAmountText_(payment.amount) + "＝" +
    formatNewPricingBreakdownText_(newPricingCouponBreakdown_(payment.amount))
  ).join("、");
}

function validateNewCouponPayments_(users, payments) {
  const byName = {};
  users.forEach(user => { byName[normalizeName_(user.userName)] = user; });
  Object.keys(payments).forEach(key => {
    const user = byName[key];
    if (!user || user.pricingPolicy === LEGACY_PRICING) return;
    payments[key].forEach(payment => {
      if (user.pricingPolicy === PENDING_PRICING) {
        throw new Error(user.userName + "の利用料金区分を確認してください。入金は未反映です。");
      }
      if (payment.amount > 0 && !newPricingCouponBreakdown_(payment.amount)) {
        throw new Error(newPricingUnconvertibleMessage_(user.userName, payment));
      }
    });
  });
}

function setupPricingPolicyColumnsCore_(ss) {
  const specs = [
    [USER_MASTER_SHEET_NAME, USER_PRICING_HEADER],
    [STAFF_SHEET_NAME, STAFF_PRICING_HEADER],
    [STAFF_USER_MASTER_SHEET_NAME, TRAVEL_PRICING_HEADER]
  ];
  specs.forEach(([name, header]) => {
    const sheet = ss.getSheetByName(name);
    if (!sheet) throw new Error(name + "がありません。");
  });
  specs.forEach(([name, header]) => {
    const sheet = ss.getSheetByName(name);
    const col = ensureHeaderColumn_(sheet, header);
    sheet.getRange(1, col + 1).setNote(
      "空欄は既存の旧料金を維持。新料金・旧料金・要確認から選択。利用開始後の区分変更は過去の再計算に影響するため行わず、管理者へ確認してください。"
    );
    const rule = SpreadsheetApp.newDataValidation()
      .requireValueInList([LEGACY_PRICING, NEW_PRICING, PENDING_PRICING], true)
      .setAllowInvalid(false).build();
    if (sheet.getMaxRows() > 1) sheet.getRange(2, col + 1, sheet.getMaxRows() - 1, 1).setDataValidation(rule);
  });
  return { success: true, version: PRICING_POLICY_VERSION, message: "料金区分の列を追加しました。既存の金額・区分・残数は変更していません。" };
}

function setupPricingPolicyColumns() {
  const result = setupPricingPolicyColumnsCore_(SpreadsheetApp.getActiveSpreadsheet());
  SpreadsheetApp.getUi().alert(result.message);
}

function adminSetupPricingPolicy_(lineUserId) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!isAdminLiffUser_(ss, lineUserId)) return adminDeniedResponse_(lineUserId);
  return setupPricingPolicyColumnsCore_(ss);
}

function payrollHistoryMonth_(value) {
  if (Object.prototype.toString.call(value) === "[object Date]" && !isNaN(value.getTime())) {
    return Utilities.formatDate(value, "Asia/Tokyo", "yyyy-MM");
  }
  const text = String(value || "").trim();
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(text)) throw new Error("給与単価履歴の適用開始月はYYYY-MMで入力してください。");
  return text;
}

function getPayrollUnitPayHistory_(ss) {
  const sheet = ss.getSheetByName("給与単価履歴");
  const history = {};
  if (!sheet) return history;
  const rows = sheet.getDataRange().getValues();
  const headers = rows[0];
  const cols = ["スタッフ名", "利用者名", "適用開始月", "給与単価"].map(name => headers.indexOf(name));
  if (cols.some(col => col < 0)) throw new Error("給与単価履歴の見出しを確認してください。");
  rows.slice(1).forEach((row, index) => {
    if (cols.every(col => row[col] === "" || row[col] == null)) return;
    const staffName = normalizeName_(row[cols[0]]);
    const userName = normalizeName_(row[cols[1]]);
    const month = payrollHistoryMonth_(row[cols[2]]);
    const unitPay = Number(row[cols[3]]);
    if (!staffName || !userName || !Number.isFinite(unitPay) || unitPay <= 0) {
      throw new Error("給与単価履歴の" + (index + 2) + "行目を確認してください。");
    }
    const key = staffName + "_" + userName;
    const entries = history[key] || (history[key] = []);
    if (entries.some(entry => entry.month === month)) throw new Error("給与単価履歴の適用開始月が重複しています。");
    entries.push({ month, unitPay });
  });
  Object.keys(history).forEach(key => history[key].sort((a, b) => a.month.localeCompare(b.month)));
  return history;
}

function payrollUnitPayForMonth_(history, key, month, fallback) {
  const entries = history[key];
  if (!entries || !entries.length) return fallback;
  const targetMonth = payrollHistoryMonth_(month);
  const applicable = entries.filter(entry => entry.month <= targetMonth);
  if (!applicable.length) throw new Error("対象月より前の給与単価履歴がありません。過去分の単価を確認してください。");
  return applicable[applicable.length - 1].unitPay;
}
