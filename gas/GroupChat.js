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
