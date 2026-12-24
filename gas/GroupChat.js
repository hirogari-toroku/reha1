// 公式アカウントが入っているLINEグループの控え（2026-12-23）。
//
// グループの会話の内容や発言者は残さない。通知の送り先に指定するためのグループIDとグループ名だけを、
// グループごとに1回「LINE送受信ログ」へ書く。ここで通知先が変わることはない（別のグループに招待されても、
// 利用者のお名前が入った通知がそちらへ流れないように、送り先は控えを見て人が決める）。
//
// doPost は誰でも呼べるので、LINEに問い合わせて、実際に参加しているグループだけを控える。

const LINE_KNOWN_GROUPS_PROPERTY = "LINE_KNOWN_GROUP_IDS";

function recordLineGroup_(ss, event) {
  try {
    const groupId = String((event.source && event.source.groupId) || "");
    if (event.type !== "join" && event.type !== "message") return false;
    if (!/^C[0-9a-f]{32}$/.test(groupId)) return false;

    const props = PropertiesService.getScriptProperties();
    const known = String(props.getProperty(LINE_KNOWN_GROUPS_PROPERTY) || "").split(",").filter(Boolean);
    if (known.indexOf(groupId) !== -1) return false;

    const token = props.getProperty("LINE_CHANNEL_ACCESS_TOKEN");
    if (!token) return false;
    const response = UrlFetchApp.fetch("https://api.line.me/v2/bot/group/" + groupId + "/summary", {
      method: "get",
      headers: { Authorization: "Bearer " + token },
      muteHttpExceptions: true
    });
    if (response.getResponseCode() !== 200) return false;
    const groupName = String(JSON.parse(response.getContentText()).groupName || "");

    saveLineMessageLog_(ss, new Date(), "グループ参加", "", groupId, "グループ名：" + groupName, groupName);
    props.setProperty(LINE_KNOWN_GROUPS_PROPERTY, known.concat(groupId).join(","));
    return true;
  } catch (error) {
    // 控えに失敗しても受信処理は止めない。次の発言のときにもう一度試す。
    console.error("recordLineGroup_ failed: " + (error && error.message ? error.message : error));
    return false;
  }
}

// ── 通知先のグループ ─────────────────────────────
// 管理者宛てのお知らせ（同意、新規申請、代理登録、初回訪問の確定、未登録者のアクセス、回数券のマイナス、
// システム点検など）は、すべてメニューで選んだグループへ送る。
// 選んでいないとき、またはグループへ送れなかったときは、今までどおり管理者個人へ送る（知らせが消えないように）。
// グループIDは公開リポジトリに書かず、スクリプトプロパティに置く。

const NOTICE_GROUP_ID_PROPERTY = "NOTICE_LINE_GROUP_ID";
const NOTICE_GROUP_MEMBERS_PROPERTY = "NOTICE_LINE_GROUP_MEMBERS";

function getNoticeGroupId_() {
  try {
    const id = String(PropertiesService.getScriptProperties().getProperty(NOTICE_GROUP_ID_PROPERTY) || "");
    return /^C[0-9a-f]{32}$/.test(id) ? id : "";
  } catch (error) {
    return "";
  }
}

function sendTeamNotice_(ss, text) {
  const groupId = getNoticeGroupId_();
  if (groupId) {
    try {
      const result = sendPushMessage_(ss, groupId, "グループ通知", text);
      if (result && result.success) return result;
    } catch (error) {
      console.error("sendTeamNotice_ group push failed: " + (error && error.message ? error.message : error));
    }
  }
  if (!ADMIN_LINE_USER_ID) return { success: false, message: "管理者のLINEユーザーIDが未設定です。" };
  return sendPushMessage_(ss, ADMIN_LINE_USER_ID, "管理者通知", text);
}

// お試し中の通知を、グループには出さず管理者1人だけに送る（BankDeposits.js のお試し専用）。
// ふだんの運営向け通知は、必ず上の sendTeamNotice_ を使う。
function sendAdminTrialNotice_(ss, text) {
  if (!ADMIN_LINE_USER_ID) return { success: false, message: "管理者のLINEユーザーIDが未設定です。" };
  return sendPushMessage_(ss, ADMIN_LINE_USER_ID, "管理者通知（お試し）", text);
}

