// 口座登録フォームに書かれたマイナンバーを、本体の「マイナンバー」シートへ移す（2027-01-01）。
//
// 番号は、このシートと回答シートにだけ置く。LINEの通知・ログ・日次バックアップには入れない。
// 登録済みの番号は上書きしない（違う番号が届いたら運営が確かめる）。

const MY_NUMBER_SHEET_NAME = "マイナンバー";
const MY_NUMBER_HEADERS = ["スタッフID", "スタッフ名", "マイナンバー", "登録日時", "備考"];

// 戻り値は状態の名前だけ。番号は返さない。
function saveMyNumberFromForm_(ss, e, staffName) {
  try {
    const named = (e && e.namedValues) || {};
    const key = Object.keys(named).find(name => name.indexOf("マイナンバー") === 0);
    if (!key) return "";
    const digits = String((named[key] || [])[0] || "").normalize("NFKC").replace(/[\s-]/g, "");
    if (!digits) return "未記入";
    if (!/^\d{12}$/.test(digits)) return "12桁ではないため未登録";

    const staffId = findMyNumberStaffId_(ss, staffName);
    if (staffId === null) return "氏名不一致のため未登録";

    const sheet = ss.getSheetByName(MY_NUMBER_SHEET_NAME);
    if (!sheet) return "シートがないため未登録";
    const rows = sheet.getRange(1, 1, sheet.getLastRow(), MY_NUMBER_HEADERS.length).getValues();
    if (MY_NUMBER_HEADERS.some((header, i) => rows[0][i] !== header)) return "シートの見出しが違うため未登録";

    const index = rows.findIndex((row, i) => i > 0 && normalizeName_(row[1]) === normalizeName_(staffName));
    const current = index > 0 ? String(rows[index][2] || "").trim() : "";
    // 手で貼った番号は数値になり、先頭の0が落ちることがある。
    if (current) return current.padStart(12, "0") === digits ? "登録済" : "登録済みの番号と相違（上書きしていません）";

    const rowNumber = index > 0 ? index + 1 : rows.length + 1;
    sheet.getRange(rowNumber, 3).setNumberFormat("@");
    sheet.getRange(rowNumber, 1, 1, 4).setValues([[staffId, staffName, digits, new Date()]]);
    return "登録済";
  } catch (error) {
    // 例外の文に番号が混ざる可能性があるため、内容は書かない。
    console.error("saveMyNumberFromForm_ failed");
    return "登録に失敗";
  }
}

function findMyNumberStaffId_(ss, staffName) {
  const sheet = ss.getSheetByName(STAFF_SHEET_NAME);
  const target = normalizeName_(staffName);
  if (!sheet || !target) return null;
  const values = sheet.getDataRange().getValues();
  const headers = buildHeaderColumnMap_(values[0]);
  const row = values.slice(1).find(line => normalizeName_(line[headers["スタッフ名"]]) === target);
  return row ? String(row[headers["スタッフID"]] || "") : null;
}

// 日次バックアップの複製から、番号のシートを消す。
function removeMyNumberFromCopy_(fileId) {
  const copy = SpreadsheetApp.openById(fileId);
  const sheet = copy.getSheetByName(MY_NUMBER_SHEET_NAME);
  if (sheet) copy.deleteSheet(sheet);
}