// スタッフ登録フォームの回答を知らせる。氏名と自動処理の結果だけで、住所・電話・口座などは送らない。
function notifyStaffQuestionnaireSubmitted_(ss, staffName, status) {
  try {
    const lines = [
      "【スタッフの新規申請】",
      "スタッフ登録フォームに回答がありました。",
      "氏名：" + (String(staffName || "").trim() || "（氏名未取得）"),
      "自動処理：" + (status === "完了" ? "完了（スタッフマスタへ取込済み）" : "失敗")
    ];
    if (status !== "完了") {
      lines.push("「" + STAFF_REGISTRATION_LOG_SHEET_NAME + "」シートのエラー内容を確認してください。");
    }
    const result = sendTeamNotice_(ss, lines.join("\n"));
    return { success: !!(result && result.success), message: (result && result.message) || "" };
  } catch (error) {
    const message = error && error.message ? error.message : String(error);
    console.error("notifyStaffQuestionnaireSubmitted_ failed: " + message);
    return { success: false, message: message };
  }
}

function fetchLineGroup_(groupId, path) {
  const token = PropertiesService.getScriptProperties().getProperty("LINE_CHANNEL_ACCESS_TOKEN");
  const response = UrlFetchApp.fetch("https://api.line.me/v2/bot/group/" + groupId + path, {
    method: "get",
    headers: { Authorization: "Bearer " + token },
    muteHttpExceptions: true
  });
  return response.getResponseCode() === 200 ? JSON.parse(response.getContentText()) : null;
}

// 管理者メニュー：公式アカウントが入っているグループから、通知先を選ぶ。
function setupNoticeGroup() {
  const ui = SpreadsheetApp.getUi();
  const props = PropertiesService.getScriptProperties();
  const groups = String(props.getProperty(LINE_KNOWN_GROUPS_PROPERTY) || "").split(",").filter(Boolean)
    .map(id => ({ id: id, summary: fetchLineGroup_(id, "/summary") }))
    .filter(group => group.summary);
  if (!groups.length) {
    ui.alert("公式アカウントが入っているグループが見つかりません。\nグループに招待し、何か一言送ってから、もう一度お試しください。");
    return;
  }
  const current = getNoticeGroupId_();
  const response = ui.prompt(
    "LINE通知先のグループ",
    "通知を送るグループの番号を入力してください。0にすると管理者個人に戻ります。\n\n" +
      "0：管理者個人" + (current ? "" : "（現在）") + "\n" +
      groups.map((group, i) => (i + 1) + "：" + group.summary.groupName + (group.id === current ? "（現在）" : "")).join("\n") +
      "\n\n対象：同意、新規申請、代理登録、初回訪問の確定、回数券、システム点検など、管理者宛てのお知らせすべて。\n" +
      "お名前がグループの全員に見えます。グループを選ぶと、確認のメッセージを1回送ります。",
    ui.ButtonSet.OK_CANCEL
  );
  if (response.getSelectedButton() !== ui.Button.OK) return;
  const answer = String(response.getResponseText() || "").trim().replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0));
  if (answer === "0") {
    props.deleteProperty(NOTICE_GROUP_ID_PROPERTY);
    ui.alert("通知先を管理者個人に戻しました。");
    return;
  }
  const group = /^\d+$/.test(answer) ? groups[Number(answer) - 1] : null;
  if (!group) {
    ui.alert("番号を読み取れませんでした。通知先は変えていません。");
    return;
  }

  // 送信数はグループの人数分で数えられるので、人数を控えて月の通数の計算に使う。
  const members = fetchLineGroup_(group.id, "/members/count");
  props.setProperty(NOTICE_GROUP_MEMBERS_PROPERTY, String((members && members.count) || 1));
  const result = sendPushMessage_(SpreadsheetApp.openById(MAIN_SPREADSHEET_ID), group.id, "グループ通知",
    "これから、重要事項説明の同意、新規申請、初回訪問の日程確定などのお知らせを、このグループへお送りします。");
  if (!result || !result.success) {
    ui.alert("グループへ送信できなかったため、通知先は変えていません。\n" + ((result && result.message) || ""));
    return;
  }
  props.setProperty(NOTICE_GROUP_ID_PROPERTY, group.id);
  ui.alert("通知先を「" + group.summary.groupName + "」にしました。");
}

function getNoticeGroupMemberCount_() {
  return Number(PropertiesService.getScriptProperties().getProperty(NOTICE_GROUP_MEMBERS_PROPERTY)) || 1;
}
