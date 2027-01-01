const RAW_LOG_SHEET_NAME = "LINE原文ログ";
const LINE_MESSAGE_LOG_SHEET_NAME = "LINE送受信ログ";
const SCHEDULE_SHEET_NAME = "訪問予定";
const VISIT_RESULT_SHEET_NAME = "訪問実績";
const SCHEDULE_VISIT_COMPARISON_SHEET_NAME = "予定・実績照合";
const STAFF_SHEET_NAME = "スタッフマスタ";
const STAFF_USER_MASTER_SHEET_NAME = "スタッフ利用者マスタ";
const LIFF_DISPLAY_MASTER_SHEET_NAME = "LIFF表示用マスタ";
const LINE_USER_DIRECTORY_SHEET_NAME = "LINEユーザー一覧";
const STAFF_REGISTRATION_LOG_SHEET_NAME = "スタッフ登録処理ログ";
const USER_REGISTRATION_LOG_SHEET_NAME = "利用者登録処理ログ";
const IMPORTANT_INFO_MASTER_SHEET_NAME = "重要事項説明マスタ";
const PAYROLL_FOLDER_ID = "1V29zEuKH4XnPy2cJUTBsv-mTfYKv2E_s";
const STAFF_FOLDER_PARENT_FOLDER_ID = "1V29zEuKH4XnPy2cJUTBsv-mTfYKv2E_s";
const INACTIVE_STAFF_FOLDER_ID = "1-0gLAE39SYujAwl-3ExG8r86bkihRbYD";
const GMO_TRANSFER_CSV_CONFIRMED_FOLDER_ID = "1vTWdykjuj7fO27lmoCImPjy3TdNEb9Jp";
const MAIN_SPREADSHEET_ID = "1M992L2LX1T_3DSKBiv-1_7-VLbApJHanjRD36XRfwuc";
const GMO_PASTE_SHEET_NAME = "GMO入出金CSV貼付";
const COUPON_SHEET_NAME = "回数券管理";
const COUPON_BASELINE_SHEET_NAME = "回数券基準";
const STAFF_QUESTIONNAIRE_SPREADSHEET_ID = "1sQzA9oHCMH712l8gNuoZxrB29eX_UeQg5zHgy_1_tQw";
const STAFF_QUESTIONNAIRE_SHEET_ID = 1876133724;
const STAFF_BANK_QUESTIONNAIRE_SPREADSHEET_ID = "1gPLvHUKwYLlB5yaN3vB_QQSZOeBe41JOXGMahvPg8eg";
const STAFF_BANK_QUESTIONNAIRE_SHEET_ID = 399292105;
const USER_QUESTIONNAIRE_SPREADSHEET_ID = "1y8h9EZG47uYVuoV3K1L_m9-JaDP8GRLQ6ZZ-HpgPxKM";
const USER_QUESTIONNAIRE_SHEET_ID = 1702028371;
const USER_MASTER_SHEET_NAME = "利用者マスタ";
const ADMIN_MASTER_SHEET_NAME = "管理者マスタ";
const REFERRER_MASTER_SHEET_NAME = "紹介者マスタ";
const REFERRAL_MANAGEMENT_SHEET_NAME = "紹介管理";
const STAFF_ID_HEADER = "スタッフID";
const USER_ID_HEADER = "利用者ID";
const REFERRER_ID_HEADER = "紹介者ID";
const STAFF_FOLDER_ID_HEADER = "スタッフフォルダID";
const LEGACY_PAYROLL_FOLDER_ID_HEADER = "給与明細フォルダID";
const STAFF_BANK_REGISTRATION_STATUS_HEADER = "振込先登録状況";
const STAFF_GMAIL_STATUS_HEADER = "Gmail確認";
const STAFF_FOLDER_SHARE_STATUS_HEADER = "スタッフフォルダ共有状況";
const LIFF_STAFF_FOLDER_LINK_HEADER = "スタッフフォルダリンク";
const LIFF_PAYSLIP_FOLDER_LINK_HEADER = "給与明細リンク";
const USER_CHART_URL_HEADER = "カルテURL";
const USER_FOLDER_URL_HEADER = "利用者フォルダURL";
const USER_BASIC_INFO_URL_HEADER = "基本情報URL";
const STAFF_USER_CHART_URL_HEADER = "カルテURL";
const IMPORTANT_PDF_URL_HEADER = "重要事項説明書PDF URL";
const IMPORTANT_VIDEO_URL_HEADER = "説明動画URL";
const IMPORTANT_CONSENT_FORM_URL_HEADER = "同意フォームURL";
const DEFAULT_REHAB_UNIT_PRICE = 7500;
const COUPON_START_DATE_TEXT = "2026/04/20";
// 利用者マスタのこの列が「対象外」の利用者は、回数券を計算・表示せず、お知らせも送らない。
const COUPON_MANAGEMENT_HEADER = "回数券管理";
const COUPON_EXCLUDED = "対象外";
const PDF_EXPORT_WAIT_MS = 1000;
const PDF_EXPORT_MAX_RETRIES = 5;
const TEST_USER_NAME = "テスト利用者";
const ADMIN_LINE_USER_ID = "Uc21fa34144f5bc50c6e5324d5e4de344";
const LIFF_DUPLICATE_VISIT_WINDOW_MS = 10 * 60 * 1000;
const LIFF_INIT_CACHE_SECONDS = 1800;
const LIFF_UNREGISTERED_CACHE_SECONDS = 30;
const LIFF_SCHEDULE_LOOKBACK_MONTHS = 2;
const LIFF_SCHEDULE_FUTURE_MONTHS = 6;

// スタッフマスタ固定列
// A:スタッフ名 B:LINE表示名 C:LINEユーザーID D:LIFF用LINEユーザーID E:カレンダーID
// F:銀行コード G:支店番号 H:預金種目 I:口座番号 J:受取人名 K:スタッフフォルダID L:住所
// 口座情報は初回スタッフ登録では取得せず、後から「振込先登録状況」で管理する
const STAFF_COL_NAME = 0;
const STAFF_COL_LINE_DISPLAY_NAME = 1;
const STAFF_COL_LINE_USER_ID = 2;
// LINE IDs that the system links automatically by display/form name are held as 未確認
// until an admin approves them, so a stranger who copies a staff member's name cannot
// become that staff member. Blank (all links made before this column existed, and IDs
// entered by hand) counts as confirmed.
const STAFF_LINE_LINK_CONFIRM_HEADER = "LINE紐づけ確認";
const STAFF_LINE_LINK_PENDING = "未確認";
const STAFF_LINE_LINK_CONFIRMED = "確認済";
const STAFF_COL_LIFF_LINE_USER_ID = 3;
const STAFF_COL_BANK_CODE = 5;
const STAFF_COL_BRANCH_CODE = 6;
const STAFF_COL_ACCOUNT_TYPE = 7;
const STAFF_COL_ACCOUNT_NUMBER = 8;
const STAFF_COL_RECEIVER_NAME = 9;
const STAFF_COL_PAYROLL_FOLDER_ID = 10;
const STAFF_COL_ADDRESS = 11;


/**
 * LINE Webhook
 * LINEからのメッセージ受信時に起動するメイン処理
 */
function doPost(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const replyMessages = [];
  const NL = String.fromCharCode(10);

  const json = e && e.postData && e.postData.contents
    ? JSON.parse(e.postData.contents)
    : {};

  if (json.action) {
    if (json.action === "bankDeposits") return liffResponse_({}, bankDepositRequest_(json));
    if (json.action === "liffDiagnostic") return liffResponse_({}, recordLiffDiagnostic_(json));
    if (json.action === "userLinkSchedules" || json.action === "userSelectFirstVisit") {
      liffRequestTiming_ = { start: Date.now(), phases: [], action: json.action, lineUserId: "" };
      return liffResponse_({}, json.action === "userLinkSchedules"
        ? userLinkRequest_(json)
        : userSelectFirstVisitRequest_(json));
    }
    if (json.action === "staffRegisterUser" || json.action === "staffPaymentGuide") {
      liffRequestTiming_ = { start: Date.now(), phases: [], action: json.action, lineUserId: "" };
      return liffResponse_({}, staffProxyRequest_(json));
    }
    return doGet({
      parameter: json
    });
  }

  const events = json.events || [];
  const rawSheet = ss.getSheetByName(RAW_LOG_SHEET_NAME);
  const scheduleSheet = ss.getSheetByName(SCHEDULE_SHEET_NAME);
  const resultSheet = ss.getSheetByName(VISIT_RESULT_SHEET_NAME);

  events.forEach(event => {
    // グループの会話は訪問の報告ではないので、実績・予定の登録、返信、記録のどれもしない。
    const sourceType = event.source && event.source.type;
    if (sourceType === "group" || sourceType === "room") {
      recordLineGroup_(ss, event);
      return;
    }

    if (event.type === "follow") {
      const receivedAt = new Date();
      const userId = event.source && event.source.userId ? event.source.userId : "";
      const staffName = getStaffNameFromLineEvent_(ss, event);
      const displayName = getLineDisplayNameFromEvent_(event);

      saveLineUserDirectory_(ss, {
        source: "公式LINE友だち追加",
        messagingLineUserId: userId,
        displayName: displayName,
        detectedStaffName: staffName,
        lastMessage: "友だち追加",
        checkedAt: receivedAt
      });

      saveLineMessageLog_(
        ss,
        receivedAt,
        "受信",
        staffName,
        userId,
        "友だち追加",
        displayName
      );
      return;
    }

    if (event.type !== "message") return;
    if (event.message.type !== "text") return;

    const receivedAt = new Date();
    const userId = event.source.userId || "";
    const menuText = String(event.message.text || "").trim();
    if (menuText === "1" || menuText === "4") {
      const displayName = getLineDisplayNameFromEvent_(event);
      const capture = saveRegistrationContact_(ss, userId, displayName, {
        messaging: true, source: "公式LINE登録メニュー", message: menuText
      });
      if (!capture.success) throw new Error(capture.message);
      rawSheet.appendRow([receivedAt, "", userId, event.message.text]);
      saveLineMessageLog_(ss, receivedAt, "受信", "", userId, event.message.text, displayName);
      return;
    }
    const staffName = getStaffNameCached_(ss, userId);
    const isRegisteredStaff = staffName !== "未登録";
    const displayName = getLineDisplayNameFromEvent_(event);
    const text = event.message.text;
    const replyToken = event.replyToken;

    // The directory exists to surface accounts that are not linked yet, and updating it
    // re-reads both masters and writes a row. For a registered staff member that only
    // refreshes the "last message" column, so do it at most once an hour; unknown
    // senders are still recorded immediately.
    if (!isRegisteredStaff || !wasDirectoryRecordedRecently_(userId)) {
      saveLineUserDirectory_(ss, {
        source: "公式LINEメッセージ",
        messagingLineUserId: userId,
        displayName: displayName,
        detectedStaffName: staffName,
        lastMessage: text,
        checkedAt: receivedAt
      });
    }

    rawSheet.appendRow([receivedAt, staffName, userId, text]);
    saveLineMessageLog_(
      ss,
      receivedAt,
      "受信",
      staffName,
      userId,
      text,
      displayName
    );

    if (/^[1-4]$/.test(String(text || "").trim())) {
      return;
    }

    // 未登録の送信者（利用者・家族など）には、このシステムからは返信しない。返信は公式アカウントの
    // 自動返信に任せ、IDは上のLINEユーザー一覧と送受信ログに記録済み。スタッフは最初に登録するため、
    // 未登録スタッフ向けの案内は不要。
    // 例外として、LINE連携済みの本人・家族が「入金」と送ったときだけ、入金の状況を返す（BankDeposits.js）。
    if (!isRegisteredStaff) {
      const depositReply = bankDepositReply_(ss, userId, text);
      if (depositReply) {
        replyMessages.push({ replyToken, userId, staffName: displayName, message: depositReply });
        return;
      }
      logStaffLookupFailure_(ss, userId, text);
      return;
    }

    // 1. 訪問実績（開始・終了）の解析と登録
    const visitRows = parseVisitResult_(ss, text, receivedAt, staffName, userId);

    if (visitRows.length > 0) {
      const firstRow = visitRows[0];

      if (isAmbiguousUserName_(firstRow[3])) {
        replyMessages.push({
          replyToken,
          userId,
          staffName,
          message:
            "同じ苗字の利用者が複数います。" + NL +
            "フルネームで送信してください。" + NL +
            "入力内容：" + getAmbiguousInputName_(firstRow[3])
        });
        return;
      }

      const visitLock = LockService.getScriptLock();
      if (!visitLock.tryLock(5000)) {
        replyMessages.push({ replyToken, userId, staffName, message: "他の実績登録処理と重複したため、少し待って再送信してください。" });
        return;
      }
      let isDuplicateVisit = false;
      try {
        isDuplicateVisit = isRecentDuplicateVisit_(resultSheet, staffName, firstRow[3], firstRow[1], firstRow[4], firstRow[5], receivedAt);
        if (!isDuplicateVisit) {
          visitRows.forEach(row => resultSheet.appendRow(row));
          bumpReadCache_("schedules");
          updateScheduleStatusFromLineVisit_(scheduleSheet, staffName, firstRow[3], firstRow[1], firstRow[4], firstRow[5], receivedAt);
        }
      } finally {
        visitLock.releaseLock();
      }

      if (isDuplicateVisit) {
        replyMessages.push({ replyToken, userId, staffName, message: "同じ実績が登録済みのため、追加登録しませんでした。" });
        return;
      }

      if (
        firstRow[3] === "不明" ||
        !isRegisteredStaffUser_(ss, staffName, firstRow[3])
      ) {
        replyMessages.push({
          replyToken,
          userId,
          staffName,
          message:
            "利用者が未登録です。" + NL +
            "管理者へ確認してください。" + NL +
            "入力内容：" + firstRow[3]
        });
      } else {
        const couponUpdate = refreshCouponAfterVisit_(ss, firstRow[3], firstRow[1]);
        const couponNote = firstRow[1] === "開始" ? couponNoticeOnVisitStart_(ss, firstRow[3], firstRow[4]) : "";
        replyMessages.push({
          replyToken,
          userId,
          staffName,
          message:
            firstRow[1] === "開始"
              ? "よろしくお願いします。" + NL +
                "利用者：" + firstRow[3] + couponNote
              : "お疲れ様でした。" + NL +
                "利用者：" + firstRow[3] + " の実績を登録しました。" + couponUpdate.warning
        });
      }

      return;
    }

    if (/開始|終了/.test(text) && !isScheduleLikeMessage_(text)) {
      replyMessages.push({ replyToken, userId, staffName,
        message: "実績として登録していません。担当利用者の登録済みフルネームとスペースに続けて、開始または終了を1行で送ってください。\n例：山田太郎 開始／山田太郎様 終了\n様は任意、スペースは半角・全角どちらも可です。「開始します」「終了しました」でも登録できます。苗字のみ、名前なし、あいさつや相談を付けた報告は登録しません。" });
      return;
    }

    // 2. 予定連絡の解析とカレンダー連携・予定シートへの書き込み
    const scheduleRows = parseSchedule_(ss, text, receivedAt, staffName, userId);

    if (scheduleRows.length > 0) {
      const firstRow = scheduleRows[0];

      // 同姓複数の曖昧さチェック
      if (isAmbiguousUserName_(firstRow[2])) {
        replyMessages.push({
          replyToken,
          userId,
          staffName,
          message:
            "同じ苗字の利用者が複数います。" + NL +
            "フルネームで送信してください。" + NL +
            "入力内容：" + getAmbiguousInputName_(firstRow[2])
        });
        return;
      }

      const registeredDates = [];
      const duplicateDates = [];

      scheduleRows.forEach(row => {
        // 重複チェック
        if (isDuplicateSchedule_(scheduleSheet, row[1], row[2], row[3])) {
          duplicateDates.push(row[3]);
          return;
        }

        bumpReadCache_("schedules");
        scheduleSheet.appendRow([
          row[0],
          row[1],
          row[2],
          row[3],
          row[4],
          row[5],
          "",
          ""
        ]);

        registeredDates.push(row[3]);
      });

      // 登録できた日程があれば、まとめて1通で返信する
      if (registeredDates.length > 0) {
        replyMessages.push({
          replyToken,
          userId,
          staffName,
          message:
            "予定を登録しました" + NL +
            "利用者：" + firstRow[2] + NL +
            "日付：" + registeredDates.join("、")
        });
      } else if (duplicateDates.length > 0) {
        // すべて重複していた場合もまとめて通知
        replyMessages.push({
          replyToken,
          userId,
          staffName,
          message:
            "重複のため登録しませんでした" + NL +
            "利用者：" + firstRow[2] + NL +
            "日付：" + duplicateDates.join("、")
        });
      }
    }
  });

  sendReplyMessages_(replyMessages);

  return ContentService.createTextOutput("OK");
}

function doGet(e) {
  const action = e && e.parameter ? e.parameter.action || "ping" : "ping";

  if (action === "ping") {
    return liffResponse_(e, {
      success: true,
      message: "Unified GAS LIFF API OK",
      pricingPolicyVersion: PRICING_POLICY_VERSION,
      userLinkVersion: "2026-09-16-v2-common-entry",
      time: new Date()
    });
  }

  // Every other action acts as the LINE account in lineUserId, so that ID must come
  // from a LIFF access token LINE itself vouches for, not from what the page sends.
  if (action.indexOf("admin") === 0 && action !== "adminPreviewSchedules") bumpReadCache_("adminData");
  liffRequestTiming_ = { start: Date.now(), phases: [], action: action, lineUserId: String(e.parameter.lineUserId || "") };

  if (action === "adminSetupPricingPolicy") {
    return liffResponse_(e, adminSetupPricingPolicy_(e.parameter.lineUserId));
  }

  if (action === "adminSetupAnnualRaise") {
    return liffResponse_(e, adminSetupAnnualRaise_(e.parameter.lineUserId));
  }

  if (action === "getUsers") {
    return liffResponse_(e, getLiffUserList_(e.parameter.lineUserId));
  }

  if (action === "init") {
    return liffResponse_(e, initLiffApp_(
      e.parameter.lineUserId,
      e.parameter.displayName
    ));
  }

  if (action === "commonInit") {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const id = String(e.parameter.lineUserId || "").trim();
    const displayMasterData = getLiffInitDataFromDisplayMaster_(id);
    if (!displayMasterData && getStaffNameCached_(ss, id) === "未登録") {
      return liffResponse_(e, { success: false, role: "userOrPending" });
    }
    return liffResponse_(e, initLiffAppWithSchedules_(ss, id, e.parameter.displayName, displayMasterData));
  }

  if (action === "logLogin") {
    return liffResponse_(e, logLiffLogin_(
      e.parameter.lineUserId,
      e.parameter.displayName
    ));
  }

  if (action === "logUserLiffLogin") {
    return liffResponse_(e, logUserLiffLogin_(
      e.parameter.lineUserId,
      e.parameter.displayName
    ));
  }

  if (action === "logRegisterLiffLogin") {
    return liffResponse_(e, logRegisterLiffLogin_(
      e.parameter.lineUserId,
      e.parameter.displayName
    ));
  }

  if (action === "logStaffRegisterLiffLogin") {
    return liffResponse_(e, logStaffRegisterLiffLogin_(
      e.parameter.lineUserId,
      e.parameter.displayName
    ));
  }

  if (action === "getUserSchedules") {
    return liffResponse_(e, { success: false, schedules: [], message: "ページを開き直してLINEログインしてください。" });
  }

  if (action === "getImportantInfo") {
    return liffResponse_(e, getImportantInfoForLiff_(
      e.parameter.lineUserId,
      e.parameter.displayName
    ));
  }

  if (action === "getAdminDashboard") {
    return liffResponse_(e, getAdminDashboardForLiff_(
      e.parameter.lineUserId,
      e.parameter.displayName
    ));
  }

  if (action === "adminPreviewSchedules") {
    return liffResponse_(e, adminPreviewSchedulesFromLiff_(
      e.parameter.lineUserId,
      e.parameter.displayName,
      e.parameter.targetType,
      e.parameter.targetId
    ));
  }

  if (action === "adminSetupIds") {
    return liffResponse_(e, adminSetupIdsFromLiff_(
      e.parameter.lineUserId,
      e.parameter.displayName
    ));
  }

  if (action === "adminRunDataSetupAll") {
    return liffResponse_(e, adminRunDataSetupAllFromLiff_(
      e.parameter.lineUserId,
      e.parameter.displayName
    ));
  }

  if (action === "adminUpdateLiffDisplayMaster") {
    return liffResponse_(e, adminUpdateLiffDisplayMasterFromLiff_(
      e.parameter.lineUserId,
      e.parameter.displayName
    ));
  }

  if (action === "adminRunCouponAll") {
    return liffResponse_(e, adminRunCouponAllFromLiff_(
      e.parameter.lineUserId,
      e.parameter.displayName
    ));
  }

  if (action === "adminImportUserQuestionnaire") {
    return liffResponse_(e, adminImportUserQuestionnaireFromLiff_(
      e.parameter.lineUserId,
      e.parameter.displayName
    ));
  }

  if (action === "adminImportStaffBankQuestionnaire") {
    return liffResponse_(e, adminImportStaffBankQuestionnaireFromLiff_(
      e.parameter.lineUserId,
      e.parameter.displayName
    ));
  }

  if (action === "adminApplyLineUsers") {
    return liffResponse_(e, adminApplyLineUsersFromLiff_(
      e.parameter.lineUserId,
      e.parameter.displayName
    ));
  }

  if (action === "adminSetupStaffQuestionnaireAutoImportTrigger") {
    return liffResponse_(e, adminSetupStaffQuestionnaireAutoImportTriggerFromLiff_(
      e.parameter.lineUserId,
      e.parameter.displayName
    ));
  }

  if (action === "adminSetupUserQuestionnaireAutoImportTrigger") {
    return liffResponse_(e, adminSetupUserQuestionnaireAutoImportTriggerFromLiff_(
      e.parameter.lineUserId,
      e.parameter.displayName
    ));
  }

  if (action === "adminCreateFirstVisitCandidates") {
    return liffResponse_(e, adminCreateFirstVisitCandidatesFromLiff_(
      e.parameter.lineUserId,
      e.parameter.displayName,
      e.parameter
    ));
  }

  if (action === "adminLineUsage") {
    return liffResponse_(e, adminLineUsageFromLiff_(e.parameter.lineUserId));
  }

  if (action === "adminRunMonthlyCheck") {
    return liffResponse_(e, adminRunMonthlyCheckFromLiff_(e.parameter.lineUserId));
  }

  if (action === "adminPayrollRecheck") {
    return liffResponse_(e, adminPayrollRecheckFromLiff_(e.parameter.lineUserId));
  }

  if (action === "adminPayrollApprove") {
    return liffResponse_(e, adminPayrollApproveFromLiff_(e.parameter.lineUserId));
  }

  if (action === "adminSetupPayrollAuto") {
    return liffResponse_(e, adminSetupPayrollAutoFromLiff_(e.parameter.lineUserId));
  }

  if (action === "adminPayrollStatus") {
    return liffResponse_(e, adminPayrollStatusFromLiff_(e.parameter.lineUserId));
  }

  if (action === "adminMaintenanceStatus") {
    return liffResponse_(e, adminMaintenanceStatusFromLiff_(e.parameter.lineUserId));
  }

  if (action === "adminSetupDailyBackup") {
    return liffResponse_(e, adminSetupDailyBackupFromLiff_(e.parameter.lineUserId));
  }

  if (action === "adminCancelFirstVisitCandidates") {
    return liffResponse_(e, adminCancelFirstVisitCandidatesFromLiff_(
      e.parameter.lineUserId,
      e.parameter.displayName,
      e.parameter.candidateId
    ));
  }

  if (action === "adminConfirmStaffLineLink" || action === "adminRejectStaffLineLink") {
    return liffResponse_(e, adminResolveStaffLineLinkFromLiff_(
      e.parameter.lineUserId,
      e.parameter.displayName,
      e.parameter.staffRow,
      e.parameter.staffName,
      action === "adminConfirmStaffLineLink"
    ));
  }

  if (action === "adminCreateAndShareStaffFolder") {
    return liffResponse_(e, adminCreateAndShareStaffFolderFromLiff_(
      e.parameter.lineUserId,
      e.parameter.displayName,
      e.parameter.staffName
    ));
  }

  if (action === "adminSendStaffBankRegistrationGuide") {
    return liffResponse_(e, adminSendStaffBankRegistrationGuideFromLiff_(
      e.parameter.lineUserId,
      e.parameter.displayName,
      e.parameter.staffId,
      e.parameter.userId
    ));
  }

  if (action === "adminSaveRelationship") {
    return liffResponse_(e, adminSaveRelationshipFromLiff_(
      e.parameter.lineUserId,
      e.parameter.displayName,
      e.parameter.rowNumber,
      e.parameter.staffId,
      e.parameter.userId
    ));
  }

  if (action === "adminDeleteRelationship") {
    return liffResponse_(e, adminDeleteRelationshipFromLiff_(
      e.parameter.lineUserId,
      e.parameter.displayName,
      e.parameter.rowNumber
    ));
  }

  if (action === "recordVisit") {
    return liffResponse_(e, recordVisitFromLiff_(
      e.parameter.lineUserId,
      e.parameter.userName,
      e.parameter.visitType,
      e.parameter.visitDate,
      e.parameter.visitTime,
      e.parameter.scheduleId
    ));
  }

  if (action === "recordSchedule") {
    return liffResponse_(e, recordScheduleFromLiff_(
      e.parameter.lineUserId,
      e.parameter.userName,
      e.parameter.dates || e.parameter.visitDates
    ));
  }

  if (action === "getSchedules") {
    return liffResponse_(e, getSchedulesForLiff_(
      e.parameter.lineUserId
    ));
  }

  if (action === "cancelSchedule") {
    return liffResponse_(e, cancelScheduleFromLiff_(
      e.parameter.lineUserId,
      e.parameter.scheduleId
    ));
  }

  if (action === "cancelVisitStart") {
    return liffResponse_(e, cancelVisitStartFromLiff_(
      e.parameter.lineUserId,
      e.parameter.scheduleId
    ));
  }

  if (action === "updateSchedule") {
    return liffResponse_(e, updateScheduleFromLiff_(
      e.parameter.lineUserId,
      e.parameter.scheduleId,
      e.parameter.userName,
      e.parameter.visitDate || e.parameter.date
    ));
  }

  if (action === "testPush") {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    return liffResponse_(e, testPushFromLiff_(ss, e.parameter));
  }

  return liffResponse_(e, {
    success: false,
    message: "不明なactionです: " + action
  });
}

// Set by doGet so every response can report how long the server spent, and slow
// requests leave a trace in LIFF操作ログ for diagnosing slow screens.
let liffRequestTiming_ = null;
const LIFF_SLOW_REQUEST_MS = 8000;

// Small read-mostly lookups (coupon balances, user resource links) are cached for a few
// minutes. Writers bump the version so the next read is fresh; a missing version is
// replaced with a new one, so an evicted version can never revive old cached data.
const READ_CACHE_SECONDS = 300;

function readCacheVersion_(cache, name) {
  const key = "readCacheVer:" + name;
  let version = cache.get(key);
  if (!version) {
    version = String(Date.now()) + Math.random();
    cache.put(key, version, 21600);
  }
  return version;
}

function bumpReadCache_(name) {
  try {
    CacheService.getScriptCache().put("readCacheVer:" + name, String(Date.now()) + Math.random(), 21600);
  } catch (error) {
    // If the bump fails, cached copies still expire within READ_CACHE_SECONDS.
  }
}

// options: { versions: [names whose bump invalidates this], ttl: seconds }
function cachedRead_(name, loader, options) {
  const versions = (options && options.versions) || [name];
  const ttl = (options && options.ttl) || READ_CACHE_SECONDS;
  let cache = null;
  let key = "";
  try {
    cache = CacheService.getScriptCache();
    key = "readCache:" + name + ":" + versions.map(version => readCacheVersion_(cache, version)).join("-");
    const hit = cache.get(key);
    if (hit) return JSON.parse(hit);
  } catch (error) {
    cache = null;
  }
  const value = loader();
  if (cache) {
    try {
      const json = JSON.stringify(value);
      if (json.length < 90000) cache.put(key, json, ttl);
    } catch (error) {
      // Too large or unavailable: just serve uncached.
    }
  }
  return value;
}

// Records elapsed ms at a named point of the current request (reported as serverPhases).
function markLiffPhase_(name) {
  if (liffRequestTiming_ && liffRequestTiming_.phases) {
    liffRequestTiming_.phases.push(name + ":" + (Date.now() - liffRequestTiming_.start));
  }
}

function liffResponse_(e, data) {
  const callback = e && e.parameter ? e.parameter.callback : "";
  if (liffRequestTiming_ && data && typeof data === "object" && !Array.isArray(data)) {
    const serverMs = Date.now() - liffRequestTiming_.start;
    data.serverMs = serverMs;
    if (liffRequestTiming_.phases && liffRequestTiming_.phases.length) data.serverPhases = liffRequestTiming_.phases.join(" ");
    if (serverMs >= LIFF_SLOW_REQUEST_MS) {
      try {
        saveLiffOperationLog_(SpreadsheetApp.getActiveSpreadsheet(), "slow:" + liffRequestTiming_.action,
          liffRequestTiming_.lineUserId || "", "", "", "", "", "", "遅延",
          "サーバー処理 " + serverMs + "ms", "");
      } catch (error) {
        // Timing logs must never break the response.
      }
    }
    liffRequestTiming_ = null;
  }

  if (callback) {
    return ContentService
      .createTextOutput(callback + "(" + JSON.stringify(data) + ")")
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }

  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function logLiffLogin_(lineUserId, displayName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const staffName = getStaffName_(ss, lineUserId);
  saveLineUserDirectory_(ss, {
    source: "LIFF",
    liffLineUserId: lineUserId,
    displayName: displayName,
    detectedStaffName: staffName,
    checkedAt: new Date()
  });
  const message =
    staffName === "未登録"
      ? "LIFFログインを確認しました。スタッフマスタのLIFF用LINEユーザーIDへ登録してください。表示名：" + (displayName || "")
      : "LIFFログインを確認しました。表示名：" + (displayName || "");

  if (staffName === "未登録") {
    saveUnregisteredLiffLogin_(ss, lineUserId, displayName, "logLogin");
  }

  return {
    success: staffName !== "未登録",
    staffName: staffName,
    lineUserId: lineUserId || "",
    displayName: displayName || "",
    message: message
  };
}

function initLiffApp_(lineUserId, displayName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const displayMasterData = getLiffInitDataFromDisplayMaster_(lineUserId);

  if (displayMasterData) {
    return {
      success: true,
      staffName: displayMasterData.staffName,
      staffResources: displayMasterData.staffResources || {},
      importantInfo: displayMasterData.importantInfo || {},
      users: displayMasterData.users,
      lineUserId: lineUserId || "",
      displayName: displayName || "",
      message: ""
    };
  }

  const staffName = getStaffNameCached_(ss, lineUserId);

  if (staffName === "未登録") {
    saveLineUserDirectory_(ss, {
      source: "LIFF", liffLineUserId: lineUserId,
      displayName: displayName, checkedAt: new Date()
    });
    const message = "スタッフが未登録です。管理者へ確認してください。\nLIFF用LINEユーザーID：" + lineUserId;

    saveUnregisteredLiffLogin_(ss, lineUserId, displayName, "init");

    return {
      success: false,
      staffName: "",
      users: [],
      lineUserId: lineUserId || "",
      displayName: displayName || "",
      message: message
    };
  }

  const users = getLiffUserListFast_(ss, staffName);

  return {
    success: true,
    staffName: staffName,
    importantInfo: {},
    users: users,
    lineUserId: lineUserId || "",
    displayName: displayName || "",
    message: ""
  };
}

// commonInitからスタッフ情報と初回予定を1回の通信でまとめて返す。
// displayMasterDataは呼び出し元(doGet)がすでに取得済みのため、ここでは再取得しない。
function initLiffAppWithSchedules_(ss, lineUserId, displayName, displayMasterData) {
  // The whole staff payload is read-only display data; cache it per account until a
  // visit, schedule or coupon write bumps the version.
  const cacheId = String(lineUserId || "");
  if (cacheId) {
    const cached = cachedRead_("staffView:" + cacheId,
      () => buildLiffAppWithSchedules_(ss, lineUserId, displayName, displayMasterData),
      { versions: ["schedules", "couponDisplay", "displayMaster"] });
    return Object.assign({}, cached, { lineUserId: lineUserId || "", displayName: displayName || "" });
  }
  return buildLiffAppWithSchedules_(ss, lineUserId, displayName, displayMasterData);
}

function buildLiffAppWithSchedules_(ss, lineUserId, displayName, displayMasterData) {
  const base = displayMasterData
    ? {
        success: true,
        staffName: displayMasterData.staffName,
        staffResources: displayMasterData.staffResources || {},
        importantInfo: displayMasterData.importantInfo || {},
        users: displayMasterData.users,
        lineUserId: lineUserId || "",
        displayName: displayName || "",
        message: ""
      }
    : initLiffApp_(lineUserId, displayName);

  if (!base.success) {
    return Object.assign({ schedules: [] }, base);
  }

  const scheduleSheet = ss.getSheetByName(SCHEDULE_SHEET_NAME);
  if (!scheduleSheet) {
    return Object.assign({}, base, { schedules: [], message: "訪問予定シートがありません。" });
  }

  markLiffPhase_("base");
  const visitStatusIndex = buildVisitStatusIndex_(ss.getSheetByName(VISIT_RESULT_SHEET_NAME), base.staffName, undefined, new Date(getLiffScheduleDateWindow_().startTime));
  markLiffPhase_("visitIndex");
  const schedules = collectActiveSchedulesForStaff_(scheduleSheet, base.staffName, visitStatusIndex);
  markLiffPhase_("schedules");
  enrichLiffScheduleItemsWithUserResources_(ss, schedules);
  markLiffPhase_("enrich");

  return Object.assign({}, base, { schedules: schedules });
}

function logUserLiffLogin_(lineUserId, displayName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const match = findUserDirectoryMatchByLineOrName_(ss, lineUserId, displayName);
  const now = new Date();

  saveLineUserDirectory_(ss, {
    source: "利用者LIFF",
    liffLineUserId: lineUserId,
    displayName: displayName,
    detectedUserName: match ? match.name : "",
    checkedAt: now
  });

  saveLiffOperationLog_(
    ss,
    "logUserLiffLogin",
    lineUserId,
    "",
    match ? match.name : "",
    "",
    "",
    "",
    match ? "候補あり" : "未紐づけ",
    match
      ? "利用者LIFFログインを確認しました。利用者候補：" + match.name
      : "利用者LIFFログインを確認しました。LINEユーザー一覧から利用者マスタへ紐づけしてください。",
    displayName
  );

  return {
    success: true,
    linked: !!match,
    userName: match ? match.name : "",
    lineUserId: lineUserId || "",
    displayName: displayName || "",
    message: match
      ? "利用者情報を確認しました。"
      : "LINE情報を保存しました。管理者が利用者マスタへ紐づけ後、予約を確認できます。"
  };
}

function logRegisterLiffLogin_(lineUserId, displayName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const registered = ADMIN_LINE_USER_ID && ADMIN_LINE_USER_ID === String(lineUserId || "").trim()
    ? "staff"
    : findRegisteredAccountKind_(ss, lineUserId);
  if (registered === "user") {
    return { success: true, registered: registered,
      message: "すでにご利用登録がお済みです。ご予約の確認は、メニューの「予約確認」から開いてください。" };
  }
  // スタッフ（と管理者）は止めずに、利用者の代理登録画面へ進める。
  if (registered === "staff") {
    return { success: true, registered: "staff",
      message: "スタッフの方は、利用者様の代理登録ができます。" };
  }
  return saveRegistrationContact_(ss, lineUserId, displayName);
}

function logStaffRegisterLiffLogin_(lineUserId, displayName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (findRegisteredAccountKind_(ss, lineUserId) === "staff") {
    return { success: true, registered: "staff",
      message: "スタッフ登録はお済みです。もう一度登録する必要はありません。" };
  }
  return saveRegistrationContact_(ss, lineUserId, displayName,
    { source: "スタッフ新規登録LIFF" });
}

function saveUnregisteredLiffLogin_(ss, lineUserId, displayName, action) {
  saveLiffOperationLog_(
    ss,
    action || "init",
    lineUserId,
    "未登録",
    "",
    "",
    "",
    "",
    "未登録",
    "LIFFログインを確認しました。スタッフマスタのLIFF用LINEユーザーIDへ登録してください。表示名：" + (displayName || ""),
    displayName || ""
  );

  notifyAdminUnregisteredLiffLogin_(ss, lineUserId, displayName, action);
}

function notifyAdminUnregisteredLiffLogin_(ss, lineUserId, displayName, action) {
  const targetLineUserId = String(lineUserId || "").trim();
  if (!targetLineUserId) return;

  const props = PropertiesService.getScriptProperties();
  const notifiedKey = "UNREGISTERED_LIFF_ADMIN_NOTIFIED_" + targetLineUserId;

  if (props.getProperty(notifiedKey)) return;

  const message =
    "未登録のLINEアカウントがWebアプリへアクセスしました。\n\n" +
    "LIFF用LINEユーザーID：\n" + targetLineUserId + "\n" +
    "LINE表示名：" + (displayName || "未取得") + "\n" +
    "操作：" + (action || "init") + "\n\n" +
    "利用者・ご家族・スタッフのどなたかを確認してください。表示名だけで紐づけず、利用者は利用者LINE連携、スタッフはスタッフマスタで確認・登録してください。";

  try {
    // LINE送受信ログには sendPushMessage_ が残す。
    const result = sendTeamNotice_(ss, message);
    const success = !!(result && result.success);

    if (success) {
      props.setProperty(notifiedKey, new Date().toISOString());
    }

    saveLiffOperationLog_(
      ss,
      "notifyAdminUnregisteredLiff",
      targetLineUserId,
      "未登録",
      "",
      "",
      "",
      "",
      success ? "成功" : "失敗",
      success
        ? "管理者へ初回ログイン通知を送信しました。"
        : "管理者への初回ログイン通知に失敗しました：" + ((result && result.message) || ""),
      displayName || ""
    );
  } catch (error) {
    saveLiffOperationLog_(
      ss,
      "notifyAdminUnregisteredLiff",
      targetLineUserId,
      "未登録",
      "",
      "",
      "",
      "",
      "失敗",
      error && error.stack ? error.stack : String(error),
      displayName || ""
    );
  }
}

function getLiffUserList_(lineUserId) {
  const cacheId = String(lineUserId || "");
  if (cacheId) {
    return cachedRead_("staffUserList:" + cacheId, () => buildLiffUserList_(lineUserId),
      { versions: ["adminData", "schedules", "displayMaster"] });
  }
  return buildLiffUserList_(lineUserId);
}

function buildLiffUserList_(lineUserId) {
  const displayMasterData = getLiffInitDataFromDisplayMaster_(lineUserId);

  if (displayMasterData) {
    return {
      success: true,
      staffName: displayMasterData.staffName,
      importantInfo: displayMasterData.importantInfo || {},
      users: displayMasterData.users,
      message: ""
    };
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const staffName = getStaffNameCached_(ss, lineUserId);

  if (staffName === "未登録") {
    const message = "スタッフが未登録です。管理者へ確認してください。\nLINEユーザーID：" + lineUserId;

    saveLiffOperationLog_(
      ss,
      "getUsers",
      lineUserId,
      staffName,
      "",
      "",
      "",
      "",
      "失敗",
      message
    );

    return {
      success: false,
      staffName: "",
      users: [],
      message: message
    };
  }

  const users = getLiffUserListFast_(ss, staffName);

  saveLiffOperationLog_(
    ss,
    "getUsers",
    lineUserId,
    staffName,
    "",
    "",
    "",
    "",
    "成功",
    "利用者取得：" + users.length + "件"
  );

  return {
    success: true,
    staffName: staffName,
    importantInfo: getImportantInfoLinks_(ss),
    users: users,
    message: ""
  };
}

function getLiffInitDataFromDisplayMaster_(lineUserId) {
  const targetUserId = String(lineUserId || "").trim();
  if (!targetUserId) return null;

  const cache = CacheService.getScriptCache();
  const cacheKey = "liffInit:" + getLiffDisplayMasterCacheVersion_() + ":" + targetUserId;
  const cached = cache.get(cacheKey);

  if (cached) {
    return JSON.parse(cached);
  }

  const propertyData = getLiffInitDataFromProperties_(targetUserId);
  if (propertyData !== undefined) {
    if (propertyData) cache.put(cacheKey, JSON.stringify(propertyData), LIFF_INIT_CACHE_SECONDS);
    return propertyData;
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(LIFF_DISPLAY_MASTER_SHEET_NAME);
  if (!sheet || sheet.getLastRow() < 2) return null;

  const headerMap = getHeaderColumnMap_(sheet);
  const lineUserIdCol = getColumnIndex_(headerMap, ["LIFF用LINEユーザーID"], 0);
  const staffNameCol = getColumnIndex_(headerMap, ["スタッフ名"], 1);
  const usersCol = getColumnIndex_(headerMap, ["利用者一覧"], 2);
  const staffFolderUrlCol = getColumnIndex_(headerMap, [LIFF_STAFF_FOLDER_LINK_HEADER, "スタッフフォルダURL"], -1);
  const payslipFolderUrlCol = getColumnIndex_(headerMap, [LIFF_PAYSLIP_FOLDER_LINK_HEADER, "給与明細フォルダURL"], -1);
  const userLinksJsonCol = getColumnIndex_(headerMap, ["利用者リンクJSON"], -1);
  const values = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();

  for (let i = 0; i < values.length; i++) {
    const rowUserId = String(values[i][lineUserIdCol] || "").trim();
    if (rowUserId !== targetUserId) continue;

    const staffName = String(values[i][staffNameCol] || "").trim();
    const userText = String(values[i][usersCol] || "").trim();
    if (!staffName) return null;

    const users = parseLiffUserLinksJson_(
      userLinksJsonCol >= 0 ? values[i][userLinksJsonCol] : "",
      userText
    );
    const data = {
      staffName: staffName,
      staffResources: {
        staffFolderUrl: (staffFolderUrlCol >= 0 ? normalizeResourceUrl_(values[i][staffFolderUrlCol]) : "") ||
          (payslipFolderUrlCol >= 0 ? normalizeResourceUrl_(values[i][payslipFolderUrlCol]) : "")
      },
      importantInfo: {},
      users: users
    };

    cache.put(cacheKey, JSON.stringify(data), LIFF_INIT_CACHE_SECONDS);
    return data;
  }

  return null;
}

function getLiffInitDataFromProperties_(lineUserId) {
  // One getProperties() call instead of one getProperty() round trip per chunk.
  const all = PropertiesService.getScriptProperties().getProperties();
  const chunkCount = Number(all.LIFF_DISPLAY_MASTER_JSON_CHUNK_COUNT || 0);
  let json = "";

  if (chunkCount > 0) {
    for (let i = 0; i < chunkCount; i++) {
      json += all["LIFF_DISPLAY_MASTER_JSON_" + i] || "";
    }
  } else {
    json = all.LIFF_DISPLAY_MASTER_JSON || "";
  }

  if (!json) return undefined;

  try {
    const map = JSON.parse(json);
    if (!map || typeof map !== "object" || Array.isArray(map)) return undefined;
    return map[lineUserId] || null;
  } catch (error) {
    return undefined;
  }
}

function saveLiffDisplayMasterProperties_(initDataMap) {
  const props = PropertiesService.getScriptProperties();
  const oldChunkCount = Number(props.getProperty("LIFF_DISPLAY_MASTER_JSON_CHUNK_COUNT") || 0);
  const json = JSON.stringify(initDataMap);
  const chunkSize = 8000;
  const chunks = [];

  for (let i = 0; i < json.length; i += chunkSize) {
    chunks.push(json.slice(i, i + chunkSize));
  }

  const properties = {
    LIFF_DISPLAY_MASTER_CACHE_VERSION: String(Date.now()),
    LIFF_DISPLAY_MASTER_JSON_CHUNK_COUNT: String(chunks.length)
  };

  chunks.forEach((chunk, index) => {
    properties["LIFF_DISPLAY_MASTER_JSON_" + index] = chunk;
  });

  props.setProperties(properties);
  // Screen payloads embed the staff's user list, so they must be rebuilt whenever the
  // LIFF display master is refreshed (admin LIFF action or spreadsheet menu).
  bumpReadCache_("displayMaster");
  props.deleteProperty("LIFF_DISPLAY_MASTER_JSON");

  for (let i = chunks.length; i < oldChunkCount; i++) {
    props.deleteProperty("LIFF_DISPLAY_MASTER_JSON_" + i);
  }
}

function getLiffUserListFast_(ss, staffName) {
  const cache = CacheService.getScriptCache();
  const cacheKey = "liffUsers:" + normalizeName_(staffName);
  const cached = cache.get(cacheKey);

  if (cached) {
    return JSON.parse(cached);
  }

  const sheet = ss.getSheetByName(STAFF_USER_MASTER_SHEET_NAME);
  if (!sheet) {
    return [];
  }

  const values = sheet.getDataRange().getValues();
  const users = [];
  const seen = {};

  seen[normalizeName_(TEST_USER_NAME)] = true;
  users.push({
    name: TEST_USER_NAME
  });

  for (let i = 1; i < values.length; i++) {
    const masterStaff = values[i][0];
    const formalName = values[i][1];

    if (!formalName) continue;
    if (normalizeName_(masterStaff) !== normalizeName_(staffName)) continue;
    if (seen[normalizeName_(formalName)]) continue;

    seen[normalizeName_(formalName)] = true;
    users.push({
      name: formalName
    });
  }

  cache.put(cacheKey, JSON.stringify(users), LIFF_INIT_CACHE_SECONDS);
  return users;
}

function recordVisitFromLiff_(lineUserId, userName, visitType, visitDate, visitTime, scheduleId) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const resultSheet = ss.getSheetByName(VISIT_RESULT_SHEET_NAME);
  const scheduleSheet = ss.getSheetByName(SCHEDULE_SHEET_NAME);
  const staffName = getStaffName_(ss, lineUserId);
  const resolvedUserName = resolveUserName_(ss, staffName, userName);
  const type = visitType === "開始" ? "開始" : "終了";
  const now = new Date();
  const targetDate = normalizeLiffDateText_(visitDate, now);
  const targetTime = normalizeLiffTimeText_(visitTime, now);
  const originalText = "LIFF実績登録：" + resolvedUserName + " " + type;
  let linkedScheduleRow = null;

  if (!resultSheet) {
    const message = "訪問実績シートがありません。";

    saveLiffOperationLog_(
      ss,
      "recordVisit",
      lineUserId,
      staffName,
      userName,
      visitType,
      visitDate,
      visitTime,
      "失敗",
      message
    );

    return {
      success: false,
      message: message
    };
  }

  if (staffName === "未登録") {
    const message = "スタッフが未登録です。管理者へ確認してください。\nLINEユーザーID：" + lineUserId;

    saveLiffOperationLog_(
      ss,
      "recordVisit",
      lineUserId,
      staffName,
      userName,
      visitType,
      visitDate,
      visitTime,
      "失敗",
      message
    );

    return {
      success: false,
      message: message
    };
  }

  if (!userName) {
    const message = "利用者を選択してください。";

    saveLiffOperationLog_(
      ss,
      "recordVisit",
      lineUserId,
      staffName,
      userName,
      visitType,
      visitDate,
      visitTime,
      "失敗",
      message
    );

    return {
      success: false,
      message: message
    };
  }

  if (isAmbiguousUserName_(resolvedUserName)) {
    const message = "同じ苗字の利用者が複数います。フルネームで選択してください。";

    saveLiffOperationLog_(
      ss,
      "recordVisit",
      lineUserId,
      staffName,
      userName,
      visitType,
      visitDate,
      visitTime,
      "失敗",
      message
    );

    return {
      success: false,
      message: message
    };
  }

  if (!isRegisteredStaffUser_(ss, staffName, resolvedUserName)) {
    const message = "利用者が未登録です。管理者へ確認してください。";

    saveUnknownUser_(ss, now, staffName, resolvedUserName, originalText);
    saveLiffOperationLog_(
      ss,
      "recordVisit",
      lineUserId,
      staffName,
      resolvedUserName,
      visitType,
      visitDate,
      visitTime,
      "失敗",
      message
    );

    return {
      success: false,
      message: message
    };
  }

  // 先の予定の「開始」を押し間違えるのを防ぐため、開始は訪問する当日（と過去の日付）だけ受け付ける。
  if (type === "開始" && isFutureVisitDate_(visitDate, now)) {
    const message = "予定日より前に開始は登録できません。訪問する当日に「開始」を押してください。";
    saveLiffOperationLog_(ss, "recordVisit:future", lineUserId, staffName, resolvedUserName, type, targetDate, targetTime, "失敗", message);
    return {
      success: false,
      message: message
    };
  }

  const visitLock = LockService.getScriptLock();
  if (!visitLock.tryLock(5000)) {
    const message = "他の実績登録処理と重複したため、少し待って再送信してください。";
    saveLiffOperationLog_(ss, "recordVisit:lock", lineUserId, staffName, resolvedUserName, type, targetDate, targetTime, "失敗", message);
    return {
      success: false,
      message: message
    };
  }

  try {
  if (scheduleId) {
    if (!scheduleSheet) {
      const message = "訪問予定シートがありません。";
      saveLiffOperationLog_(ss, "recordVisit:schedule", lineUserId, staffName, resolvedUserName, type, targetDate, targetTime, "失敗", message);
      return {
        success: false,
        message: message
      };
    }

    ensureScheduleStatusColumns_(scheduleSheet);
    const targetSchedule = getEditableScheduleRow_(scheduleSheet, staffName, scheduleId);
    if (!targetSchedule.success) {
      saveLiffOperationLog_(ss, "recordVisit:schedule", lineUserId, staffName, resolvedUserName, type, targetDate, targetTime, "失敗", targetSchedule.message);
      return targetSchedule;
    }

    linkedScheduleRow = targetSchedule.row;
    if (
      normalizeName_(linkedScheduleRow.userName) !== normalizeName_(resolvedUserName) ||
      normalizeVisitDateKey_(linkedScheduleRow.visitDate) !== normalizeVisitDateKey_(targetDate)
    ) {
      const message = "予定と実績の利用者または日付が一致しません。画面を更新してください。";
      saveLiffOperationLog_(ss, "recordVisit:schedule", lineUserId, staffName, resolvedUserName, type, targetDate, targetTime, "失敗", message);
      return {
        success: false,
        message: message
      };
    }

    const scheduleStatus = String(linkedScheduleRow.status || "").trim();
    if (scheduleStatus === "完了") {
      const message = "この予定はすでに完了しています。重複登録を防止しました。";
      saveLiffOperationLog_(ss, "recordVisit:schedule", lineUserId, staffName, resolvedUserName, type, targetDate, targetTime, "重複", message);
      return {
        success: false,
        duplicate: true,
        message: message
      };
    }

    if (type === "開始" && scheduleStatus === "訪問中") {
      const message = "この予定はすでに開始済みです。重複登録を防止しました。";
      saveLiffOperationLog_(ss, "recordVisit:schedule", lineUserId, staffName, resolvedUserName, type, targetDate, targetTime, "重複", message);
      return {
        success: false,
        duplicate: true,
        message: message
      };
    }

    // A start reported through a LINE message may not have moved this row to 訪問中
    // (e.g. before LINE reports updated the schedule sheet), so the visit log counts too.
    if (type === "終了" && scheduleStatus !== "訪問中" && !hasLoggedVisitStart_(resultSheet, staffName, resolvedUserName, targetDate, now)) {
      const message = "開始登録がないため、終了実績は登録できません。先に開始を登録してください。";
      saveLiffOperationLog_(ss, "recordVisit:schedule", lineUserId, staffName, resolvedUserName, type, targetDate, targetTime, "失敗", message);
      return {
        success: false,
        message: message
      };
    }

    // 予定シートの状態列は経路(LIFF/LINEメッセージ)によって更新されない場合があるため、
    // 実際の訪問実績ログ(両経路が書き込む唯一の共通シート)も突き合わせて二重登録を防ぐ。
    const linkedVisitStatus = getVisitStatusForSchedule_(
      buildVisitStatusIndex_(resultSheet, staffName, resolvedUserName, parseComparisonDate_(targetDate, now)),
      parseComparisonDate_(targetDate, now),
      staffName,
      resolvedUserName
    );
    if (linkedVisitStatus && ((type === "開始" && linkedVisitStatus.hasStart) || (type === "終了" && linkedVisitStatus.hasEnd))) {
      const message = "この予定の" + type + "実績はすでに別の経路で登録されています。重複登録を防止しました。";
      saveLiffOperationLog_(ss, "recordVisit:schedule", lineUserId, staffName, resolvedUserName, type, targetDate, targetTime, "重複", message);
      return {
        success: false,
        duplicate: true,
        message: message
      };
    }
  }

  if (isRecentDuplicateVisit_(resultSheet, staffName, resolvedUserName, type, targetDate, targetTime, now)) {
    const message = "同じ内容の実績がすでに登録されています。重複登録を防止しました。";

    saveLiffOperationLog_(
      ss,
      "recordVisit:duplicate",
      lineUserId,
      staffName,
      resolvedUserName,
      type,
      targetDate,
      targetTime,
      "重複",
      message
    );

    return {
      success: false,
      duplicate: true,
      message: message
    };
  }

  bumpReadCache_("schedules");
  resultSheet.appendRow([
    now,
    type,
    staffName,
    resolvedUserName,
    targetDate,
    targetTime,
    originalText,
    lineUserId
  ]);

  saveLineMessageLog_(
    ss,
    now,
    "LIFF",
    staffName,
    lineUserId,
    originalText
  );

  if (linkedScheduleRow) {
    updateLinkedScheduleVisitStatus_(scheduleSheet, linkedScheduleRow.rowNumber, type, targetDate, targetTime, now);
  }
  } finally {
    visitLock.releaseLock();
  }

  const couponUpdate = refreshCouponAfterVisit_(ss, resolvedUserName, type);
  const couponNote = type === "開始" ? couponNoticeOnVisitStart_(ss, resolvedUserName, targetDate) : "";
  const message = "利用者：" + resolvedUserName + " 様の" + type + "実績を登録しました。" + couponUpdate.warning + couponNote;

  saveLiffOperationLog_(
    ss,
    "recordVisit",
    lineUserId,
    staffName,
    resolvedUserName,
    type,
    targetDate,
    targetTime,
    "成功",
    message
  );

  sendVisitConfirmationPushFromLiff_(
    ss,
    lineUserId,
    staffName,
    resolvedUserName,
    type,
    couponNote
  );

  return {
    success: true,
    message: message
  };
}

function recordScheduleFromLiff_(lineUserId, userName, dates) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const scheduleSheet = ss.getSheetByName(SCHEDULE_SHEET_NAME);
  const staffName = getStaffName_(ss, lineUserId);
  const now = new Date();

  if (!scheduleSheet) {
    const message = "訪問予定シートがありません。";

    saveLiffOperationLog_(
      ss,
      "recordSchedule",
      lineUserId,
      staffName,
      userName,
      "",
      dates,
      "",
      "失敗",
      message
    );

    return {
      success: false,
      message: message
    };
  }

  ensureScheduleStatusColumns_(scheduleSheet);

  if (staffName === "未登録") {
    const message = "スタッフが未登録です。管理者へ確認してください。\nLINEユーザーID：" + lineUserId;

    saveLiffOperationLog_(
      ss,
      "recordSchedule",
      lineUserId,
      staffName,
      userName,
      "",
      dates,
      "",
      "失敗",
      message
    );

    return {
      success: false,
      message: message
    };
  }

  if (!userName || !dates) {
    const message = "利用者と予定日を入力してください。";

    saveLiffOperationLog_(
      ss,
      "recordSchedule",
      lineUserId,
      staffName,
      userName,
      "",
      dates,
      "",
      "失敗",
      message
    );

    return {
      success: false,
      message: message
    };
  }

  const resolvedUserName = resolveUserName_(ss, staffName, userName);

  if (isAmbiguousUserName_(resolvedUserName)) {
    const message = "同じ苗字の利用者が複数います。フルネームで選択してください。";

    saveLiffOperationLog_(
      ss,
      "recordSchedule",
      lineUserId,
      staffName,
      userName,
      "",
      dates,
      "",
      "失敗",
      message
    );

    return {
      success: false,
      message: message
    };
  }

  if (!isRegisteredStaffUser_(ss, staffName, resolvedUserName)) {
    const message = "利用者が未登録です。管理者へ確認してください。";

    saveUnknownUser_(ss, now, staffName, resolvedUserName, "LIFF予定登録：" + userName + " " + dates);
    saveLiffOperationLog_(
      ss,
      "recordSchedule",
      lineUserId,
      staffName,
      resolvedUserName,
      "",
      dates,
      "",
      "失敗",
      message
    );

    return {
      success: false,
      message: message
    };
  }

  const dateList = splitScheduleDateText_(dates);

  if (dateList.length === 0) {
    const message = "訪問予定日を正しい形式で入力してください。";

    saveLiffOperationLog_(
      ss,
      "recordSchedule",
      lineUserId,
      staffName,
      resolvedUserName,
      "",
      dates,
      "",
      "失敗",
      message
    );

    return {
      success: false,
      message: message
    };
  }

  const registeredDates = [];
  const duplicateDates = [];

  dateList.forEach(dateText => {
    if (isDuplicateSchedule_(scheduleSheet, staffName, resolvedUserName, dateText)) {
      duplicateDates.push(dateText);
      return;
    }

    bumpReadCache_("schedules");
    scheduleSheet.appendRow([
      now,
      staffName,
      resolvedUserName,
      dateText,
      "LIFF予定登録：" + dates,
      lineUserId,
      "",
      "",
      "予定",
      now,
      ""
    ]);

    registeredDates.push(dateText);
  });

  const message =
    registeredDates.length > 0
      ? "予定を登録しました。日付：" + registeredDates.join("、")
      : "重複のため登録しませんでした。日付：" + duplicateDates.join("、");

  saveLiffOperationLog_(
    ss,
    "recordSchedule",
    lineUserId,
    staffName,
    resolvedUserName,
    "",
    dateList.join("、"),
    "",
    registeredDates.length > 0 ? "成功" : "重複",
    message
  );

  if (registeredDates.length > 0) {
    sendScheduleConfirmationPushFromLiff_(
      ss,
      lineUserId,
      staffName,
      resolvedUserName,
      registeredDates
    );
  }

  return {
    success: true,
    staffName: staffName,
    message: message
  };
}

function getSchedulesForLiff_(lineUserId) {
  const cacheId = String(lineUserId || "");
  if (cacheId) {
    return cachedRead_("staffSchedules:" + cacheId, () => buildSchedulesForLiff_(lineUserId),
      { versions: ["schedules", "couponDisplay", "displayMaster"] });
  }
  return buildSchedulesForLiff_(lineUserId);
}

function buildSchedulesForLiff_(lineUserId) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const scheduleSheet = ss.getSheetByName(SCHEDULE_SHEET_NAME);
  const displayMasterData = getLiffInitDataFromDisplayMaster_(lineUserId);
  const staffName = getStaffName_(ss, lineUserId);

  if (!scheduleSheet) {
    return {
      success: false,
      message: "訪問予定シートがありません。",
      schedules: []
    };
  }

  if (staffName === "未登録") {
    return {
      success: false,
      message: "スタッフが未登録です。管理者へ確認してください。\nLINEユーザーID：" + lineUserId,
      schedules: []
    };
  }

  const visitStatusIndex = buildVisitStatusIndex_(ss.getSheetByName(VISIT_RESULT_SHEET_NAME), staffName, undefined, new Date(getLiffScheduleDateWindow_().startTime));
  const schedules = collectActiveSchedulesForStaff_(scheduleSheet, staffName, visitStatusIndex);
  enrichLiffScheduleItemsWithUserResources_(ss, schedules);

  return {
    success: true,
    staffName: staffName,
    staffResources: displayMasterData ? displayMasterData.staffResources || {} : {},
    importantInfo: {},
    users: displayMasterData ? displayMasterData.users || [] : [],
    schedules: schedules
  };
}

function getUserSchedulesForLiff_(lineUserId, displayName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const scheduleSheet = ss.getSheetByName(SCHEDULE_SHEET_NAME);
  const match = findUserDirectoryMatchByLineOrName_(ss, lineUserId, displayName);

  logUserLiffLogin_(lineUserId, displayName);

  if (!scheduleSheet) {
    return {
      success: false,
      message: "訪問予定シートがありません。",
      schedules: []
    };
  }

  if (!match) {
    return {
      success: false,
      linked: false,
      message: "利用者情報がまだ紐づいていません。管理者が確認後、予約を表示できます。",
      lineUserId: lineUserId || "",
      liffLineUserId: lineUserId || "",
      messagingLineUserId: "",
      displayName: displayName || "",
      schedules: []
    };
  }

  ensureScheduleStatusColumns_(scheduleSheet);
  const visitStatusIndex = buildVisitStatusIndex_(ss.getSheetByName(VISIT_RESULT_SHEET_NAME), undefined, undefined, new Date(getLiffScheduleDateWindow_().startTime));
  const schedules = collectActiveSchedulesForUser_(scheduleSheet, match.name, visitStatusIndex);
  enrichLiffScheduleItemsWithUserResources_(ss, schedules);

  return {
    success: true,
    linked: true,
    userName: match.name,
    userId: match.userId || "",
    lineUserId: lineUserId || "",
    liffLineUserId: match.liffLineUserId || lineUserId || "",
    messagingLineUserId: match.messagingLineUserId || "",
    displayName: displayName || "",
    lineDisplayName: match.lineDisplayName || displayName || "",
    importantInfo: getImportantInfoLinks_(ss),
    schedules: schedules,
    message: schedules.length ? "" : "対象期間内の予約はありません。"
  };
}

function getImportantInfoForLiff_(lineUserId, displayName) {
  const cacheId = String(lineUserId || "");
  if (cacheId) {
    return cachedRead_("importantInfo:" + cacheId, () => buildImportantInfoForLiff_(lineUserId, displayName),
      { versions: ["adminData", "userLinks", "displayMaster"] });
  }
  return buildImportantInfoForLiff_(lineUserId, displayName);
}

function buildImportantInfoForLiff_(lineUserId, displayName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const id = String(lineUserId || "").trim();
  const name = String(displayName || "").trim();

  if (!id) {
    return {
      success: false,
      role: "",
      message: "LINE情報を確認できませんでした。LINEから開き直してください。",
      importantInfo: {}
    };
  }

  const displayMasterData = getLiffInitDataFromDisplayMaster_(id);
  if (displayMasterData) {
    return {
      success: true,
      role: "staff",
      staffName: displayMasterData.staffName || "",
      lineUserId: id,
      displayName: name,
      importantInfo: getImportantInfoLinks_(ss),
      users: displayMasterData.users || [],
      message: ""
    };
  }

  const staffName = getStaffNameCached_(ss, id);
  if (staffName && staffName !== "未登録") {
    return {
      success: true,
      role: "staff",
      staffName: staffName,
      lineUserId: id,
      displayName: name,
      importantInfo: getImportantInfoLinks_(ss),
      users: getLiffUserListFast_(ss, staffName),
      message: ""
    };
  }

  const match = findUserDirectoryMatchByLineOrName_(ss, id, name);
  if (match) {
    return {
      success: true,
      linked: true,
      role: "user",
      userName: match.name,
      userId: match.userId || "",
      lineUserId: id,
      liffLineUserId: match.liffLineUserId || id,
      messagingLineUserId: match.messagingLineUserId || "",
      displayName: name,
      lineDisplayName: match.lineDisplayName || name,
      importantInfo: getImportantInfoLinks_(ss),
      message: ""
    };
  }

  saveLineUserDirectory_(ss, {
    source: "重要事項説明LIFF",
    liffLineUserId: id,
    displayName: name,
    checkedAt: new Date()
  });
  saveUnregisteredLiffLogin_(ss, id, name, "getImportantInfo");

  return {
    success: false,
    linked: false,
    role: "",
    message: "利用者様またはスタッフとして登録後に確認できます。スタッフへお問い合わせください。",
    lineUserId: id,
    displayName: name,
    importantInfo: {}
  };
}

function cancelScheduleFromLiff_(lineUserId, scheduleId) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const scheduleSheet = ss.getSheetByName(SCHEDULE_SHEET_NAME);
  const staffName = getStaffName_(ss, lineUserId);
  const now = new Date();

  if (!scheduleSheet) {
    return {
      success: false,
      message: "訪問予定シートがありません。"
    };
  }

  ensureScheduleStatusColumns_(scheduleSheet);
  const target = getEditableScheduleRow_(scheduleSheet, staffName, scheduleId);

  if (!target.success) {
    saveLiffOperationLog_(ss, "cancelSchedule", lineUserId, staffName, "", "", "", "", "失敗", target.message);
    return target;
  }

  const row = target.row;
  if (row.status === "完了" || row.status === "訪問中") {
    const message = row.status === "完了"
      ? "この予定はすでに完了しているため、キャンセルできません。"
      : "この予定は開始済みのため、キャンセルできません。終了登録を確認してください。";
    saveLiffOperationLog_(ss, "cancelSchedule", lineUserId, staffName, row.userName, "", row.visitDate, "", "失敗", message);
    return {
      success: false,
      message: message
    };
  }

  bumpReadCache_("schedules");
  scheduleSheet.getRange(row.rowNumber, 9, 1, 3).setValues([[
    "キャンセル",
    now,
    "LIFFキャンセル：" + row.userName + " " + row.visitDate
  ]]);

  const message = "予定をキャンセルしました。利用者：" + row.userName + " 様、日付：" + row.visitDate;

  saveLiffOperationLog_(
    ss,
    "cancelSchedule",
    lineUserId,
    staffName,
    row.userName,
    "",
    row.visitDate,
    "",
    "成功",
    message
  );

  return {
    success: true,
    message: message
  };
}

// 開始を押し間違えたときに、スタッフ自身が開始の実績を取り消す。
// 訪問実績の開始行は消さずに種別を「開始取消」に書き換える（給与・回数券・画面の状態は
// すべて種別で判定するので、以後は開始として数えない）。予定の状態は「予定」に戻す。
// 終了まで登録済みの予定は対象外（管理者が確認する）。
const VISIT_START_CANCELLED_TYPE = "開始取消";

function cancelVisitStartFromLiff_(lineUserId, scheduleId) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const scheduleSheet = ss.getSheetByName(SCHEDULE_SHEET_NAME);
  const resultSheet = ss.getSheetByName(VISIT_RESULT_SHEET_NAME);
  const staffName = getStaffName_(ss, lineUserId);
  const now = new Date();

  if (!scheduleSheet) {
    return {
      success: false,
      message: "訪問予定シートがありません。"
    };
  }

  ensureScheduleStatusColumns_(scheduleSheet);
  const target = getEditableScheduleRow_(scheduleSheet, staffName, scheduleId);

  if (!target.success) {
    saveLiffOperationLog_(ss, "cancelVisitStart", lineUserId, staffName, "", "開始", "", "", "失敗", target.message);
    return target;
  }

  const row = target.row;
  if (row.status === "完了") {
    const message = "この予定はすでに完了しているため、開始を取り消せません。管理者へ連絡してください。";
    saveLiffOperationLog_(ss, "cancelVisitStart", lineUserId, staffName, row.userName, "開始", row.visitDate, "", "失敗", message);
    return {
      success: false,
      message: message
    };
  }

  const visitLock = LockService.getScriptLock();
  if (!visitLock.tryLock(5000)) {
    const message = "他の実績登録処理と重複したため、少し待ってもう一度操作してください。";
    saveLiffOperationLog_(ss, "cancelVisitStart:lock", lineUserId, staffName, row.userName, "開始", row.visitDate, "", "失敗", message);
    return {
      success: false,
      message: message
    };
  }

  let cancelledCount = 0;
  try {
    const visitDay = parseComparisonDate_(row.visitDateValue || row.visitDate, now);
    const found = findVisitStartRowsForSchedule_(resultSheet, staffName, row.userName, visitDay);

    if (found.hasEnd) {
      const message = "終了も登録済みのため、この画面からは取り消せません。管理者へ連絡してください。";
      saveLiffOperationLog_(ss, "cancelVisitStart", lineUserId, staffName, row.userName, "開始", row.visitDate, "", "失敗", message);
      return {
        success: false,
        message: message
      };
    }

    if (row.status !== "訪問中" && found.startRows.length === 0) {
      const message = "開始の登録がないため、取り消すものがありません。画面を更新してください。";
      saveLiffOperationLog_(ss, "cancelVisitStart", lineUserId, staffName, row.userName, "開始", row.visitDate, "", "失敗", message);
      return {
        success: false,
        message: message
      };
    }

    bumpReadCache_("schedules");
    found.startRows.forEach(rowNumber => {
      resultSheet.getRange(rowNumber, 2).setValue(VISIT_START_CANCELLED_TYPE);
    });
    cancelledCount = found.startRows.length;

    scheduleSheet.getRange(row.rowNumber, 9, 1, 3).setValues([[
      "予定",
      now,
      "開始取消：" + row.visitDate + "（" + formatComparisonDateTime_(now) + "）"
    ]]);
  } finally {
    visitLock.releaseLock();
  }

  const message =
    "利用者：" + row.userName + " 様の " + row.visitDate + " の開始を取り消しました。訪問するときは、もう一度「開始」を押してください。";

  saveLiffOperationLog_(
    ss,
    "cancelVisitStart",
    lineUserId,
    staffName,
    row.userName,
    "開始",
    row.visitDate,
    "",
    "成功",
    message + "（訪問実績 " + cancelledCount + " 行を開始取消に変更）"
  );

  sendVisitConfirmationPushFromLiff_(
    ss,
    lineUserId,
    staffName,
    row.userName,
    "開始",
    "",
    "利用者：" + row.userName + " 様の " + row.visitDate + " の開始の実績を取り消しました。訪問するときは、もう一度「開始」を押してください。"
  );

  return {
    success: true,
    message: message,
    cancelledCount: cancelledCount
  };
}

// 予定と同じスタッフ・利用者・訪問日の「開始」行（行番号）と、同日の「終了」の有無を訪問実績から探す。
function findVisitStartRowsForSchedule_(resultSheet, staffName, userName, visitDay) {
  const result = { startRows: [], hasEnd: false };
  if (!resultSheet || !visitDay || resultSheet.getLastRow() < 2) return result;

  const targetStaff = normalizeName_(staffName);
  const targetUser = normalizeName_(userName);
  const dayKey = visitDayKey_(visitDay);
  // 予定日より前に押された開始（先の予定を押し間違えた場合）も拾えるよう、画面の表示と同じ
  // 期間の先頭から読む。
  const earliest = new Date(Math.min(visitDay.getTime(), getLiffScheduleDateWindow_().startTime));
  const startRow = findVisitResultReadStartRow_(resultSheet, earliest);
  const lastRow = resultSheet.getLastRow();
  const values = resultSheet
    .getRange(startRow, 1, lastRow - startRow + 1, Math.min(resultSheet.getLastColumn(), 8))
    .getValues();

  values.forEach((row, index) => {
    if (normalizeName_(row[2]) !== targetStaff) return;
    if (normalizeName_(row[3]) !== targetUser) return;
    const date = parseComparisonDate_(row[4], row[0]);
    if (!date || visitDayKey_(date) !== dayKey) return;
    const type = String(row[1] || "").trim();
    if (type === "開始") result.startRows.push(startRow + index);
    if (type === "終了") result.hasEnd = true;
  });

  return result;
}

function updateScheduleFromLiff_(lineUserId, scheduleId, userName, visitDate) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const scheduleSheet = ss.getSheetByName(SCHEDULE_SHEET_NAME);
  const staffName = getStaffName_(ss, lineUserId);
  const now = new Date();

  if (!scheduleSheet) {
    return {
      success: false,
      message: "訪問予定シートがありません。"
    };
  }

  ensureScheduleStatusColumns_(scheduleSheet);
  const target = getEditableScheduleRow_(scheduleSheet, staffName, scheduleId);

  if (!target.success) {
    saveLiffOperationLog_(ss, "updateSchedule", lineUserId, staffName, userName, "", visitDate, "", "失敗", target.message);
    return target;
  }

  const dateList = splitScheduleDateText_(visitDate);
  if (dateList.length !== 1) {
    const message = "変更後の予定日を1つだけ選択してください。";
    saveLiffOperationLog_(ss, "updateSchedule", lineUserId, staffName, userName, "", visitDate, "", "失敗", message);
    return {
      success: false,
      message: message
    };
  }

  const resolvedUserName = resolveUserName_(ss, staffName, userName);
  if (isAmbiguousUserName_(resolvedUserName)) {
    const message = "同じ苗字の利用者が複数います。フルネームで選択してください。";
    saveLiffOperationLog_(ss, "updateSchedule", lineUserId, staffName, userName, "", visitDate, "", "失敗", message);
    return {
      success: false,
      message: message
    };
  }

  if (!isRegisteredStaffUser_(ss, staffName, resolvedUserName)) {
    const message = "利用者が未登録です。管理者へ確認してください。";
    saveUnknownUser_(ss, now, staffName, resolvedUserName, "LIFF予定変更：" + userName + " " + visitDate);
    saveLiffOperationLog_(ss, "updateSchedule", lineUserId, staffName, resolvedUserName, "", visitDate, "", "失敗", message);
    return {
      success: false,
      message: message
    };
  }

  const targetRow = target.row;
  if (targetRow.status === "完了" || targetRow.status === "訪問中") {
    const message = targetRow.status === "完了"
      ? "この予定はすでに完了しているため、変更できません。"
      : "この予定は開始済みのため、変更できません。終了登録を確認してください。";
    saveLiffOperationLog_(ss, "updateSchedule", lineUserId, staffName, targetRow.userName, "", visitDate, "", "失敗", message);
    return {
      success: false,
      message: message
    };
  }

  const newDate = dateList[0];

  if (isDuplicateSchedule_(scheduleSheet, staffName, resolvedUserName, newDate, targetRow.rowNumber)) {
    const message = "同じ予定がすでに登録されています。重複登録を防止しました。";
    saveLiffOperationLog_(ss, "updateSchedule:duplicate", lineUserId, staffName, resolvedUserName, "", newDate, "", "重複", message);
    return {
      success: false,
      duplicate: true,
      message: message
    };
  }

  bumpReadCache_("schedules");
  scheduleSheet.getRange(targetRow.rowNumber, 3, 1, 9).setValues([[
    resolvedUserName,
    newDate,
    "LIFF予定変更：" + targetRow.userName + " " + targetRow.visitDate + " → " + resolvedUserName + " " + newDate,
    lineUserId,
    "",
    "",
    "予定",
    now,
    "LIFF変更：" + targetRow.userName + " " + targetRow.visitDate + " → " + resolvedUserName + " " + newDate
  ]]);
  lowerScheduleReadStartRowHint_(targetRow.rowNumber);

  const message = "予定を変更しました。利用者：" + resolvedUserName + " 様、日付：" + newDate;

  saveLiffOperationLog_(
    ss,
    "updateSchedule",
    lineUserId,
    staffName,
    resolvedUserName,
    "",
    newDate,
    "",
    "成功",
    message
  );

  sendScheduleConfirmationPushFromLiff_(ss, lineUserId, staffName, resolvedUserName, [newDate]);

  return {
    success: true,
    message: message
  };
}

function collectActiveSchedulesForStaff_(sheet, staffName, visitStatusIndex) {
  if (!sheet || sheet.getLastRow() < 2) return [];

  const startRow = getScheduleWindowReadStartRow_(sheet);
  const values = sheet.getRange(startRow, 1, sheet.getLastRow() - startRow + 1, Math.min(sheet.getLastColumn(), 11)).getValues();
  const targetStaff = normalizeName_(staffName);
  const dateWindow = getLiffScheduleDateWindow_();
  const schedules = [];
  const plannedVisitKeys = {};

  values.forEach((row, index) => {
    const rowNumber = index + startRow;
    const rowStaffName = String(row[1] || "").trim();
    const userName = String(row[2] || "").trim();
    const visitDate = row[3];
    const status = String(row[8] || "予定").trim();

    if (normalizeName_(rowStaffName) !== targetStaff) return;
    if (!userName || !visitDate) return;
    if (isCancelledScheduleStatus_(status)) return;

    const date = parseComparisonDate_(visitDate, row[0]);
    if (!isDateInLiffScheduleWindow_(date, dateWindow)) return;

    plannedVisitKeys[buildVisitStatusKey_(date, rowStaffName, userName)] = true;

    const visitStatus = getVisitStatusForSchedule_(visitStatusIndex, date, rowStaffName, userName);
    const resolvedStatus = resolveLiffScheduleStatus_(status, visitStatus);

    schedules.push({
      id: String(rowNumber),
      userName: userName,
      visitDate: formatScheduleDateForLiff_(visitDate, row[0]),
      visitDateValue: formatScheduleDateValueForLiff_(visitDate, row[0]),
      status: resolvedStatus,
      registeredAt: formatComparisonDateTime_(row[0]),
      updatedAt: formatComparisonDateTime_(row[9]) || formatLatestVisitRegisteredAtForLiff_(visitStatus),
      lastVisitText: String(row[10] || "") || formatVisitStatusTextForLiff_(visitStatus)
    });
  });

  appendUnplannedVisitResultsForStaff_(schedules, visitStatusIndex, targetStaff, plannedVisitKeys, dateWindow);
  schedules.sort((a, b) => String(b.visitDateValue).localeCompare(String(a.visitDateValue)));
  return schedules;
}

function collectActiveSchedulesForUser_(sheet, userName, visitStatusIndex) {
  if (!sheet || sheet.getLastRow() < 2) return [];

  const startRow = getScheduleWindowReadStartRow_(sheet);
  const values = sheet.getRange(startRow, 1, sheet.getLastRow() - startRow + 1, Math.min(sheet.getLastColumn(), 11)).getValues();
  const targetUser = normalizeName_(userName);
  const dateWindow = getLiffScheduleDateWindow_();
  const schedules = [];
  const plannedVisitKeys = {};

  values.forEach((row, index) => {
    const rowNumber = index + startRow;
    const staffName = String(row[1] || "").trim();
    const rowUserName = String(row[2] || "").trim();
    const visitDate = row[3];
    const status = String(row[8] || "予定").trim();

    if (normalizeName_(rowUserName) !== targetUser) return;
    if (!rowUserName || !visitDate) return;
    if (isCancelledScheduleStatus_(status)) return;

    const date = parseComparisonDate_(visitDate, row[0]);
    if (!isDateInLiffScheduleWindow_(date, dateWindow)) return;

    plannedVisitKeys[buildVisitStatusKey_(date, staffName, rowUserName)] = true;

    const visitStatus = getVisitStatusForSchedule_(visitStatusIndex, date, staffName, rowUserName);
    const resolvedStatus = resolveLiffScheduleStatus_(status, visitStatus);

    schedules.push({
      id: String(rowNumber),
      staffName: staffName,
      userName: rowUserName,
      visitDate: formatScheduleDateForLiff_(visitDate, row[0]),
      visitDateValue: formatScheduleDateValueForLiff_(visitDate, row[0]),
      status: resolvedStatus,
      updatedAt: formatComparisonDateTime_(row[9]) || formatLatestVisitRegisteredAtForLiff_(visitStatus),
      lastVisitText: formatVisitStatusTextForLiff_(visitStatus)
    });
  });

  appendUnplannedVisitResultsForUser_(schedules, visitStatusIndex, targetUser, plannedVisitKeys, dateWindow);
  schedules.sort((a, b) => String(b.visitDateValue).localeCompare(String(a.visitDateValue)));
  return schedules;
}

function appendUnplannedVisitResultsForStaff_(schedules, visitStatusIndex, targetStaff, plannedVisitKeys, dateWindow) {
  appendUnplannedVisitResults_(schedules, visitStatusIndex, plannedVisitKeys, dateWindow, item => {
    return normalizeName_(item.staffName) === targetStaff;
  });
}

function appendUnplannedVisitResultsForUser_(schedules, visitStatusIndex, targetUser, plannedVisitKeys, dateWindow) {
  appendUnplannedVisitResults_(schedules, visitStatusIndex, plannedVisitKeys, dateWindow, item => {
    return normalizeName_(item.userName) === targetUser;
  });
}

function appendUnplannedVisitResults_(schedules, visitStatusIndex, plannedVisitKeys, dateWindow, predicate) {
  Object.keys(visitStatusIndex || {}).forEach(key => {
    const item = visitStatusIndex[key];
    if (!item || !item.date) return;
    if (plannedVisitKeys[key]) return;
    if (!isDateInLiffScheduleWindow_(item.date, dateWindow)) return;
    if (!predicate(item)) return;
    if (isGreetingUserNameCandidate_(item.userName)) return;

    schedules.push({
      id: "visit-" + key,
      kind: "unplannedVisit",
      staffName: item.staffName,
      userName: item.userName,
      visitDate: formatScheduleDateForLiff_(item.date, item.registeredAt),
      visitDateValue: formatScheduleDateValueForLiff_(item.date, item.registeredAt),
      status: "予定外実績",
      updatedAt: formatLatestVisitRegisteredAtForLiff_(item),
      lastVisitText: formatVisitStatusTextForLiff_(item)
    });
  });
}

function enrichLiffScheduleItemsWithUserResources_(ss, schedules) {
  if (!schedules || schedules.length === 0) return schedules;

  const userResourceMap = getUserResourceMap_(ss, true);
  const couponDisplayMap = getCouponDisplayMap_(ss);
  schedules.forEach(item => {
    const resources = userResourceMap[normalizeName_(item.userName)] || {};
    const coupon = couponDisplayMap[normalizeName_(item.userName)] || null;
    item.chartUrl = resources.chartUrl || "";
    if (coupon) item.coupon = coupon;
  });

  return schedules;
}

// 訪問予定 rows are appended when a visit is booked, not in visit-date order, so a
// simple backward scan (as used for 訪問実績) is unsafe. Instead, once per day we scan
// the whole sheet and remember the first row whose visit date is on or after the
// display window start minus a safety margin; every earlier row is outside the window.
// Rows appended later are always after that row, and updateScheduleFromLiff_ lowers the
// hint if it moves an earlier row's date. Manual date edits in the sheet are picked
// up by the next daily rescan.
const SCHEDULE_READ_START_PROPERTY = "SCHEDULE_READ_START_ROW_HINT";
const SCHEDULE_READ_START_SAFETY_DAYS = 31;

function getScheduleWindowReadStartRow_(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return 2;

  const todayKey = formatScheduleHintDayKey_(new Date());
  let props = null;
  try {
    props = scheduleHintStore_();
    const saved = JSON.parse(props.getProperty(SCHEDULE_READ_START_PROPERTY) || "null");
    if (
      saved &&
      saved.day === todayKey &&
      Number(saved.row) >= 2 &&
      Number(saved.lastRow) <= lastRow &&
      Number(saved.row) <= lastRow + 1
    ) {
      return Math.min(Number(saved.row), lastRow);
    }
  } catch (error) {
    // Unreadable hint: fall through to a full scan.
  }

  const startRow = findScheduleWindowStartRow_(sheet, lastRow);
  if (props) {
    try {
      props.setProperty(SCHEDULE_READ_START_PROPERTY, JSON.stringify({ day: todayKey, row: startRow, lastRow: lastRow }));
    } catch (error) {
      // A failed cache write only means the next read scans again.
    }
  }
  return startRow;
}

// CacheService is much faster than PropertiesService for a value that is only a hint:
// losing it costs one extra full scan.
function scheduleHintStore_() {
  const cache = CacheService.getScriptCache();
  return {
    getProperty: key => cache.get(key),
    setProperty: (key, value) => cache.put(key, value, 21600),
    deleteProperty: key => cache.put(key, "", 1)
  };
}

function findScheduleWindowStartRow_(sheet, lastRow) {
  const values = sheet.getRange(2, 1, lastRow - 1, 4).getValues();
  const cutoffTime = getLiffScheduleDateWindow_().startTime - SCHEDULE_READ_START_SAFETY_DAYS * 24 * 60 * 60 * 1000;

  for (let i = 0; i < values.length; i++) {
    const visitDate = values[i][3];
    if (!visitDate) continue;
    const date = parseComparisonDate_(visitDate, values[i][0]);
    if (!date || date.getTime() >= cutoffTime) {
      // Unparseable dates are kept in range so nothing the old full read could show is lost.
      return i + 2;
    }
  }
  // No row is in range: start after the last row, clamped by the caller to read one row.
  return lastRow;
}

function lowerScheduleReadStartRowHint_(rowNumber) {
  try {
    const props = scheduleHintStore_();
    const saved = JSON.parse(props.getProperty(SCHEDULE_READ_START_PROPERTY) || "null");
    if (saved && Number(saved.row) > rowNumber) {
      saved.row = Math.max(2, rowNumber);
      props.setProperty(SCHEDULE_READ_START_PROPERTY, JSON.stringify(saved));
    }
  } catch (error) {
    // If the hint cannot be lowered, drop it so the next read rescans the sheet.
    try { scheduleHintStore_().deleteProperty(SCHEDULE_READ_START_PROPERTY); } catch (ignored) {}
  }
}

function formatScheduleHintDayKey_(date) {
  return date.getFullYear() + "-" + (date.getMonth() + 1) + "-" + date.getDate();
}

function getLiffScheduleDateWindow_() {
  const today = new Date();
  const start = new Date(
    today.getFullYear(),
    today.getMonth() - LIFF_SCHEDULE_LOOKBACK_MONTHS,
    today.getDate()
  );
  const end = new Date(
    today.getFullYear(),
    today.getMonth() + LIFF_SCHEDULE_FUTURE_MONTHS,
    today.getDate()
  );

  return {
    startTime: new Date(start.getFullYear(), start.getMonth(), start.getDate()).getTime(),
    endTime: new Date(end.getFullYear(), end.getMonth(), end.getDate(), 23, 59, 59, 999).getTime()
  };
}

function isDateInLiffScheduleWindow_(date, dateWindow) {
  if (!date) return false;
  const time = date.getTime();
  if (isNaN(time)) return false;
  return time >= dateWindow.startTime && time <= dateWindow.endTime;
}

function ensureScheduleStatusColumns_(sheet) {
  const labels = [
    { column: 9, name: "状態" },
    { column: 10, name: "更新日時" },
    { column: 11, name: "更新内容" }
  ];

  // I1:K1 in one read; the common case (headers already present) then writes nothing.
  const headerRange = sheet.getRange(1, labels[0].column, 1, labels.length);
  const current = headerRange.getValues()[0];
  let missing = false;
  const next = labels.map((label, index) => {
    if (String(current[index] || "").trim()) return current[index];
    missing = true;
    return label.name;
  });

  if (missing) {
    headerRange.setValues([next]);
  }
}

function hasLoggedVisitStart_(resultSheet, staffName, userName, visitDate, now) {
  if (!resultSheet) return false;
  const day = parseComparisonDate_(visitDate, now);
  if (!day) return false;
  const visitStatus = getVisitStatusForSchedule_(
    buildVisitStatusIndex_(resultSheet, staffName, userName, day),
    day,
    staffName,
    userName
  );
  return !!(visitStatus && visitStatus.hasStart);
}

// LINE text reports carry no schedule ID, so the schedule row is found by staff, user and
// visit day. Only an unambiguous match is updated: for 開始 the single not-yet-started
// schedule, for 終了 the single 訪問中 schedule (or, if none, the single 予定 one). Anything
// else is left for the LIFF screen, which already derives its display status from the
// visit log. Failures here never block the visit record itself.
function updateScheduleStatusFromLineVisit_(scheduleSheet, staffName, userName, visitType, visitDate, visitTime, receivedAt) {
  try {
    if (!scheduleSheet || scheduleSheet.getLastRow() < 2) return null;
    const visitDay = parseComparisonDate_(visitDate, receivedAt);
    if (!visitDay) return null;
    const dayKey = visitDayKey_(visitDay);
    const targetStaff = normalizeName_(staffName);
    const targetUser = normalizeName_(userName);

    const startRow = getScheduleWindowReadStartRow_(scheduleSheet);
    const values = scheduleSheet
      .getRange(startRow, 1, scheduleSheet.getLastRow() - startRow + 1, Math.min(scheduleSheet.getLastColumn(), 11))
      .getValues();
    const planned = [];
    const inProgress = [];

    values.forEach((row, index) => {
      if (normalizeName_(row[1]) !== targetStaff) return;
      if (normalizeName_(row[2]) !== targetUser) return;
      const status = String(row[8] || "予定").trim();
      if (isCancelledScheduleStatus_(status) || status === "完了") return;
      const date = parseComparisonDate_(row[3], row[0]);
      if (!date || visitDayKey_(date) !== dayKey) return;
      if (status === "訪問中") inProgress.push(index + startRow);
      else planned.push(index + startRow);
    });

    const type = visitType === "終了" ? "終了" : "開始";
    let rowNumber = null;
    if (type === "開始" && planned.length === 1 && inProgress.length === 0) rowNumber = planned[0];
    if (type === "終了" && inProgress.length === 1) rowNumber = inProgress[0];
    if (type === "終了" && inProgress.length === 0 && planned.length === 1) rowNumber = planned[0];
    if (!rowNumber) return null;

    updateLinkedScheduleVisitStatus_(scheduleSheet, rowNumber, type, visitDate, visitTime, receivedAt);
    return rowNumber;
  } catch (error) {
    console.error("updateScheduleStatusFromLineVisit_ failed: " + error.message);
    return null;
  }
}

function updateLinkedScheduleVisitStatus_(sheet, rowNumber, visitType, visitDate, visitTime, now) {
  bumpReadCache_("schedules");
  const type = visitType === "終了" ? "終了" : "開始";
  const nextStatus = type === "終了" ? "完了" : "訪問中";
  const note = type + "登録：" + visitDate + " " + visitTime;

  sheet.getRange(rowNumber, 9, 1, 3).setValues([[
    nextStatus,
    now,
    note
  ]]);
}

function getEditableScheduleRow_(sheet, staffName, scheduleId) {
  if (staffName === "未登録") {
    return {
      success: false,
      message: "スタッフが未登録です。管理者へ確認してください。"
    };
  }

  const rowNumber = Number(scheduleId);
  if (!rowNumber || rowNumber < 2 || rowNumber > sheet.getLastRow()) {
    return {
      success: false,
      message: "予定が見つかりませんでした。画面を更新してください。"
    };
  }

  const row = sheet.getRange(rowNumber, 1, 1, Math.min(sheet.getLastColumn(), 11)).getValues()[0];
  const rowStaffName = String(row[1] || "").trim();
  const userName = String(row[2] || "").trim();
  const visitDate = row[3];
  const status = String(row[8] || "予定").trim();

  if (normalizeName_(rowStaffName) !== normalizeName_(staffName)) {
    return {
      success: false,
      message: "この予定を操作する権限がありません。"
    };
  }

  if (!userName || !visitDate || isCancelledScheduleStatus_(status)) {
    return {
      success: false,
      message: "予定が見つかりませんでした。画面を更新してください。"
    };
  }

  return {
    success: true,
    row: {
      rowNumber: rowNumber,
      registeredAt: row[0],
      staffName: rowStaffName,
      userName: userName,
      visitDate: formatScheduleDateForLiff_(visitDate, row[0]),
      visitDateValue: formatScheduleDateValueForLiff_(visitDate, row[0]),
      status: status,
      eventId: String(row[7] || "")
    }
  };
}

function isCancelledScheduleStatus_(status) {
  return /キャンセル|取消|中止/.test(String(status || "").trim());
}

const VISIT_RESULT_SCAN_CHUNK_ROWS = 500;
const VISIT_RESULT_SCAN_SAFETY_DAYS = 30;

// 訪問実績は記録時にappendRowされるため、行の並びはおおむね日付順になる。
// earliestDateが指定された場合、その日付より十分前(安全余裕30日)まで遡って
// 一致する行が見つかった時点で読み取り開始行を打ち切り、シートが育つほど
// 遅くなる全行読取りを避ける。並び順の多少の乱れは安全余裕で吸収する。
// earliestDate省略時は従来通り全行を読む(履歴全体が必要な呼び出し元向け)。
function findVisitResultReadStartRow_(sheet, earliestDate) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2 || !earliestDate) return 2;

  const cutoffTime = earliestDate.getTime() - VISIT_RESULT_SCAN_SAFETY_DAYS * 24 * 60 * 60 * 1000;
  let rowEnd = lastRow;

  while (rowEnd >= 2) {
    const rowStart = Math.max(2, rowEnd - VISIT_RESULT_SCAN_CHUNK_ROWS + 1);
    const count = rowEnd - rowStart + 1;
    const dates = sheet.getRange(rowStart, 1, count, 1).getValues();

    for (let i = count - 1; i >= 0; i--) {
      const date = dates[i][0];
      if (Object.prototype.toString.call(date) === "[object Date]" && !isNaN(date.getTime()) && date.getTime() < cutoffTime) {
        return rowStart + i + 1;
      }
    }

    rowEnd = rowStart - 1;
  }

  return 2;
}

function buildVisitStatusIndex_(sheet, targetStaffName, targetUserName, earliestDate) {
  const index = {};
  if (!sheet || sheet.getLastRow() < 2) return index;

  const targetStaff = targetStaffName ? normalizeName_(targetStaffName) : "";
  const targetUser = targetUserName ? normalizeName_(targetUserName) : "";
  const startRow = findVisitResultReadStartRow_(sheet, earliestDate);
  const lastRow = sheet.getLastRow();
  const values = sheet.getRange(startRow, 1, lastRow - startRow + 1, Math.min(sheet.getLastColumn(), 8)).getValues();

  values.forEach(row => {
    if (targetStaff && normalizeName_(row[2]) !== targetStaff) return;
    if (targetUser && normalizeName_(row[3]) !== targetUser) return;
    const registeredAt = row[0];
    const visitType = String(row[1] || "").trim();
    const staffName = String(row[2] || "").trim();
    const userName = String(row[3] || "").trim();
    const visitDate = parseComparisonDate_(row[4], registeredAt);

    if (!staffName || !userName || !visitDate) return;

    const key = buildVisitStatusKey_(visitDate, staffName, userName);
    if (!index[key]) {
      index[key] = {
        date: visitDate,
        registeredAt: registeredAt,
        staffName: staffName,
        userName: userName,
        hasStart: false,
        hasEnd: false,
        startTimes: [],
        endTimes: [],
        registeredAts: []
      };
    }

    if (visitType === "開始") {
      index[key].hasStart = true;
      addUniqueText_(index[key].startTimes, formatComparisonTime_(row[5]));
    } else if (visitType === "終了") {
      index[key].hasEnd = true;
      addUniqueText_(index[key].endTimes, formatComparisonTime_(row[5]));
    }

    addUniqueText_(index[key].registeredAts, formatComparisonDateTime_(registeredAt));
  });

  return index;
}

function getVisitStatusForSchedule_(visitStatusIndex, visitDate, staffName, userName) {
  if (!visitStatusIndex || !visitDate || !staffName || !userName) return null;
  return visitStatusIndex[buildVisitStatusKey_(visitDate, staffName, userName)] || null;
}

function buildVisitStatusKey_(visitDate, staffName, userName) {
  return [
    Utilities.formatDate(visitDate, "Asia/Tokyo", "yyyy-MM-dd"),
    normalizeName_(staffName),
    normalizeName_(userName)
  ].join("|");
}

function resolveLiffScheduleStatus_(scheduleStatus, visitStatus) {
  const status = String(scheduleStatus || "予定").trim();
  if (isCancelledScheduleStatus_(status) || status === "完了") return status;
  if (!visitStatus) return status || "予定";
  if (visitStatus.hasStart && visitStatus.hasEnd) return "完了";
  if (status === "訪問中") return status;
  if (visitStatus.hasStart) return "開始のみ";
  if (visitStatus.hasEnd) return "終了のみ";
  return status || "予定";
}

function formatVisitStatusTextForLiff_(visitStatus) {
  if (!visitStatus) return "";

  const parts = [];
  if (visitStatus.startTimes && visitStatus.startTimes.length) {
    parts.push("開始 " + visitStatus.startTimes.join("、"));
  }
  if (visitStatus.endTimes && visitStatus.endTimes.length) {
    parts.push("終了 " + visitStatus.endTimes.join("、"));
  }

  return parts.length ? "実績：" + parts.join(" / ") : "";
}

function formatLatestVisitRegisteredAtForLiff_(visitStatus) {
  if (!visitStatus || !visitStatus.registeredAts || !visitStatus.registeredAts.length) return "";
  return visitStatus.registeredAts[visitStatus.registeredAts.length - 1];
}

function formatScheduleDateForLiff_(value, fallbackDate) {
  const date = parseComparisonDate_(value, fallbackDate);
  if (!date) return String(value || "");
  return Utilities.formatDate(date, "Asia/Tokyo", "M/d");
}

function formatScheduleDateValueForLiff_(value, fallbackDate) {
  const date = parseComparisonDate_(value, fallbackDate);
  if (!date) return "";
  return Utilities.formatDate(date, "Asia/Tokyo", "yyyy-MM-dd");
}

function isRecentDuplicateVisit_(sheet, staffName, userName, visitType, visitDate, visitTime, now) {
  if (!sheet || sheet.getLastRow() < 2) return false;

  const lastRow = sheet.getLastRow();
  const startRow = Math.max(2, lastRow - 99);
  const values = sheet
    .getRange(startRow, 1, lastRow - startRow + 1, Math.min(sheet.getLastColumn(), 8))
    .getValues();
  const targetStaff = normalizeName_(staffName);
  const targetUser = normalizeName_(userName);
  const targetType = String(visitType || "").trim();
  const targetDate = normalizeVisitDateKey_(visitDate);
  const targetTime = normalizeVisitTimeKey_(visitTime);
  const nowTime = now instanceof Date ? now.getTime() : new Date(now).getTime();

  for (let i = values.length - 1; i >= 0; i--) {
    const row = values[i];
    const recordedAt = row[0] instanceof Date ? row[0].getTime() : new Date(row[0]).getTime();

    if (isNaN(recordedAt) || nowTime - recordedAt > LIFF_DUPLICATE_VISIT_WINDOW_MS) continue;
    if (String(row[1] || "").trim() !== targetType) continue;
    if (normalizeName_(row[2]) !== targetStaff) continue;
    if (normalizeName_(row[3]) !== targetUser) continue;
    if (normalizeVisitDateKey_(row[4]) !== targetDate) continue;
    if (normalizeVisitTimeKey_(row[5]) !== targetTime) continue;

    return true;
  }

  return isSameVisitAlreadyRecorded_(sheet, targetStaff, targetUser, targetType, visitDate, targetTime, now);
}

// The check above only catches a resend within 10 minutes at the same minute. A visit
// reported once through LINE and again through LIFF (or hours later) usually differs by a
// few minutes, so also treat a record of the same type, staff, user and date within
// LIFF_DUPLICATE_VISIT_TIME_TOLERANCE_MINUTES as the same visit, however long ago it was
// recorded. Two genuine starts (or ends) for the same pair that close together cannot
// both be real visits. Records without a usable time only use the exact check above.
const LIFF_DUPLICATE_VISIT_TIME_TOLERANCE_MINUTES = 60;

// LINE records store the date as "M/d" and LIFF records as "yyyy-MM-dd", so dates are
// compared as calendar days, resolving a missing year from each row's recorded time.
function isSameVisitAlreadyRecorded_(sheet, targetStaff, targetUser, targetType, visitDate, targetTime, now) {
  // Without a usable time on either side (hand-typed rows), a same-day record of the
  // same type for the same pair is treated as the same visit: two real ones that day
  // cannot be told apart, and double-counting them would also double the pay.
  const targetMinutes = visitTimeKeyToMinutes_(targetTime);

  const visitDay = parseComparisonDate_(visitDate, now instanceof Date ? now : new Date(now));
  if (!visitDay) return false;
  const targetDayKey = visitDayKey_(visitDay);

  const lastRow = sheet.getLastRow();
  const startRow = findVisitResultReadStartRow_(sheet, visitDay);
  if (startRow > lastRow) return false;
  const values = sheet
    .getRange(startRow, 1, lastRow - startRow + 1, Math.min(sheet.getLastColumn(), 8))
    .getValues();

  for (let i = values.length - 1; i >= 0; i--) {
    const row = values[i];
    if (String(row[1] || "").trim() !== targetType) continue;
    if (normalizeName_(row[2]) !== targetStaff) continue;
    if (normalizeName_(row[3]) !== targetUser) continue;
    const rowDay = parseComparisonDate_(row[4], row[0] instanceof Date ? row[0] : undefined);
    if (!rowDay || visitDayKey_(rowDay) !== targetDayKey) continue;
    const minutes = visitTimeKeyToMinutes_(normalizeVisitTimeKey_(row[5]));
    if (minutes === null || targetMinutes === null) return true;
    if (Math.abs(minutes - targetMinutes) <= LIFF_DUPLICATE_VISIT_TIME_TOLERANCE_MINUTES) return true;
  }

  return false;
}

function visitDayKey_(date) {
  return date.getFullYear() + "-" + (date.getMonth() + 1) + "-" + date.getDate();
}

function visitTimeKeyToMinutes_(timeKey) {
  const match = String(timeKey || "").match(/^(\d{2}):(\d{2})$/);
  if (!match) return null;
  return Number(match[1]) * 60 + Number(match[2]);
}

function normalizeVisitDateKey_(value) {
  if (value instanceof Date) {
    return Utilities.formatDate(value, "Asia/Tokyo", "yyyy-MM-dd");
  }

  const text = String(value || "").trim();
  if (!text) return "";

  const date = new Date(text);
  if (!isNaN(date.getTime()) && /^\d{4}[-\/]\d{1,2}[-\/]\d{1,2}$/.test(text)) {
    return Utilities.formatDate(date, "Asia/Tokyo", "yyyy-MM-dd");
  }

  return text.replace(/\//g, "-");
}

function normalizeVisitTimeKey_(value) {
  if (value instanceof Date) {
    return Utilities.formatDate(value, "Asia/Tokyo", "HH:mm");
  }

  const text = String(value || "").trim();
  const match = text.match(/^(\d{1,2}):(\d{2})/);

  if (match) {
    return String(match[1]).padStart(2, "0") + ":" + match[2];
  }

  return text;
}

function saveLiffOperationLog_(ss, action, lineUserId, staffName, userName, visitType, visitDate, visitTime, result, message, displayName) {
  if (!ss) return;

  let sheet = ss.getSheetByName("LIFF操作ログ");

  if (!sheet) {
    sheet = ss.insertSheet("LIFF操作ログ");
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "日時",
      "操作",
      "LINEユーザーID",
      "スタッフ名",
      "利用者名",
      "種別",
      "実施日",
      "時刻",
      "結果",
      "メッセージ",
      "LINE表示名"
    ]);
  } else if (sheet.getLastColumn() < 11 || !sheet.getRange(1, 11).getValue()) {
    sheet.getRange(1, 11).setValue("LINE表示名");
  }

  sheet.appendRow([
    new Date(),
    action || "",
    lineUserId || "",
    staffName || "",
    userName || "",
    visitType || "",
    visitDate || "",
    visitTime || "",
    result || "",
    message || "",
    displayName || ""
  ]);
}

// 訪問日が今日より後（明日以降）なら true。日付がなければ今日扱いで false。
function isFutureVisitDate_(value, now) {
  const base = now || new Date();
  const date = parseComparisonDate_(value, base);
  if (!date) return false;
  const today = new Date(base.getFullYear(), base.getMonth(), base.getDate());
  return date.getTime() > today.getTime();
}

function normalizeLiffDateText_(value, fallbackDate) {
  const text = String(value || "").trim();
  const match = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);

  if (match) {
    return Number(match[2]) + "/" + Number(match[3]);
  }

  const date = fallbackDate || new Date();
  return Utilities.formatDate(date, "Asia/Tokyo", "M/d");
}

function normalizeLiffTimeText_(value, fallbackDate) {
  const text = String(value || "").trim();

  if (/^\d{1,2}:\d{2}$/.test(text)) return text;

  const date = fallbackDate || new Date();
  return Utilities.formatDate(date, "Asia/Tokyo", "H:mm");
}

function getHeaderColumnMap_(sheet) {
  const lastColumn = sheet.getLastColumn();
  const headers = sheet.getRange(1, 1, 1, lastColumn).getValues()[0];
  return buildHeaderColumnMap_(headers);
}

function buildHeaderColumnMap_(headers) {
  const map = {};

  headers.forEach((header, index) => {
    const key = String(header || "").trim();
    if (key) map[key] = index;

    const normalizedKey = normalizeHeaderName_(key);
    if (normalizedKey) map[normalizedKey] = index;
  });

  return map;
}

function getColumnIndex_(headerMap, names, fallbackIndex) {
  for (let i = 0; i < names.length; i++) {
    const name = names[i];
    if (headerMap[name] !== undefined) return headerMap[name];

    const normalizedName = normalizeHeaderName_(name);
    if (headerMap[normalizedName] !== undefined) return headerMap[normalizedName];
  }

  return fallbackIndex;
}

function normalizeHeaderName_(name) {
  return String(name || "")
    .replace(/[\s　]/g, "")
    .replace(/[：:;；、,。\.]/g, "")
    .trim();
}

function getStaffMasterColumnMap_(sheet, headerRow) {
  const headerMap = headerRow ? buildHeaderColumnMap_(headerRow) : getHeaderColumnMap_(sheet);

  return {
    name: getColumnIndex_(headerMap, ["スタッフ名", "氏名"], STAFF_COL_NAME),
    lineDisplayName: getColumnIndex_(headerMap, ["LINE表示名"], STAFF_COL_LINE_DISPLAY_NAME),
    lineUserId: getColumnIndex_(headerMap, ["LINEユーザーID", "Messaging API LINEユーザーID"], STAFF_COL_LINE_USER_ID),
    liffLineUserId: getColumnIndex_(headerMap, ["LIFF用LINEユーザーID", "LIFF LINEユーザーID"], STAFF_COL_LIFF_LINE_USER_ID),
    bankCode: getColumnIndex_(headerMap, ["銀行コード"], STAFF_COL_BANK_CODE),
    branchCode: getColumnIndex_(headerMap, ["支店番号"], STAFF_COL_BRANCH_CODE),
    accountType: getColumnIndex_(headerMap, ["預金種目"], STAFF_COL_ACCOUNT_TYPE),
    accountNumber: getColumnIndex_(headerMap, ["口座番号"], STAFF_COL_ACCOUNT_NUMBER),
    receiverName: getColumnIndex_(headerMap, ["受取人名"], STAFF_COL_RECEIVER_NAME),
    bankName: getColumnIndex_(headerMap, ["銀行名"], -1),
    branchName: getColumnIndex_(headerMap, ["支店名"], -1),
    payrollFolderId: getColumnIndex_(headerMap, [STAFF_FOLDER_ID_HEADER, LEGACY_PAYROLL_FOLDER_ID_HEADER], STAFF_COL_PAYROLL_FOLDER_ID),
    address: getColumnIndex_(headerMap, ["住所"], STAFF_COL_ADDRESS),
    bankRegistrationStatus: getColumnIndex_(headerMap, [STAFF_BANK_REGISTRATION_STATUS_HEADER], -1),
    lineLinkConfirm: getColumnIndex_(headerMap, [STAFF_LINE_LINK_CONFIRM_HEADER], -1)
  };
}

function isStaffLineLinkPending_(row, cols) {
  return !!cols && cols.lineLinkConfirm >= 0 &&
    String(row[cols.lineLinkConfirm] || "").trim() === STAFF_LINE_LINK_PENDING;
}

// When an automatic update fills a LINE ID column, also mark the row 未確認.
function addStaffLineLinkPendingUpdate_(sheet, cols, updates, rowNumber) {
  const idColumns = [cols.lineUserId + 1, cols.liffLineUserId + 1];
  const fillsId = updates.some(update => update.rowNumber === rowNumber && idColumns.indexOf(update.column) !== -1);
  if (!fillsId) return false;

  const confirmCol = cols.lineLinkConfirm >= 0 ? cols.lineLinkConfirm : ensureHeaderColumn_(sheet, STAFF_LINE_LINK_CONFIRM_HEADER);
  cols.lineLinkConfirm = confirmCol;
  updates.push({ rowNumber: rowNumber, column: confirmCol + 1, value: STAFF_LINE_LINK_PENDING });
  return true;
}

function getStaffNameCached_(ss, userId) {
  const targetUserId = String(userId || "").trim();
  if (!targetUserId) return "未登録";

  const cacheKey = "staffName:" + targetUserId;
  let cache = null;
  try {
    cache = CacheService.getScriptCache();
    const cached = cache.get(cacheKey);
    if (cached) return cached;
  } catch (error) {
    cache = null;
  }

  const staffName = getStaffName_(ss, targetUserId);
  if (cache) {
    try {
      cache.put(
        cacheKey,
        staffName,
        staffName === "未登録" ? LIFF_UNREGISTERED_CACHE_SECONDS : LIFF_INIT_CACHE_SECONDS
      );
    } catch (error) {
      // Without the cache every call just reads the master again.
    }
  }
  return staffName;
}

/**
 * スタッフ名取得（Messaging APIまたはLIFFのLINEユーザーIDからマスタを走査）
 */
function getStaffName_(ss, userId) {
  const sheet = ss.getSheetByName(STAFF_SHEET_NAME);
  if (!sheet) return "未登録";

  const cols = getStaffMasterColumnMap_(sheet);
  const values = sheet.getDataRange().getValues().filter((row, index) => index === 0 || !isStaffLineLinkPending_(row, cols));
  const targetUserId = String(userId || "").trim();

  if (!targetUserId) return "未登録";

  const directStaffName = findStaffNameByAnyCellValue_(values, cols.name, targetUserId);
  if (directStaffName) return directStaffName;

  const lineUserIdCols = getUniqueIndexes_([
    cols.lineUserId,
    cols.liffLineUserId,
    STAFF_COL_LINE_USER_ID,
    STAFF_COL_LIFF_LINE_USER_ID
  ]);

  for (let i = 1; i < values.length; i++) {
    const staffName = values[i][cols.name];

    if (!staffName) continue;

    const matched = lineUserIdCols.some(col => {
      return String(values[i][col] || "").trim() === targetUserId;
    });

    if (matched) {
      return staffName;
    }
  }

  return "未登録";
}

function getStaffNameFromLineEvent_(ss, event) {
  const userId = event && event.source ? event.source.userId || "" : "";
  const staffName = getStaffName_(ss, userId);

  if (staffName !== "未登録") return staffName;

  const displayName = getLineDisplayNameFromEvent_(event);
  if (!displayName) return "未登録";

  return getStaffNameByDisplayName_(ss, displayName);
}

function getStaffNameByDisplayName_(ss, displayName) {
  const sheet = ss.getSheetByName(STAFF_SHEET_NAME);
  if (!sheet) return "未登録";

  const values = sheet.getDataRange().getValues();
  const cols = getStaffMasterColumnMap_(sheet);
  const target = normalizeName_(displayName);
  const matches = [];

  for (let i = 1; i < values.length; i++) {
    const staffName = values[i][cols.name];
    const lineDisplayName = values[i][cols.lineDisplayName];

    if (!staffName) continue;

    if (
      normalizeName_(staffName) === target ||
      normalizeName_(lineDisplayName) === target
    ) {
      matches.push(staffName);
    }
  }

  const uniqueMatches = [...new Set(matches.filter(name => name))];

  if (uniqueMatches.length === 1) return uniqueMatches[0];

  return "未登録";
}

function getLineDisplayNameFromEvent_(event) {
  if (event && event._lineDisplayNameFetched) {
    return event._lineDisplayName || "";
  }

  const token = PropertiesService
    .getScriptProperties()
    .getProperty("LINE_CHANNEL_ACCESS_TOKEN");

  if (!token || !event || !event.source || !event.source.userId) {
    if (event) {
      event._lineDisplayNameFetched = true;
      event._lineDisplayName = "";
    }
    return "";
  }

  try {
    const source = event.source;
    let url = "";

    if (source.type === "group" && source.groupId) {
      url =
        "https://api.line.me/v2/bot/group/" +
        encodeURIComponent(source.groupId) +
        "/member/" +
        encodeURIComponent(source.userId);
    } else if (source.type === "room" && source.roomId) {
      url =
        "https://api.line.me/v2/bot/room/" +
        encodeURIComponent(source.roomId) +
        "/member/" +
        encodeURIComponent(source.userId);
    } else {
      url =
        "https://api.line.me/v2/bot/profile/" +
        encodeURIComponent(source.userId);
    }

    const response = UrlFetchApp.fetch(url, {
      method: "get",
      headers: {
        Authorization: "Bearer " + token
      },
      muteHttpExceptions: true
    });

    if (response.getResponseCode() < 200 || response.getResponseCode() >= 300) {
      event._lineDisplayNameFetched = true;
      event._lineDisplayName = "";
      return "";
    }

    const profile = JSON.parse(response.getContentText());
    event._lineDisplayNameFetched = true;
    event._lineDisplayName = profile.displayName || "";
    return event._lineDisplayName;

  } catch (error) {
    Logger.log(error);
    if (event) {
      event._lineDisplayNameFetched = true;
      event._lineDisplayName = "";
    }
    return "";
  }
}

function logStaffLookupFailure_(ss, userId, text) {
  const sheet = ss.getSheetByName(STAFF_SHEET_NAME);
  const targetUserId = String(userId || "").trim();
  let detail = "スタッフ照合失敗";

  if (!sheet) {
    detail += "：スタッフマスタシートがありません";
  } else {
    const values = sheet.getDataRange().getValues();
    const header = values.length > 0 ? values[0].join(" / ") : "";
    const matchedRowNumber = findRowNumberByAnyCellValue_(values, targetUserId);

    detail += "：LINEユーザーID=" + targetUserId;
    detail += " / スタッフマスタ内一致行=" + (matchedRowNumber || "なし");
    detail += " / ヘッダー=" + header;
  }

  saveLineMessageLog_(
    ss,
    new Date(),
    "診断",
    "システム",
    targetUserId,
    detail + " / 入力=" + String(text || "")
  );
}

function findStaffNameByAnyCellValue_(values, staffNameCol, targetValue) {
  const matchedRow = findRowByAnyCellValue_(values, targetValue);
  if (!matchedRow) return "";

  return matchedRow[staffNameCol] || "";
}

function findRowByAnyCellValue_(values, targetValue) {
  const target = String(targetValue || "").trim();
  if (!target) return null;

  for (let i = 1; i < values.length; i++) {
    const row = values[i];

    for (let j = 0; j < row.length; j++) {
      if (String(row[j] || "").trim() === target) {
        return row;
      }
    }
  }

  return null;
}

function findRowNumberByAnyCellValue_(values, targetValue) {
  const target = String(targetValue || "").trim();
  if (!target) return "";

  for (let i = 1; i < values.length; i++) {
    const row = values[i];

    for (let j = 0; j < row.length; j++) {
      if (String(row[j] || "").trim() === target) {
        return i + 1;
      }
    }
  }

  return "";
}

function getUniqueIndexes_(indexes) {
  const map = {};
  const result = [];

  indexes.forEach(index => {
    const number = Number(index);

    if (isNaN(number) || number < 0 || map[number]) return;

    map[number] = true;
    result.push(number);
  });

  return result;
}

/**
 * 訪問実績（LINEテキスト）の解析
 */
function parseVisitResult_(ss, text, receivedAt, staffName, userId) {
  const input = String(text || "").trim();
  if (/[\r\n]/.test(input)) return [];
  // 語尾は「します・しました・です・でした」と句点だけ許す。相談文は氏名の完全一致で弾く。
  const match = input.match(/^(.+?)[ \t\u3000]+(開始|終了)(?:します|しました|です|でした)?[。．]?$/);
  if (!match) return [];
  // Accept only the optional terminal 様; never strip punctuation or infer surnames.
  const exactName = value => String(value || "").replace(/[ \t\u3000]/g, "");
  const target = exactName(match[1]).replace(/様$/, "");
  const sheet = ss.getSheetByName(STAFF_USER_MASTER_SHEET_NAME);
  if (!sheet) return [];
  const candidates = sheet.getDataRange().getValues().slice(1).filter(row =>
    exactName(row[0]) === exactName(staffName) && exactName(row[1]) === target);
  if (candidates.length !== 1) return [];
  const userName = String(candidates[0][1]).trim();
  if (!isTestUserName_(userName)) {
    const master = ss.getSheetByName(USER_MASTER_SHEET_NAME);
    if (!master) return [];
    const names = master.getDataRange().getValues().slice(1).filter(row => exactName(row[0]) === target);
    if (names.length !== 1) return [];
  }
  const type = match[2];
  const targetDate = Utilities.formatDate(receivedAt, "Asia/Tokyo", "M/d");
  const targetTime = Utilities.formatDate(receivedAt, "Asia/Tokyo", "H:mm");
  return [[
    receivedAt,
    type,
    staffName,
    userName,
    targetDate,
    targetTime,
    text,
    userId
  ]];
}

function isScheduleLikeMessage_(text) {
  const normalized = String(text || "").replace(/\r/g, "");
  const hasDate = extractDates_(normalized).length > 0;

  if (!hasDate) return false;

  return /予定|訪問予定|送らせて|送ります|お願い致します|お願いいたします|お願いします/.test(normalized);
}

/**
 * メッセージからユーザー名を抽出（ノイズ除去）
 */
function extractUserNameFromText_(text) {
  let name = text;

  name = name
    .replace(/^お疲れ(?:様|さま)(?:です|でした)?/g, "")
    .replace(/^おつかれ(?:様|さま)(?:です|でした)?/g, "")
    .replace(/^お世話になります/g, "")
    .replace(/^お世話になっております/g, "")
    .replace(/只今より/g, "")
    .replace(/リハビリ/g, "")
    .replace(/リハ/g, "")
    .replace(/介入を始めます/g, "")
    .replace(/介入開始します/g, "")
    .replace(/介入します/g, "")
    .replace(/開始しました/g, "")
    .replace(/開始します/g, "")
    .replace(/始めます/g, "")
    .replace(/入ります/g, "")
    .replace(/入りました/g, "")
    .replace(/訪問します/g, "")
    .replace(/訪問しました/g, "")
    .replace(/終了しました/g, "")
    .replace(/終了します/g, "")
    .replace(/終わりました/g, "")
    .replace(/完了しました/g, "")
    .replace(/次回.*$/g, "")
    .replace(/[!！。]/g, "")
    .trim();

  const match = name.match(/(.+?様)/);

  if (match) {
    const matchedName = cleanupUserName_(match[1]);
    return isGreetingUserNameCandidate_(matchedName) ? "" : matchedName;
  }

  const cleanedName = cleanupUserName_(name);
  return isGreetingUserNameCandidate_(cleanedName) ? "" : cleanedName;
}

function isGreetingUserNameCandidate_(name) {
  return /^(お疲れ|おつかれ|お世話になります|お世話になっております)$/.test(String(name || "").trim());
}

/**
 * 直前に「開始」した利用者を逆引き
 */
function findLastStartedUser_(ss, userId) {
  const sheet = ss.getSheetByName(VISIT_RESULT_SHEET_NAME);
  if (!sheet) return "";

  const values = sheet.getDataRange().getValues();

  for (let i = values.length - 1; i >= 1; i--) {
    const type = values[i][1];
    const userName = values[i][3];
    const rowUserId = values[i][7];

    if (
      rowUserId === userId &&
      type === "開始" &&
      userName &&
      userName !== "不明"
    ) {
      return userName;
    }
  }

  return "";
}

/**
 * 訪問予定の解析（複数行・複数日付対応）
 */
function parseSchedule_(ss, text, receivedAt, staffName, userId) {
  const rows = [];

  const lines = text
    .replace(/\r/g, "")
    .split("\n")
    .map(line => line.trim())
    .filter(line => line !== "");

  let currentUserName = "";

  lines.forEach(line => {
    const dates = extractDates_(line);

    if (dates.length === 0) {
      if (isUserNameLine_(line)) {
        const candidateName = extractScheduleUserNameFromLine_(line);
        if (candidateName) {
          currentUserName = resolveUserName_(ss, staffName, candidateName);
        }
      }
      return;
    }

    const lineUserName = extractScheduleUserNameFromLine_(line);
    if (lineUserName) {
      currentUserName = resolveUserName_(ss, staffName, lineUserName);
    }

    if (!currentUserName) return;

    dates.forEach(date => {
      rows.push([
        receivedAt,
        staffName,
        currentUserName,
        date,
        text,
        userId
      ]);
    });
  });

  return rows;
}

function extractScheduleUserNameFromLine_(line) {
  const text = String(line || "").trim();

  if (!text) return "";
  if (/お疲れ|ありがとう|連絡|予定|よろしく|お願い|訪問/.test(text)) return "";

  const match = text.match(/^(.+?(?:様|さん|氏))/);
  if (match) return cleanupUserName_(match[1]);

  const withoutDates = text
    .replace(/(\d{1,2})\s*[\/月]\s*(\d{1,2})\s*日?/g, "")
    .replace(/[、,，]/g, "")
    .trim();

  if (!withoutDates || withoutDates.length > 10) return "";

  return cleanupUserName_(withoutDates);
}

/**
 * 予定の重複チェック
 */
function isDuplicateSchedule_(sheet, staffName, userName, dateText, excludeRowNumber) {
  if (!sheet) return false;

  const values = sheet.getDataRange().getValues();
  const targetDateKey = normalizeScheduleDateKey_(dateText);

  for (let i = 1; i < values.length; i++) {
    const rowNumber = i + 1;
    const rowStaff = values[i][1];
    const rowUser = values[i][2];
    const rowDate = values[i][3];
    const rowStatus = values[i][8];

    if (excludeRowNumber && rowNumber === Number(excludeRowNumber)) continue;
    if (isCancelledScheduleStatus_(rowStatus)) continue;

    if (
      normalizeName_(rowStaff) === normalizeName_(staffName) &&
      normalizeName_(rowUser) === normalizeName_(userName) &&
      normalizeScheduleDateKey_(rowDate) === targetDateKey
    ) {
      return true;
    }
  }

  return false;
}

function normalizeScheduleDateKey_(value) {
  if (!value) return "";

  if (Object.prototype.toString.call(value) === "[object Date]") {
    return Utilities.formatDate(value, "Asia/Tokyo", "M/d");
  }

  const text = String(value).trim();
  const match = text.match(/(\d{1,2})\s*[\/月]\s*(\d{1,2})\s*日?/);

  if (match) {
    return Number(match[1]) + "/" + Number(match[2]);
  }

  const date = new Date(text);
  if (!isNaN(date.getTime())) {
    return Utilities.formatDate(date, "Asia/Tokyo", "M/d");
  }

  return text;
}

/**
 * 表記揺れ・苗字省略の解決（マスタ照合）
 */
function resolveUserName_(ss, staffName, inputName) {
  if (isTestUserName_(inputName)) return TEST_USER_NAME;

  const sheet = ss.getSheetByName(STAFF_USER_MASTER_SHEET_NAME);
  if (!sheet) return cleanupUserName_(inputName);

  const values = sheet.getDataRange().getValues();
  const target = normalizeName_(inputName);
  const exactMatches = [];
  const partialMatches = [];

  for (let i = 1; i < values.length; i++) {
    const masterStaff = values[i][0];
    const formalName = values[i][1];
    const lineName = values[i][2];

    if (normalizeName_(masterStaff) !== normalizeName_(staffName)) continue;
    if (!formalName) continue;

    const formalNormalized = normalizeName_(formalName);
    const lineNormalized = normalizeName_(lineName);

    if (formalNormalized === target || lineNormalized === target) {
      exactMatches.push(formalName);
      continue;
    }

    // 苗字だけの入力にも前方一致で対応（例:「白井」→「白井裕二」）
    if (
      target &&
      (
        formalNormalized.indexOf(target) === 0 ||
        lineNormalized.indexOf(target) === 0
      )
    ) {
      partialMatches.push(formalName);
    }
  }

  const uniqueExactMatches = [...new Set(exactMatches.filter(name => name))];
  if (uniqueExactMatches.length === 1) return uniqueExactMatches[0];
  if (uniqueExactMatches.length >= 2) return "要フルネーム:" + cleanupUserName_(inputName);

  const uniquePartialMatches = [...new Set(partialMatches.filter(name => name))];
  if (uniquePartialMatches.length === 1) return uniquePartialMatches[0];
  if (uniquePartialMatches.length >= 2) return "要フルネーム:" + cleanupUserName_(inputName);

  return cleanupUserName_(inputName);
}

function isAmbiguousUserName_(userName) {
  return String(userName || "").indexOf("要フルネーム:") === 0;
}

function getAmbiguousInputName_(userName) {
  return String(userName || "").replace("要フルネーム:", "");
}

function normalizeName_(name) {
  return String(name || "")
    .replace(/\s/g, "")
    .replace(/様|さん|氏/g, "")
    .replace(/[：:;；、,。\.]/g, "")
    .trim();
}

function isUserNameLine_(line) {
  if (extractDates_(line).length > 0) return false;
  if (line.length > 25) return false;

  return /様$|さん$/.test(line) || line.length <= 10;
}

function cleanupUserName_(name) {
  return String(name || "")
    .replace(/\s/g, "")
    .replace(/様|さん|氏/g, "")
    .replace(/[：:;；、,。\.]/g, "")
    .trim();
}

function extractDates_(text) {
  const dates = [];
  const regex = /(\d{1,2})\s*[\/月]\s*(\d{1,2})\s*日?/g;

  let match;

  while ((match = regex.exec(text)) !== null) {
    dates.push(match[1] + "/" + match[2]);
  }

  return dates;
}

function splitScheduleDateText_(text) {
  const normalized = String(text || "")
    .replace(/[，、\n\r]/g, ",")
    .replace(/\s+/g, ",");

  const parts = normalized
    .split(",")
    .map(value => value.trim())
    .filter(Boolean);

  const dates = [];

  parts.forEach(part => {
    const normalizedDate = normalizeScheduleDateText_(part);
    if (normalizedDate) dates.push(normalizedDate);
  });

  if (dates.length > 0) return [...new Set(dates)];

  return [...new Set(extractDates_(text))];
}

function normalizeScheduleDateText_(value) {
  const text = String(value || "").trim();
  let match = text.match(/^(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})$/);

  if (match) {
    return Number(match[2]) + "/" + Number(match[3]);
  }

  match = text.match(/^(\d{1,2})\s*[\/月]\s*(\d{1,2})\s*日?$/);

  if (match) {
    return Number(match[1]) + "/" + Number(match[2]);
  }

  return "";
}

/**
 * 給与振込日算出（対象月の翌月15日、土日祝の場合は前営業日）
 */
// 祝日カレンダーの参照は遅いため、同じ実行の中では月ごとに1回だけ計算する。
const payrollTransferDateCache_ = {};

function getPayrollTransferDate_(ym) {
  if (!payrollTransferDateCache_[ym]) payrollTransferDateCache_[ym] = calculatePayrollTransferDate_(ym);
  return payrollTransferDateCache_[ym];
}

function calculatePayrollTransferDate_(ym) {
  const parts = ym.split("-");
  const year = Number(parts[0]);
  const month = Number(parts[1]);

  let payDate = new Date(year, month, 15);

  while (isHolidayOrWeekend_(payDate)) {
    payDate.setDate(payDate.getDate() - 1);
  }

  return Utilities.formatDate(payDate, "Asia/Tokyo", "yyyy/MM/dd");
}

function isHolidayOrWeekend_(date) {
  const day = date.getDay();

  if (day === 0 || day === 6) return true;

  const holidayCalendar = CalendarApp.getCalendarById(
    "ja.japanese#holiday@group.v.calendar.google.com"
  );

  if (!holidayCalendar) return false;

  const events = holidayCalendar.getEventsForDay(date);
  return events.length > 0;
}

/**
 * 手当マスタ（給与手当入力）のマッピング情報作成
 */
function getPayrollAllowanceMap_(ss) {
  const sheet = ss.getSheetByName("給与手当入力");
  const map = {};

  if (!sheet) return map;

  const values = sheet.getDataRange().getValues();

  for (let i = 1; i < values.length; i++) {
    const ym = String(values[i][0] || "").trim();
    const staffName = String(values[i][1] || "").trim();

    if (!ym || !staffName) continue;

    const key = ym + "_" + normalizeName_(staffName);

    map[key] = {
      incentive: Number(values[i][2]) || 0,
      referral: Number(values[i][3]) || 0,
      management: Number(values[i][4]) || 0,
      memo: values[i][5] || ""
    };
  }

  return map;
}

function getStaffFormalNameMap_(ss) {
  const sheet = ss.getSheetByName(STAFF_SHEET_NAME);
  const map = {};

  if (!sheet) return map;

  const values = sheet.getDataRange().getValues();
  const cols = getStaffMasterColumnMap_(sheet);

  for (let i = 1; i < values.length; i++) {
    const staffName = values[i][cols.name];
    if (!staffName) continue;

    map[normalizeName_(staffName)] = staffName;
  }

  return map;
}

/**
 * 給与集計処理（メインロジック）
 */
function createPayrollSummary(ssArg) {
  const ss = spreadsheetArg_(ssArg);

  const visitSheet = ss.getSheetByName("訪問実績");
  const payrollSheet = ss.getSheetByName("給与集計");

  const masterMap = getStaffUserMasterMap_(ss);
  const unitPayHistory = getPayrollUnitPayHistory_(ss);
  const annualRaisePolicies = getAnnualRaisePolicies_(ss);
  const allowanceMap = getPayrollAllowanceMap_(ss);
  const staffFormalNameMap = getStaffFormalNameMap_(ss);
  const values = visitSheet.getDataRange().getValues();

  const TAX_RATE = 0.03063; // 源泉徴収税率
  const summary = {};
  const countedVisitMap = {};

  for (let i = 1; i < values.length; i++) {
    const row = values[i];

    const receivedAt = row[0];
    const type = row[1];
    const staffName = row[2];
    const userName = row[3];

    if (type !== "終了") continue;
    if (!staffName || !userName) continue;
    if (isTestUserName_(userName)) continue;

    const staffKey = normalizeName_(staffName);
    const formalStaffName = staffFormalNameMap[staffKey] || staffName;
    const receivedAtDate = new Date(receivedAt);
    if (isNaN(receivedAtDate.getTime())) continue;

    // 給与の月は訪問した日で決める（月末の訪問を翌月に登録しても、訪問した月の給与に入る）。
    const ym = Utilities.formatDate(
      getPayrollVisitDate_(row, receivedAtDate),
      "Asia/Tokyo",
      "yyyy-MM"
    );

    const key = ym + "_" + staffKey;

    if (!summary[key]) {
      summary[key] = {
        ym: ym,
        staffName: formalStaffName,
        count: 0,
        basePay: 0,
        travelCost: 0,
        missing: []
      };
    }

    const resolvedUserName = resolveUserName_(ss, staffName, userName);

    if (isAmbiguousUserName_(resolvedUserName)) {
      summary[key].missing.push(userName + "（同姓複数の可能性あり）");
      continue;
    }

    const visitDateKey = getPayrollVisitDateKey_(row, receivedAt);
    const countedVisitKey = [
      ym,
      normalizeName_(staffName),
      normalizeName_(resolvedUserName),
      visitDateKey
    ].join("_");

    if (countedVisitMap[countedVisitKey]) {
      summary[key].missing.push(resolvedUserName + "（" + visitDateKey + " 重複除外）");
      continue;
    }
    countedVisitMap[countedVisitKey] = true;

    const masterKey = normalizeName_(staffName) + "_" + normalizeName_(resolvedUserName);
    const master = masterMap[masterKey];

    if (!master) {
      summary[key].missing.push(userName);
      continue;
    }

    if (master.pricingError) throw new Error(staffName + " / " + userName + ": " + master.pricingError);

    summary[key].count += 1;
    const historicalPay = payrollUnitPayForMonth_(unitPayHistory, masterKey, ym, master.unitPay);
    summary[key].basePay += annualRaiseUnitPay_(annualRaisePolicies, masterKey, ym, historicalPay);
    summary[key].travelCost += master.travelCost;
  }

  payrollSheet.clearContents();

  const output = [[
    "年月",
    "振込日",
    "スタッフ名",
    "訪問件数",
    "基本給",
    "交通費",
    "奨励手当",
    "紹介手当",
    "運営報酬",
    "課税対象額",
    "所得税",
    "支給額",
    "備考"
  ]];

  Object.keys(summary).forEach(key => {
    const item = summary[key];
    const transferDate = getPayrollTransferDate_(item.ym);
    const allowanceKey = item.ym + "_" + normalizeName_(item.staffName);
    const allowance = allowanceMap[allowanceKey] || {
      incentive: 0,
      referral: 0,
      management: 0,
      memo: ""
    };

    const taxablePay = item.basePay + allowance.incentive + allowance.referral + allowance.management;
    const tax = Math.floor(taxablePay * TAX_RATE);
    const payment = taxablePay + item.travelCost - tax;

    if (payment <= 0) return;

    output.push([
      item.ym,
      transferDate,
      item.staffName,
      item.count,
      item.basePay,
      item.travelCost,
      allowance.incentive,
      allowance.referral,
      allowance.management,
      taxablePay,
      tax,
      payment,
      allowance.memo || [...new Set(item.missing)].join("、")
    ]);
  });

  payrollSheet
    .getRange(1, 1, output.length, output[0].length)
    .setValues(output);

  payrollSheet
    .getRange(1, 1, 1, output[0].length)
    .setFontWeight("bold");

  if (output.length > 1) {
    payrollSheet
      .getRange(2, 1, output.length - 1, output[0].length)
      .setFontWeight("normal");
  }
}

// 実施日（J列）→ 日付（E列）→ 受信日時 の順に、訪問した日を求める。
function getPayrollVisitDate_(row, receivedAtDate) {
  const explicitDate = row && row.length > 9 ? parseComparisonDate_(row[9], receivedAtDate) : null;
  if (explicitDate) return explicitDate;
  const visitDate = row && row.length > 4 ? parseComparisonDate_(row[4], receivedAtDate) : null;
  return visitDate || receivedAtDate;
}

function getPayrollVisitDateKey_(row, fallbackDate) {
  // 重複判定も月の判定と同じく「訪問した日」で見る（実施日 → 日付 → 受信日時）。
  // LIFFでは過去の訪問を同じ日にまとめて登録できるので、受信日時で見ると
  // 別の日の2回分が1回にまとめられてしまう。
  const baseDate = Object.prototype.toString.call(fallbackDate) === "[object Date]"
    ? fallbackDate
    : new Date(fallbackDate);
  const visitDate = getPayrollVisitDate_(row, !isNaN(baseDate.getTime()) ? baseDate : null);
  if (Object.prototype.toString.call(visitDate) === "[object Date]" && !isNaN(visitDate.getTime())) {
    return Utilities.formatDate(visitDate, "Asia/Tokyo", "yyyy-MM-dd");
  }

  const explicitDate = row && row.length > 9 ? row[9] : "";
  const targetDate = explicitDate || fallbackDate;

  const text = String(targetDate || "").trim();
  let match = text.match(/^(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})/);

  if (match) {
    return match[1] + "-" + String(Number(match[2])).padStart(2, "0") + "-" + String(Number(match[3])).padStart(2, "0");
  }

  match = text.match(/^(\d{1,2})\s*[\/月]\s*(\d{1,2})\s*日?$/);
  if (match) {
    const baseDate = Object.prototype.toString.call(fallbackDate) === "[object Date]"
      ? fallbackDate
      : new Date(fallbackDate);
    const year = !isNaN(baseDate.getTime()) ? baseDate.getFullYear() : new Date().getFullYear();
    return year + "-" + String(Number(match[1])).padStart(2, "0") + "-" + String(Number(match[2])).padStart(2, "0");
  }

  const parsedDate = new Date(text);
  if (!isNaN(parsedDate.getTime())) {
    return Utilities.formatDate(parsedDate, "Asia/Tokyo", "yyyy-MM-dd");
  }

  return text || "日付不明";
}

function getStaffUserMasterMap_(ss) {
  const sheet = ss.getSheetByName(STAFF_USER_MASTER_SHEET_NAME);
  const map = {};

  if (!sheet) return map;

  const values = sheet.getDataRange().getValues();
  const travelPolicyCol = pricingColumn_(values[0], TRAVEL_PRICING_HEADER);
  const staffPolicies = pricingStaffMap_(ss);

  for (let i = 1; i < values.length; i++) {
    const staffName = values[i][0];
    const userName = values[i][1];
    const unitPay = Number(values[i][3]);

    const manualTravelCost = Number(values[i][4]) || 0;
    const oneWayDistanceKm = Number(values[i][5]) || 0;
    let travelCost = 0;
    let pricingError = "";
    try {
      travelCost = pricingTravel_(values[i][travelPolicyCol], values[i][5], manualTravelCost).payroll;
      const staffPolicy = staffPolicies[normalizeName_(staffName)] || LEGACY_PRICING;
      if (staffPolicy === PENDING_PRICING) throw new Error("スタッフの報酬区分を確認してください。");
      if ((staffPolicy === NEW_PRICING || pricingPolicy_(values[i][travelPolicyCol]) === NEW_PRICING) &&
          (!Number.isFinite(unitPay) || unitPay <= 0)) {
        throw new Error("契約済みの給与単価を入力してください。新規の基本報酬は自動設定しません。");
      }
    } catch (error) {
      pricingError = error.message;
    }

    if (!staffName || !userName) continue;

    map[normalizeName_(staffName) + "_" + normalizeName_(userName)] = {
      unitPay: unitPay || 0,
      travelCost: travelCost || 0,
      pricingError
    };
  }

  return map;
}

/**
 * 距離に応じたスタッフ給与交通費の算出規則
 * - 10km未満：片道距離 × 20円
 * - 10km以上：一律200円
 */
function calculatePayrollTravelCost_(oneWayDistanceKm, fallbackTravelCost) {
  if (!oneWayDistanceKm) return fallbackTravelCost || 0;

  if (oneWayDistanceKm < 10) {
    return Math.round(oneWayDistanceKm * 20);
  }

  return 200;
}

/**
 * 距離に応じた利用者直接請求交通費の算出規則
 * - 10km未満：請求なし（0円）
 * - 10km以上：5kmごとに200円加算
 */
function calculateDirectTravelCostForUser_(oneWayDistanceKm) {
  if (!oneWayDistanceKm) return 0;

  if (oneWayDistanceKm < 10) return 0;

  return Math.floor((oneWayDistanceKm - 10) / 5) * 200 + 200;
}

/**
 * Google Maps APIによる距離計算と各種交通費の自動更新
 */
function updateDistanceAndTravelCosts() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const staffUserSheet = ss.getSheetByName(STAFF_USER_MASTER_SHEET_NAME);
  const staffSheet = ss.getSheetByName(STAFF_SHEET_NAME);
  const userSheet = ss.getSheetByName("利用者マスタ");

  if (!staffUserSheet || !staffSheet || !userSheet) {
    SpreadsheetApp.getUi().alert("必要なマスタシートがありません。");
    return;
  }

  const staffValues = staffSheet.getDataRange().getValues();
  const userValues = userSheet.getDataRange().getValues();
  const staffUserValues = staffUserSheet.getDataRange().getValues();
  const pricingTravelCol = pricingColumn_(staffUserValues[0], TRAVEL_PRICING_HEADER);
  const staffCols = getStaffMasterColumnMap_(staffSheet);

  const staffAddressMap = {};
  const userAddressMap = {};

  for (let i = 1; i < staffValues.length; i++) {
    const staffName = staffValues[i][staffCols.name];
    const address = staffValues[i][staffCols.address];

    if (staffName && address) {
      staffAddressMap[normalizeName_(staffName)] = address;
    }
  }

  for (let i = 1; i < userValues.length; i++) {
    const userName = userValues[i][0];
    const address = userValues[i][5]; // F列住所

    if (userName && address) {
      userAddressMap[normalizeName_(userName)] = address;
    }
  }

  let calculatedCount = 0;
  let skippedCount = 0;

  for (let i = 1; i < staffUserValues.length; i++) {
    const staffName = staffUserValues[i][0];
    const userName = staffUserValues[i][1];

    if (pricingPolicy_(staffUserValues[i][pricingTravelCol]) !== NEW_PRICING) {
      skippedCount++;
      continue;
    }

    const existingDistance = Number(staffUserValues[i][5]) || 0;
    if (existingDistance > 0) {
      skippedCount++;
      continue;
    }

    const staffAddress = staffAddressMap[normalizeName_(staffName)];
    const userAddress = userAddressMap[normalizeName_(userName)];

    if (!staffAddress || !userAddress) continue;

    try {
      const directions = Maps.newDirectionFinder()
        .setOrigin(staffAddress)
        .setDestination(userAddress)
        .setMode(Maps.DirectionFinder.Mode.DRIVING)
        .getDirections();

      const route = directions.routes[0];
      if (!route) continue;

      const meters = route.legs[0].distance.value;
      const km = Math.round((meters / 1000) * 10) / 10;

      staffUserSheet.getRange(i + 1, 6).setValue(km); // F列：片道距離km
      calculatedCount++;

    } catch (e) {
      Logger.log(e);
    }
  }

  updateTravelCostsInStaffUserMaster();

  SpreadsheetApp.getUi().alert(
    "距離と交通費を更新しました。" + String.fromCharCode(10) +
    "新しく距離を計算した件数：" + calculatedCount + "件" + String.fromCharCode(10) +
    "既存距離のため上書きしなかった件数：" + skippedCount + "件"
  );
}

function updateTravelCostsInStaffUserMaster() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(STAFF_USER_MASTER_SHEET_NAME);

  if (!sheet) {
    SpreadsheetApp.getUi().alert("スタッフ利用者マスタがありません。");
    return;
  }

  const values = sheet.getDataRange().getValues();

  if (values.length < 2) {
    SpreadsheetApp.getUi().alert("スタッフ利用者マスタにデータがありません。");
    return;
  }

  const policyCol = pricingColumn_(values[0], TRAVEL_PRICING_HEADER);
  const output = [];

  for (let i = 1; i < values.length; i++) {
    const oneWayDistanceKm = Number(values[i][5]) || 0;
    const fallbackTravelCost = Number(values[i][4]) || 0;

    const policy = pricingPolicy_(values[i][policyCol]);
    const travel = pricingTravel_(policy, values[i][5], fallbackTravelCost);
    const payrollTravelCost = travel.payroll;
    const directTravelCost = travel.direct;

    let memo = "";

    if (policy === NEW_PRICING) {
      memo = "新料金：片道km×20円を支給・利用者追加請求なし";
    } else if (!oneWayDistanceKm) {
      memo = "距離未入力のためE列を使用";
    } else if (oneWayDistanceKm < 10) {
      memo = "給与交通費に反映";
    } else {
      memo = "給与交通費200円＋利用者へ直接請求";
    }

    output.push([
      payrollTravelCost,
      oneWayDistanceKm,
      directTravelCost,
      memo
    ]);
  }

  // Legacy rows, including manual exceptions, must not be rewritten by this update.
  output.forEach((row, index) => {
    if (pricingPolicy_(values[index + 1][policyCol]) === NEW_PRICING) {
      sheet.getRange(index + 2, 5, 1, 4).setValues([row]);
    }
  });
}

/**
 * 給与明細PDFをテンプレートシートをベースに自動出力
 */
// targetYm（yyyy-MM）を渡すとその月だけ作る。省略時は従来どおり直近2ヶ月。
function createPayrollPdfFromTemplate(ssArg, targetYm) {
  const ss = spreadsheetArg_(ssArg);

  const detailSheet = ss.getSheetByName("給与集計");
  const templateSheet = ss.getSheetByName("給与明細テンプレート");

  if (!detailSheet || !templateSheet) {
    const message = "給与集計または給与明細テンプレートシートがありません。";
    payrollAlert_(message);
    return { success: false, message: message, createdCount: 0, failedFiles: [message] };
  }

  const values = detailSheet.getDataRange().getValues();
  const folder = DriveApp.getFolderById(PAYROLL_FOLDER_ID);
  const staffFolderMap = getStaffPayrollFolderMap_(ss);
  const targetYmKeys = targetYm ? { [targetYm]: true } : getRecentPayrollYmKeys_(values, 2);
  const failedFiles = [];
  const skippedFiles = [];
  const noStaffFolderFiles = [];
  let oldMonthSkippedCount = 0;
  let createdCount = 0;

  for (let i = 1; i < values.length; i++) {
    const row = values[i];

    const ymKey = formatPayrollYmKey_(row[0]);
    const ym = formatPayrollMonth_(row[0]);
    const staffName = row[2];
    const count = row[3];
    const basePay = row[4];
    const travelCost = row[5];
    const incentive = row[6];
    const referral = row[7];
    const management = row[8];
    const taxablePay = row[9];
    const tax = row[10];
    const payment = row[11];

    if (!ym || !staffName) continue;
    if ((Number(payment) || 0) <= 0) continue;

    if (!targetYmKeys[ymKey]) {
      oldMonthSkippedCount++;
      continue;
    }

    const fileName = "給与明細_" + staffName + "_" + ym + ".pdf";
    const staffFolderId = staffFolderMap[normalizeName_(staffName)];

    if (staffFolderId) {
      try {
        const staffFolder = DriveApp.getFolderById(staffFolderId);

        if (hasPayrollPdfForMonth_(staffFolder, ym)) {
          skippedFiles.push(fileName);
          continue;
        }

      } catch (error) {
        failedFiles.push(fileName + "：スタッフフォルダ確認失敗 " + error.message);
        Logger.log(error);
        continue;
      }
    } else {
      noStaffFolderFiles.push(fileName);
    }

    templateSheet.getRange("D2").setValue(ym);
    templateSheet.getRange("A4").setValue("氏名：" + staffName);

    templateSheet.getRange("B7").setValue(count);
    templateSheet.getRange("B8").setValue(count + ":00");

    templateSheet.getRange("C7:C17").clearContent();

    templateSheet.getRange("E7").setValue(basePay);
    templateSheet.getRange("E8").setValue(taxablePay);
    templateSheet.getRange("E13").setValue(travelCost);

    templateSheet.getRange("E14").setValue(referral);
    templateSheet.getRange("E15").setValue(incentive);
    templateSheet.getRange("E16").setValue(management);

    templateSheet.getRange("F7:F16").clearContent();

    templateSheet.getRange("H7").setValue(taxablePay);
    templateSheet.getRange("H8").setValue(tax);
    templateSheet.getRange("H21").setValue(payment);

    templateSheet.getRange("B7:B17").setHorizontalAlignment("right").setFontSize(10);
    templateSheet.getRange("E7:E16").setHorizontalAlignment("right").setFontSize(10);
    templateSheet.getRange("H7:H8").setHorizontalAlignment("right").setFontSize(10);
    templateSheet.getRange("H21").setHorizontalAlignment("right").setFontSize(10);

    SpreadsheetApp.flush();

    try {
      const pdfBlob = exportSheetToPdfWithRetry_(ss, templateSheet);

      deleteExistingFileByName_(folder, fileName);

      folder
        .createFile(pdfBlob)
        .setName(fileName);

      createdCount++;
      Utilities.sleep(PDF_EXPORT_WAIT_MS);

    } catch (error) {
      failedFiles.push(fileName + "：" + error.message);
      Logger.log(error);
      Utilities.sleep(PDF_EXPORT_WAIT_MS * 2);
    }
  }

  const result = {
    success: failedFiles.length === 0,
    createdCount: createdCount,
    skippedFiles: skippedFiles,
    failedFiles: failedFiles,
    noStaffFolderFiles: noStaffFolderFiles
  };

  if (failedFiles.length > 0) {
    payrollAlert_(
      "給与明細PDFの作成が一部失敗しました。" + String.fromCharCode(10) +
      "作成済：" + createdCount + "件" + String.fromCharCode(10) +
      "既存明細ありでスキップ：" + skippedFiles.length + "件" + String.fromCharCode(10) +
      (targetYm ? "対象月以外でスキップ：" : "直近2ヶ月以外でスキップ：") + oldMonthSkippedCount + "件" + String.fromCharCode(10) +
      "失敗：" + failedFiles.length + "件" + String.fromCharCode(10) +
      String.fromCharCode(10) +
      failedFiles.join(String.fromCharCode(10)) + String.fromCharCode(10) +
      String.fromCharCode(10) +
      "429エラーの場合は、数分待ってから再実行してください。"
    );
  } else {
    let message =
      "給与明細PDFの作成が完了しました。" + String.fromCharCode(10) +
      "作成済：" + createdCount + "件" + String.fromCharCode(10) +
      "既存明細ありでスキップ：" + skippedFiles.length + "件" + String.fromCharCode(10) +
      (targetYm ? "対象月以外でスキップ：" : "直近2ヶ月以外でスキップ：") + oldMonthSkippedCount + "件";

    if (noStaffFolderFiles.length > 0) {
      message +=
        String.fromCharCode(10) + String.fromCharCode(10) +
        "スタッフフォルダID未登録のため、既存確認できず作成した明細：" + String.fromCharCode(10) +
        noStaffFolderFiles.join(String.fromCharCode(10));
    }

    payrollAlert_(message);
  }
  return result;
}

function getRecentPayrollYmKeys_(values, monthCount) {
  const months = [];
  const seen = {};

  for (let i = 1; i < values.length; i++) {
    const ymKey = formatPayrollYmKey_(values[i][0]);

    if (!ymKey || seen[ymKey]) continue;

    seen[ymKey] = true;
    months.push(ymKey);
  }

  months.sort().reverse();

  const map = {};
  months.slice(0, monthCount).forEach(ymKey => {
    map[ymKey] = true;
  });

  return map;
}

function formatPayrollYmKey_(value) {
  if (!value) return "";

  if (Object.prototype.toString.call(value) === "[object Date]") {
    return Utilities.formatDate(value, "Asia/Tokyo", "yyyy-MM");
  }

  const text = String(value).trim();
  let match = text.match(/^(\d{4})[-\/](\d{1,2})/);

  if (match) {
    return match[1] + "-" + String(Number(match[2])).padStart(2, "0");
  }

  match = text.match(/^(\d{4})年\s*(\d{1,2})月/);

  if (match) {
    return match[1] + "-" + String(Number(match[2])).padStart(2, "0");
  }

  const date = new Date(text);
  if (!isNaN(date.getTime())) {
    return Utilities.formatDate(date, "Asia/Tokyo", "yyyy-MM");
  }

  return "";
}

function formatPayrollMonth_(value) {
  if (Object.prototype.toString.call(value) === "[object Date]") {
    return Utilities.formatDate(
      value,
      "Asia/Tokyo",
      "yyyy年M月分"
    );
  }

  const text = String(value);
  const match = text.match(/^(\d{4})-(\d{1,2})$/);

  if (match) {
    return match[1] + "年" + Number(match[2]) + "月分";
  }

  return text;
}

/**
 * シートを指定 of 印刷設定でPDF化してBlobとして取得
 */
function exportSheetToPdf_(ss, sheet) {
  const spreadsheetId = ss.getId();
  const sheetId = sheet.getSheetId();

  const url =
    "https://docs.google.com/spreadsheets/d/" +
    spreadsheetId +
    "/export?format=pdf" +
    "&gid=" + sheetId +
    "&size=A4" +
    "&portrait=false" +
    "&fitw=true" +
    "&scale=3" +
    "&top_margin=0.25" +
    "&bottom_margin=0.25" +
    "&left_margin=0.25" +
    "&right_margin=0.25" +
    "&sheetnames=false" +
    "&printtitle=false" +
    "&pagenumbers=false" +
    "&gridlines=false" +
    "&fzr=false";

  const token = ScriptApp.getOAuthToken();

  const response = UrlFetchApp.fetch(url, {
    headers: {
      Authorization: "Bearer " + token
    }
  });

  return response.getBlob();
}

function exportSheetToPdfWithRetry_(ss, sheet) {
  let lastError = null;

  for (let attempt = 1; attempt <= PDF_EXPORT_MAX_RETRIES; attempt++) {
    try {
      if (attempt > 1) {
        Utilities.sleep(PDF_EXPORT_WAIT_MS * attempt);
      }

      return exportSheetToPdf_(ss, sheet);

    } catch (error) {
      lastError = error;

      const message = String(error && error.message ? error.message : error);
      const shouldRetry =
        message.indexOf("429") !== -1 ||
        message.indexOf("Service invoked too many times") !== -1 ||
        message.indexOf("Exception") !== -1 ||
        message.indexOf("リクエストに失敗") !== -1;

      if (!shouldRetry || attempt === PDF_EXPORT_MAX_RETRIES) {
        break;
      }
    }
  }

  throw lastError || new Error("PDF出力に失敗しました。");
}

function hasPayrollPdfForMonth_(folder, ymText) {
  const files = folder.getFilesByType(MimeType.PDF);
  const suffix = "_" + ymText + ".pdf";

  while (files.hasNext()) {
    const file = files.next();
    const fileName = file.getName();

    if (
      fileName.indexOf("給与明細_") === 0 &&
      fileName.lastIndexOf(suffix) === fileName.length - suffix.length
    ) {
      return true;
    }
  }

  return false;
}

/**
 * GMOあおぞらネット銀行対応 総合振込CSVの自動作成
 *
 * - 給与集計のスタッフ名をキーにして銀行情報を取得
 * - 手数料負担区分は 1 = 当方負担
 * - 確認用シートにスタッフ名と警告を表示
 * - 実際のCSVファイルにはスタッフ名・警告列は含めない
 */
// targetYm（yyyy-MM）を渡すとその月だけ作る。省略時は従来どおり直近2ヶ月。
function createGmoTransferCsv(ssArg, targetYm) {
  const ss = spreadsheetArg_(ssArg);

  const payrollSheet = ss.getSheetByName("給与集計");
  const gmoSheet = ss.getSheetByName("GMO振込CSV");

  if (!payrollSheet || !gmoSheet) {
    const message = payrollSheet ? "GMO振込CSVシートがありません。" : "給与集計シートがありません。";
    payrollAlert_(message);
    return { success: false, message: message };
  }

  const staffBankMap = getStaffBankMap_(ss);
  const payrollValues = payrollSheet.getDataRange().getValues();

  if (payrollValues.length < 2) {
    payrollAlert_("給与集計にデータがありません。");
    return { success: false, message: "給与集計にデータがありません。" };
  }

  const header = payrollValues[0];

  const ymCol = header.indexOf("年月");
  const staffNameCol = header.indexOf("スタッフ名");
  const paymentCol = header.indexOf("支給額");

  if (ymCol === -1 || staffNameCol === -1 || paymentCol === -1) {
    const message = "給与集計シートのヘッダーが見つかりません。\n\n必要な列名：年月、スタッフ名、支給額";
    payrollAlert_(message);
    return { success: false, message: message };
  }

  const REQUESTER_NAME = "ﾄﾞ)ﾋﾛｶﾞﾘ";
  const FEE_TYPE = 1; // 1:依頼人負担、2:受取人負担

  gmoSheet.clearContents();

  gmoSheet.appendRow([
    "年月",
    "スタッフ名",
    "銀行コード",
    "支店番号",
    "預金種目",
    "口座番号",
    "受取人名",
    "振込金額",
    "手数料負担区分",
    "振込依頼人名",
    "EDI情報",
    "確認メモ"
  ]);

  const csvRowsByYm = {};
  const unregisteredStaffs = [];
  const warningMessages = [];
  const targetYmKeys = targetYm ? { [targetYm]: true } : getRecentPayrollYmKeys_(payrollValues, 2);
  let oldMonthSkippedRowCount = 0;

  for (let i = 1; i < payrollValues.length; i++) {
    const row = payrollValues[i];

    const ym = row[ymCol];
    const staffName = row[staffNameCol];
    const payment = row[paymentCol];

    if (!ym || !staffName || !payment) continue;

    const ymKey = formatPayrollYmKey_(ym);
    if (!targetYmKeys[ymKey]) {
      oldMonthSkippedRowCount++;
      continue;
    }

    const staffKey = normalizeName_(staffName);
    const bank = staffBankMap[staffKey];

    if (!bank) {
      unregisteredStaffs.push(staffName);
      continue;
    }

    const paymentNumber = Math.floor(Number(payment));

    if (!paymentNumber || paymentNumber <= 0) continue;

    const receiverName = normalizeGmoText_(bank.receiverName);
    const warning = makeGmoReceiverWarning_(staffName, receiverName);

    if (warning) {
      warningMessages.push(warning);
    }

    const outputRow = [
      bank.bankCode,
      bank.branchCode,
      bank.accountType,
      bank.accountNumber,
      receiverName,
      paymentNumber,
      FEE_TYPE,
      normalizeGmoText_(REQUESTER_NAME),
      ""
    ];

    gmoSheet.appendRow([
      ym,
      staffName
    ].concat(outputRow).concat([
      warning
    ]));

    const ymText = formatPayrollMonth_(ym);
    if (!csvRowsByYm[ymText]) csvRowsByYm[ymText] = [];
    csvRowsByYm[ymText].push(outputRow);
  }

  const folder = DriveApp.getFolderById(PAYROLL_FOLDER_ID);
  const confirmedFolder = DriveApp.getFolderById(GMO_TRANSFER_CSV_CONFIRMED_FOLDER_ID);
  const ymList = Object.keys(csvRowsByYm);
  let createdCsvCount = 0;
  let skippedCsvCount = 0;
  const skippedCsvFiles = [];

  if (ymList.length === 0) {
    payrollAlert_("GMO振込CSV対象データがありません。");
    return { success: false, message: "GMO振込CSV対象データがありません。", unregisteredStaffs: unregisteredStaffs };
  }

  ymList.forEach(ymText => {
    const fileName = "GMO振込CSV_" + ymText + ".csv";

    if (
      hasFileByName_(confirmedFolder, fileName) ||
      hasFileByName_(folder, fileName)
    ) {
      skippedCsvCount++;
      skippedCsvFiles.push(fileName);
      return;
    }

    const csvText = csvRowsByYm[ymText]
      .map(row => row.map(value => String(value)).join(","))
      .join(String.fromCharCode(13, 10)) + String.fromCharCode(13, 10);

    const blob = Utilities
      .newBlob("", "text/csv", fileName)
      .setDataFromString(csvText, "Shift_JIS");

    folder.createFile(blob);
    createdCsvCount++;
  });

  let message =
    "GMO振込CSV処理が完了しました。" + String.fromCharCode(10) +
    "作成：" + createdCsvCount + "件" + String.fromCharCode(10) +
    "既存CSVありでスキップ：" + skippedCsvCount + "件" + String.fromCharCode(10) +
    (targetYm ? "対象月以外でスキップ：" : "直近2ヶ月以外でスキップ：") + oldMonthSkippedRowCount + "行";

  if (skippedCsvFiles.length > 0) {
    message +=
      "\n\n作成しなかったCSV：\n" +
      skippedCsvFiles.join("\n");
  }

  if (unregisteredStaffs.length > 0) {
    message +=
      "\n\n⚠️ 口座情報未登録：\n" +
      unregisteredStaffs.join("、");
  }

  if (warningMessages.length > 0) {
    message +=
      "\n\n⚠️ スタッフ名と受取人名が一致していない可能性があります。\n" +
      "GMO振込CSVシートの確認メモ列を確認してください。";
  }

  payrollAlert_(message);
  return {
    success: true,
    createdCsvCount: createdCsvCount,
    skippedCsvFiles: skippedCsvFiles,
    unregisteredStaffs: unregisteredStaffs,
    warningCount: warningMessages.length,
    message: message
  };
}

/**
 * スタッフ名と受取人名の明らかなズレを検出する
 * 完全判定ではなく、取り違え防止用の簡易チェック
 */
function makeGmoReceiverWarning_(staffName, receiverName) {
  const staff = normalizeName_(staffName);
  const receiver = String(receiverName || "");

  const checks = [
    {
      staffContains: "高橋",
      receiverContains: "ﾀｶﾊｼ"
    },
    {
      staffContains: "小澤",
      receiverContains: "ｺｻﾞﾜ"
    },
    {
      staffContains: "石川",
      receiverContains: "ｲｼｶﾜ"
    },
    {
      staffContains: "石倉",
      receiverContains: "ｲｼｸﾗ"
    }
  ];

  for (let i = 0; i < checks.length; i++) {
    const item = checks[i];

    if (
      staff.indexOf(item.staffContains) !== -1 &&
      receiver.indexOf(item.receiverContains) === -1
    ) {
      return "要確認：スタッフ名と受取人名が一致していない可能性があります";
    }
  }

  return "";
}

/**
 * GMOあおぞら銀行CSV用の文字列整形
 * - 全角スペースを半角スペースへ変換
 * - カンマを除去
 * - 全角カッコを半角カッコへ変換
 * - 前後の空白を削除
 */
function normalizeGmoText_(value) {
  return String(value || "")
    .replace(/　/g, " ")
    .replace(/[，、]/g, "")
    .replace(/[（]/g, "(")
    .replace(/[）]/g, ")")
    .trim();
}

/**
 * 日付オブジェクトまたは文字列を YYYYMMDD 形式に変換するヘルパー関数
 */
function formatToYyyymmdd_(dateValue) {
  if (!dateValue) return "";
  let date;
  if (Object.prototype.toString.call(dateValue) === "[object Date]") {
    date = dateValue;
  } else {
    const cleanStr = String(dateValue).replace(/-/g, "/").trim();
    date = new Date(cleanStr);
  }

  if (isNaN(date.getTime())) return "";

  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return yyyy + mm + dd;
}

function deleteExistingFileByName_(folder, fileName) {
  const files = folder.getFilesByName(fileName);

  while (files.hasNext()) {
    files.next().setTrashed(true);
  }
}

function hasFileByName_(folder, fileName) {
  const files = folder.getFilesByName(fileName);
  return files.hasNext();
}

/**
 * スタッフマスタから、スタッフ名をキーにして銀行情報を取得する
 *
 * スタッフマスタ固定列：
 * A列：スタッフ名
 * B列：LINE表示名
 * C列：LINEユーザーID
 * D列：LIFF用LINEユーザーID
 * E列：カレンダーID
 * F列：銀行コード
 * G列：支店番号
 * H列：預金種目
 * I列：口座番号
 * J列：受取人名
 * K列：スタッフフォルダID
 * L列：住所
 */
function getStaffBankMap_(ss) {
  const sheet = ss.getSheetByName(STAFF_SHEET_NAME);

  if (!sheet) {
    payrollAlert_("スタッフマスタシートがありません。");
    return {};
  }

  const values = sheet.getDataRange().getValues();
  const cols = getStaffMasterColumnMap_(sheet);
  const map = {};
  const duplicateStaffs = [];

  for (let i = 1; i < values.length; i++) {
    const staffName = values[i][cols.name];

    if (!staffName) continue;

    const staffKey = normalizeName_(staffName);

    if (map[staffKey]) {
      duplicateStaffs.push(staffName);
      continue;
    }

    const bankCode = String(values[i][cols.bankCode] || "").trim();
    const branchCode = String(values[i][cols.branchCode] || "").trim();
    const accountNumber = String(values[i][cols.accountNumber] || "").trim();
    const receiverName = String(values[i][cols.receiverName] || "").trim();

    if (!bankCode || !branchCode || !accountNumber || !receiverName) {
      continue;
    }

    map[staffKey] = {
      bankCode: formatCode_(bankCode, 4),
      branchCode: formatCode_(branchCode, 3),
      accountType: values[i][cols.accountType] || "1",
      accountNumber: formatCode_(accountNumber, 7),
      receiverName: receiverName
    };
  }

  if (duplicateStaffs.length > 0) {
    payrollAlert_(
      "スタッフマスタに同じスタッフ名が複数あります。\n\n" +
      duplicateStaffs.join("、") + "\n\n" +
      "口座情報の取り違え防止のため、スタッフマスタを確認してください。"
    );
  }

  return map;
}

function formatCode_(value, length) {
  return String(value || "").padStart(length, "0");
}

/**
 * 給与関連一括処理の実行
 */
function runPayrollAll() {
  createPayrollSummary();
  createWageLedger();
  createPayrollPdfFromTemplate();
  createGmoTransferCsv();
}

function runPayrollSummaryOnly() {
  createPayrollSummary();
  SpreadsheetApp.getUi().alert(
    "給与集計だけ更新しました。\n" +
    "内容を確認してから、必要に応じて「給与明細PDF・振込CSVを作成」を実行してください。"
  );
}

// 前月分だけを作る。今月の途中までの実績で明細・振込CSVを作ると、
// 翌月1日の正式な作成が「既存あり」で飛ばされるため。
function runPayrollFilesAfterReview() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ym = previousMonthKey_(new Date());
  createWageLedger(ss, ym);
  createPayrollPdfFromTemplate(ss, ym);
  createGmoTransferCsv(ss, ym);
}

function previousMonthKey_(now) {
  return Utilities.formatDate(new Date(now.getFullYear(), now.getMonth() - 1, 1), "Asia/Tokyo", "yyyy-MM");
}

// メニューから呼ばれたときはアクティブなシート、時間主導トリガーからは渡されたシートを使う。
function spreadsheetArg_(ssArg) {
  return ssArg && typeof ssArg.getSheetByName === "function" ? ssArg : SpreadsheetApp.getActiveSpreadsheet();
}

// 画面がある（メニュー実行）ときだけダイアログを出す。トリガー実行では画面がないためログに残す。
function payrollAlert_(message) {
  try {
    SpreadsheetApp.getUi().alert(message);
  } catch (error) {
    console.log(message);
  }
}

/**
 * 賃金台帳の自動更新・蓄積
 */
// targetYm（yyyy-MM）を渡すとその月の行だけを書く。支払済みの月の記録を、
// 計算し直した値で上書きしないため（給与チェックが支払済み月の変化を見つけるのに使う）。
function createWageLedger(ssArg, targetYm) {
  const ss = spreadsheetArg_(ssArg);
  const payrollSheet = ss.getSheetByName("給与集計");
  let ledgerSheet = ss.getSheetByName("賃金台帳");

  if (!payrollSheet) {
    payrollAlert_("給与集計シートがありません。");
    return;
  }

  if (!ledgerSheet) {
    payrollAlert_("賃金台帳シートがありません。先に手動で作成してください。");
    return;
  }

  const header1 = [
    "支払月日", "氏名", "性別", "労働日数", "労働時間数", "早出残業時間数",
    "深夜労働時間数", "基本賃金", "賃金所定時間外割増", "通勤手当",
    "奨励手当", "紹介手当", "運営報酬", "合計", "控除額", "実物給与", "備考"
  ];

  const header2 = [
    "", "", "", "", "", "", "", "", "", "手当/報酬", "手当/報酬",
    "手当/報酬", "手当/報酬", "", "", "", ""
  ];

  if (ledgerSheet.getLastRow() < 2) {
    ledgerSheet.getRange(1, 1, 1, header1.length).setValues([header1]);
    ledgerSheet.getRange(2, 1, 1, header2.length).setValues([header2]);
    ledgerSheet.setFrozenRows(2);
  } else {
    ledgerSheet.getRange(1, 1, 1, header1.length).setValues([header1]);
    ledgerSheet.getRange(2, 1, 1, header2.length).setValues([header2]);
  }

  const payrollValues = payrollSheet.getDataRange().getValues();
  if (payrollValues.length < 2) return;

  const existingValues = ledgerSheet.getDataRange().getValues();
  const existingRowMap = {};

  for (let i = 2; i < existingValues.length; i++) {
    const payDate = formatDateForKey_(existingValues[i][0]);
    const staffName = normalizeName_(existingValues[i][1]);
    if (!payDate || !staffName) continue;
    existingRowMap[payDate + "_" + staffName] = i + 1;
  }

  for (let i = 1; i < payrollValues.length; i++) {
    const row = payrollValues[i];

    const payDate = row[1];
    const staffName = row[2];
    const visitCount = Number(row[3]) || 0;
    const basePay = Number(row[4]) || 0;
    const travelCost = Number(row[5]) || 0;
    const incentive = Number(row[6]) || 0;
    const referral = Number(row[7]) || 0;
    const management = Number(row[8]) || 0;
    const tax = Number(row[10]) || 0;
    const payment = Number(row[11]) || 0;
    const memo = row[12] || "";

    if (!payDate || !staffName) continue;
    if (targetYm && formatPayrollYmKey_(row[0]) !== targetYm) continue;

    const total = basePay + travelCost + incentive + referral + management;
    const outputRow = [
      payDate,
      staffName,
      "",
      visitCount,
      visitCount,
      0,
      0,
      basePay,
      0,
      travelCost,
      incentive,
      referral,
      management,
      total,
      tax,
      payment,
      memo
    ];

    const key = formatDateForKey_(payDate) + "_" + normalizeName_(staffName);
    const existingRow = existingRowMap[key];

    if (existingRow) {
      ledgerSheet.getRange(existingRow, 1, 1, outputRow.length).setValues([outputRow]);
    } else {
      ledgerSheet.appendRow(outputRow);
    }
  }
}

function formatDateForKey_(value) {
  if (!value) return "";

  if (Object.prototype.toString.call(value) === "[object Date]") {
    return Utilities.formatDate(value, "Asia/Tokyo", "yyyy/MM/dd");
  }

  return String(value).replace(/-/g, "/").trim();
}

/**
 * 共有フォルダに作成された給与明細PDFとGMO振込CSVを所定フォルダへ移動
 */
function movePayrollPdfsToStaffFolders() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const result = movePayrollPdfsToStaffFoldersCore_(ss);
  SpreadsheetApp.getUi().alert(result.message);
}

function movePayrollPdfsToStaffFoldersNoUi() {
  const ss = SpreadsheetApp.openById(MAIN_SPREADSHEET_ID);
  return movePayrollPdfsToStaffFoldersCore_(ss);
}

function movePayrollPdfsToStaffFoldersCore_(ss) {
  const staffFolderMap = getStaffPayrollFolderMap_(ss);
  const sourceFolder = DriveApp.getFolderById(PAYROLL_FOLDER_ID);
  const files = sourceFolder.getFilesByType(MimeType.PDF);

  let movedCount = 0;
  let skippedCount = 0;
  const skippedFiles = [];

  while (files.hasNext()) {
    const file = files.next();
    const fileName = file.getName();

    if (fileName.indexOf("給与明細_") !== 0) continue;

    const staffName = extractStaffNameFromPayrollPdfName_(fileName);
    const staffKey = normalizeName_(staffName);
    const targetFolderId = staffFolderMap[staffKey];

    if (!staffName || !targetFolderId) {
      skippedCount++;
      skippedFiles.push(fileName + "（抽出名：" + staffName + "）");
      continue;
    }

    const targetFolder = DriveApp.getFolderById(targetFolderId);
    file.moveTo(targetFolder);
    movedCount++;
  }

  const csvMoveResult = moveGmoTransferCsvFilesToConfirmedFolder_(sourceFolder);

  let message = "給与明細PDFの移動が完了しました。" + String.fromCharCode(10) +
    "移動件数：" + movedCount + "件" + String.fromCharCode(10) +
    "未移動件数：" + skippedCount + "件" + String.fromCharCode(10) +
    String.fromCharCode(10) +
    "GMO振込CSVの移動：" + csvMoveResult.movedCount + "件";

  if (skippedFiles.length > 0) {
    message += String.fromCharCode(10) + String.fromCharCode(10) +
      "未移動ファイル：" + String.fromCharCode(10) +
      skippedFiles.join(String.fromCharCode(10));
  }

  if (csvMoveResult.skippedFiles.length > 0) {
    message += String.fromCharCode(10) + String.fromCharCode(10) +
      "移動しなかったGMO振込CSV：" + String.fromCharCode(10) +
      csvMoveResult.skippedFiles.join(String.fromCharCode(10));
  }

  return {
    success: true,
    movedCount: movedCount,
    skippedCount: skippedCount,
    skippedFiles: skippedFiles,
    csvMovedCount: csvMoveResult.movedCount,
    csvSkippedFiles: csvMoveResult.skippedFiles,
    message: message
  };
}

function moveGmoTransferCsvFilesToConfirmedFolder_(sourceFolder) {
  const confirmedFolder = DriveApp.getFolderById(GMO_TRANSFER_CSV_CONFIRMED_FOLDER_ID);
  const files = sourceFolder.getFiles();
  let movedCount = 0;
  const skippedFiles = [];

  while (files.hasNext()) {
    const file = files.next();
    const fileName = file.getName();

    if (!isGmoTransferCsvFileName_(fileName)) continue;

    if (hasFileByName_(confirmedFolder, fileName)) {
      skippedFiles.push(fileName + "（確定フォルダに同名ファイルあり）");
      continue;
    }

    file.moveTo(confirmedFolder);
    movedCount++;
  }

  return {
    movedCount: movedCount,
    skippedFiles: skippedFiles
  };
}

function isGmoTransferCsvFileName_(fileName) {
  const text = String(fileName || "");
  return text.indexOf("GMO振込CSV_") === 0 && /\.csv$/i.test(text);
}

function getStaffPayrollFolderMap_(ss) {
  const sheet = ss.getSheetByName(STAFF_SHEET_NAME);
  const values = sheet.getDataRange().getValues();
  const cols = getStaffMasterColumnMap_(sheet);
  const map = {};

  for (let i = 1; i < values.length; i++) {
    const staffName = values[i][cols.name];
    const folderId = values[i][cols.payrollFolderId];

    if (!staffName || !folderId) continue;

    const staffKey = normalizeName_(staffName);
    map[staffKey] = folderId;
  }

  return map;
}

function extractStaffNameFromPayrollPdfName_(fileName) {
  const text = String(fileName || "");
  const prefix = "給与明細_";
  const suffixIndex = text.lastIndexOf("_");

  if (text.indexOf(prefix) !== 0 || suffixIndex <= prefix.length) return "";

  return text.substring(prefix.length, suffixIndex);
}

/**
 * 登録スタッフの紐付け有無確認
 */
function isRegisteredStaffUser_(ss, staffName, userName) {
  if (isTestUserName_(userName)) return true;

  const sheet = ss.getSheetByName(STAFF_USER_MASTER_SHEET_NAME);
  if (!sheet) return false;

  const values = sheet.getDataRange().getValues();
  const targetStaff = normalizeName_(staffName);
  const targetUser = normalizeName_(userName);

  for (let i = 1; i < values.length; i++) {
    const masterStaff = normalizeName_(values[i][0]);
    const formalName = normalizeName_(values[i][1]);
    const lineName = normalizeName_(values[i][2]);

    if (masterStaff !== targetStaff) continue;

    if (formalName === targetUser || lineName === targetUser) {
      return true;
    }
  }

  return false;
}

function isTestUserName_(userName) {
  return normalizeName_(userName) === normalizeName_(TEST_USER_NAME);
}

function saveUnknownUser_(ss, receivedAt, staffName, userName, text) {
  const sheet = ss.getSheetByName("未登録利用者");

  if (!sheet) return;

  sheet.appendRow([
    receivedAt,
    staffName,
    userName || "不明",
    text,
    "未登録"
  ]);
}

function saveLineMessageLog_(ss, dateTime, direction, senderName, lineUserId, message, displayName) {
  const sheet = ss.getSheetByName(LINE_MESSAGE_LOG_SHEET_NAME);

  if (!sheet) return;

  sheet.appendRow([
    dateTime,
    direction,
    senderName,
    lineUserId,
    message,
    displayName || ""
  ]);
}

// True when this sender's directory row was refreshed within the hour (registered
// staff only; the marker is set right after a successful refresh).
function wasDirectoryRecordedRecently_(lineUserId) {
  const key = "lineDirSeen:" + String(lineUserId || "");
  try {
    const cache = CacheService.getScriptCache();
    if (cache.get(key)) return true;
    cache.put(key, "1", 3600);
    return false;
  } catch (error) {
    return false;
  }
}

function saveLineUserDirectory_(ss, data) {
  const sheet = ensureLineUserDirectorySheet_(ss);
  const now = data.checkedAt || new Date();
  const messagingLineUserId = String(data.messagingLineUserId || "").trim();
  const liffLineUserId = String(data.liffLineUserId || "").trim();
  const displayName = String(data.displayName || "").trim();
  const detectedStaffName = String(data.detectedStaffName || "").trim();
  const detectedUserName = String(data.detectedUserName || "").trim();
  const source = String(data.source || "").trim();
  const lastMessage = String(data.lastMessage || "").trim();

  if (!messagingLineUserId && !liffLineUserId && !displayName) return;

  const rowNumber = findLineUserDirectoryRow_(sheet, messagingLineUserId, liffLineUserId, displayName);
  const existing = rowNumber ? sheet.getRange(rowNumber, 1, 1, 13).getValues()[0] : [];
  const match = resolveLineUserDirectoryMatch_(ss, displayName, detectedStaffName, detectedUserName);
  const firstSeenAt = existing[0] || now;
  const mergedMessagingLineUserId = messagingLineUserId || existing[2] || "";
  const mergedLiffLineUserId = liffLineUserId || existing[3] || match.liffLineUserId || "";
  const mergedDisplayName = displayName || existing[4] || "";
  const mergedSource = mergeDirectoryText_(existing[10], source);
  const mergedMessage = lastMessage || existing[11] || "";
  const note = match.note || existing[12] || "";

  const values = [[
    firstSeenAt,
    now,
    mergedMessagingLineUserId,
    mergedLiffLineUserId,
    mergedDisplayName,
    match.type,
    match.name,
    match.staffRow || "",
    match.userRow || "",
    match.status,
    mergedSource,
    mergedMessage,
    note
  ]];

  if (rowNumber) {
    sheet.getRange(rowNumber, 1, 1, values[0].length).setValues(values);
  } else {
    sheet.appendRow(values[0]);
  }
  bumpReadCache_("adminLineDirectory");
}

function ensureLineUserDirectorySheet_(ss) {
  const headers = [
    "初回確認日時",
    "最終確認日時",
    "Messaging API LINEユーザーID",
    "LIFF用LINEユーザーID",
    "LINE表示名",
    "種別候補",
    "マスタ候補名",
    "スタッフマスタ行",
    "利用者マスタ行",
    "紐づけ状態",
    "取得元",
    "最終メッセージ",
    "メモ"
  ];
  let sheet = ss.getSheetByName(LINE_USER_DIRECTORY_SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(LINE_USER_DIRECTORY_SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
    return sheet;
  }

  const existingHeaders = sheet.getRange(1, 1, 1, headers.length).getValues()[0];
  const needsHeaders = headers.some((header, index) => String(existingHeaders[index] || "") !== header);
  if (needsHeaders) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function findLineUserDirectoryRow_(sheet, messagingLineUserId, liffLineUserId, displayName) {
  if (!sheet || sheet.getLastRow() < 2) return 0;

  const values = sheet.getRange(2, 1, sheet.getLastRow() - 1, 13).getValues();
  const targetMessagingId = String(messagingLineUserId || "").trim();
  const targetLiffId = String(liffLineUserId || "").trim();
  const targetDisplayName = normalizeName_(displayName);

  for (let i = 0; i < values.length; i++) {
    if (targetMessagingId && String(values[i][2] || "").trim() === targetMessagingId) return i + 2;
    if (targetLiffId && String(values[i][3] || "").trim() === targetLiffId) return i + 2;
  }

  if (!targetDisplayName) return 0;

  for (let i = 0; i < values.length; i++) {
    if (normalizeName_(values[i][4]) === targetDisplayName) return i + 2;
  }

  return 0;
}

function resolveLineUserDirectoryMatch_(ss, displayName, detectedStaffName, detectedUserName) {
  const staffMatch = findStaffDirectoryMatch_(ss, displayName, detectedStaffName);
  const userMatch = detectedUserName
    ? { name: detectedUserName, rowNumber: findUserMasterRowByName_(ss, detectedUserName) }
    : findUserDirectoryMatch_(ss, displayName);

  if (staffMatch && userMatch) {
    return {
      type: "要確認",
      name: staffMatch.name + " / " + userMatch.name,
      staffRow: staffMatch.rowNumber,
      userRow: userMatch.rowNumber,
      liffLineUserId: staffMatch.liffLineUserId || "",
      status: "スタッフ・利用者の両方に一致",
      note: "同じLINE表示名がスタッフと利用者の両方にあります。手動確認してください。"
    };
  }

  if (staffMatch) {
    return {
      type: "スタッフ",
      name: staffMatch.name,
      staffRow: staffMatch.rowNumber,
      userRow: "",
      liffLineUserId: staffMatch.liffLineUserId || "",
      status: staffMatch.liffLineUserId ? "スタッフ候補・LIFF紐づけ済み" : "スタッフ候補",
      note: ""
    };
  }

  if (userMatch) {
    return {
      type: "利用者",
      name: userMatch.name,
      staffRow: "",
      userRow: userMatch.rowNumber,
      liffLineUserId: "",
      status: "利用者候補",
      note: ""
    };
  }

  return {
    type: "",
    name: "",
    staffRow: "",
    userRow: "",
    liffLineUserId: "",
    status: "未紐づけ",
    note: ""
  };
}

function findStaffDirectoryMatch_(ss, displayName, detectedStaffName) {
  const sheet = ss.getSheetByName(STAFF_SHEET_NAME);
  if (!sheet) return null;

  const targetDisplayName = normalizeName_(displayName);
  const targetStaffName = normalizeName_(detectedStaffName);
  const values = sheet.getDataRange().getValues();
  const cols = getStaffMasterColumnMap_(sheet);
  const matches = [];

  for (let i = 1; i < values.length; i++) {
    const staffName = values[i][cols.name];
    const lineDisplayName = values[i][cols.lineDisplayName];

    if (!staffName) continue;

    if (
      (targetStaffName && normalizeName_(staffName) === targetStaffName) ||
      (targetDisplayName && (
        normalizeName_(staffName) === targetDisplayName ||
        normalizeName_(lineDisplayName) === targetDisplayName
      ))
    ) {
      matches.push({
        name: staffName,
        rowNumber: i + 1,
        liffLineUserId: values[i][cols.liffLineUserId] || ""
      });
    }
  }

  const unique = dedupeDirectoryMatches_(matches);
  return unique.length === 1 ? unique[0] : null;
}

function findUserDirectoryMatch_(ss, displayName) {
  const target = normalizeName_(displayName);
  if (!target) return null;

  const matches = [];
  collectUserDirectoryMatchesFromUserMaster_(ss, target, matches);
  collectUserDirectoryMatchesFromStaffUserMaster_(ss, target, matches);

  const unique = dedupeDirectoryMatches_(matches);
  return unique.length === 1 ? unique[0] : null;
}

function findUserMasterRowByName_(ss, userName) {
  const sheet = ss.getSheetByName("利用者マスタ");
  const target = normalizeName_(userName);
  if (!sheet || !target || sheet.getLastRow() < 2) return "";

  const values = sheet.getDataRange().getValues();
  const headerMap = getHeaderColumnMap_(sheet);
  const nameCol = getColumnIndex_(headerMap, ["利用者名", "氏名", "名前"], 0);

  for (let i = 1; i < values.length; i++) {
    if (normalizeName_(values[i][nameCol]) === target) return i + 1;
  }

  return "";
}

function findUserDirectoryMatchByLineOrName_(ss, lineUserId, displayName) {
  // Classification only; private schedule access still requires token verification.
  return findConfirmedUserDirectoryMatch_(ss, lineUserId);
}

function collectUserDirectoryMatchesFromUserMaster_(ss, target, matches) {
  const sheet = ss.getSheetByName("利用者マスタ");
  if (!sheet || sheet.getLastRow() < 2) return;

  const values = sheet.getDataRange().getValues();
  const headerMap = getHeaderColumnMap_(sheet);
  const nameCol = getColumnIndex_(headerMap, ["利用者名", "氏名", "名前"], 0);
  const lineNameCol = getColumnIndex_(headerMap, ["LINE表示名", "LINE名"], -1);

  for (let i = 1; i < values.length; i++) {
    const userName = values[i][nameCol];
    const lineDisplayName = lineNameCol >= 0 ? values[i][lineNameCol] : "";

    if (!userName) continue;

    if (
      normalizeName_(userName) === target ||
      normalizeName_(lineDisplayName) === target
    ) {
      matches.push({
        name: userName,
        rowNumber: i + 1
      });
    }
  }
}

function collectUserDirectoryMatchesFromStaffUserMaster_(ss, target, matches) {
  const sheet = ss.getSheetByName(STAFF_USER_MASTER_SHEET_NAME);
  if (!sheet || sheet.getLastRow() < 2) return;

  const values = sheet.getDataRange().getValues();

  for (let i = 1; i < values.length; i++) {
    const userName = values[i][1];
    const lineDisplayName = values[i][2];

    if (!userName) continue;

    if (
      normalizeName_(userName) === target ||
      normalizeName_(lineDisplayName) === target
    ) {
      matches.push({
        name: userName,
        rowNumber: ""
      });
    }
  }
}

function dedupeDirectoryMatches_(matches) {
  const seen = {};
  const unique = [];

  matches.forEach(match => {
    const key = normalizeName_(match.name);
    if (!key || seen[key]) return;
    seen[key] = true;
    unique.push(match);
  });

  return unique;
}

function mergeDirectoryText_(currentValue, nextValue) {
  const values = String(currentValue || "")
    .split("、")
    .map(value => value.trim())
    .filter(value => value);
  const next = String(nextValue || "").trim();

  if (next && values.indexOf(next) === -1) {
    values.push(next);
  }

  return values.join("、");
}

function updateLineUserDirectoryLinks() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ensureLineUserDirectorySheet_(ss);

  if (sheet.getLastRow() < 2) {
    SpreadsheetApp.getUi().alert("LINEユーザー一覧にデータがありません。");
    return;
  }

  const updatedCount = updateLineUserDirectoryLinksWithoutAlert_(ss, sheet);
  SpreadsheetApp.getUi().alert("LINEユーザー一覧の紐づけ候補を更新しました。件数：" + updatedCount + "件");
}

function applyLineUserDirectoryToMasters() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const result = applyLineUserDirectoryToMastersCore_(ss);

  SpreadsheetApp.getUi().alert(result.message);
}

function applyLineUserDirectoryToMastersCore_(ss) {
  const directorySheet = ensureLineUserDirectorySheet_(ss);

  if (directorySheet.getLastRow() < 2) {
    return {
      success: true,
      staffUpdatedCount: 0,
      userUpdatedCount: 0,
      skippedCount: 0,
      message: "LINEユーザー一覧にデータがありません。"
    };
  }

  updateLineUserDirectoryLinksWithoutAlert_(ss, directorySheet);

  const rows = directorySheet.getRange(2, 1, directorySheet.getLastRow() - 1, 13).getValues();
  const staffSheet = ss.getSheetByName(STAFF_SHEET_NAME);
  const staffCols = staffSheet ? getStaffMasterColumnMap_(staffSheet) : null;
  let staffUpdatedCount = 0;
  let userUpdatedCount = 0;
  let skippedCount = 0;
  const directoryUpdates = [];
  const setDirectoryResult = (rowNumber, status, note) => {
    directoryUpdates.push({ rowNumber: rowNumber, column: 10, value: status });
    directoryUpdates.push({ rowNumber: rowNumber, column: 13, value: note });
  };

  rows.forEach((row, index) => {
    const rowNumber = index + 2;
    const messagingLineUserId = String(row[2] || "").trim();
    const liffLineUserId = String(row[3] || "").trim();
    const displayName = String(row[4] || "").trim();
    const type = String(row[5] || "").trim();
    const staffRow = Number(row[7]) || 0;

    if (type === "スタッフ" && staffSheet && staffCols && staffRow >= 2) {
      const result = applyLineUserDirectoryToStaffRow_(
        staffSheet,
        staffCols,
        staffRow,
        displayName,
        messagingLineUserId,
        liffLineUserId
      );
      staffUpdatedCount += result.updated ? 1 : 0;
      skippedCount += result.skipped ? 1 : 0;
      setDirectoryResult(rowNumber, result.status, result.note);
      return;
    }

    if (type === "利用者") {
      const result = applyLineUserDirectoryToUserRow_();
      userUpdatedCount += result.updated ? 1 : 0;
      skippedCount += result.skipped ? 1 : 0;
      setDirectoryResult(rowNumber, result.status, result.note);
      return;
    }

    if (type) {
      skippedCount++;
      setDirectoryResult(rowNumber, "反映対象外", "候補が複数、またはマスタ行が特定できないため手動確認してください。");
    }
  });
  applyCellUpdates_(directorySheet, directoryUpdates);
  bumpReadCache_("adminLineDirectory");

  return {
    success: true,
    staffUpdatedCount: staffUpdatedCount,
    userUpdatedCount: userUpdatedCount,
    skippedCount: skippedCount,
    message:
      "LINEユーザー一覧からマスタへ反映しました。\n" +
      "スタッフ更新：" + staffUpdatedCount + "件\n" +
      "利用者更新：" + userUpdatedCount + "件\n" +
      "確認・スキップ：" + skippedCount + "件"
  };
}

function updateLineUserDirectoryLinksWithoutAlert_(ss, sheet) {
  const targetSheet = sheet || ensureLineUserDirectorySheet_(ss);
  if (targetSheet.getLastRow() < 2) return 0;

  const values = targetSheet.getRange(2, 1, targetSheet.getLastRow() - 1, 13).getValues();
  const updatedRows = values.map(row => {
    const displayName = row[4];
    const match = resolveLineUserDirectoryMatch_(ss, displayName, "");

    row[3] = row[3] || match.liffLineUserId || "";
    row[5] = match.type;
    row[6] = match.name;
    row[7] = match.staffRow || "";
    row[8] = match.userRow || "";
    row[9] = match.status;
    row[12] = match.note || row[12] || "";

    return row;
  });

  targetSheet.getRange(2, 1, updatedRows.length, 13).setValues(updatedRows);
  bumpReadCache_("adminLineDirectory");
  return updatedRows.length;
}

// Writes {rowNumber, column (1-based), value} updates with as few Range calls as possible:
// same-row neighbouring columns become one segment, and identical segments on consecutive
// rows become one block. Only the listed cells are written, so untouched cells (and any
// formulas in them) are never rewritten.
function applyCellUpdates_(sheet, updates) {
  if (!updates || !updates.length) return 0;

  const byRow = {};
  updates.forEach(update => {
    const rowNumber = Number(update.rowNumber);
    const column = Number(update.column);
    if (!(rowNumber >= 1) || !(column >= 1)) return;
    if (!byRow[rowNumber]) byRow[rowNumber] = {};
    byRow[rowNumber][column] = update.value;
  });

  const segments = [];
  Object.keys(byRow).map(Number).sort((a, b) => a - b).forEach(rowNumber => {
    const cells = byRow[rowNumber];
    const columns = Object.keys(cells).map(Number).sort((a, b) => a - b);
    let start = 0;
    for (let i = 1; i <= columns.length; i++) {
      if (i < columns.length && columns[i] === columns[i - 1] + 1) continue;
      const cols = columns.slice(start, i);
      segments.push({ rowNumber: rowNumber, column: cols[0], values: cols.map(col => cells[col]) });
      start = i;
    }
  });

  const blocks = [];
  segments.forEach(segment => {
    const last = blocks[blocks.length - 1];
    if (
      last &&
      last.column === segment.column &&
      last.rows[0].length === segment.values.length &&
      last.rowNumber + last.rows.length === segment.rowNumber
    ) {
      last.rows.push(segment.values);
    } else {
      blocks.push({ rowNumber: segment.rowNumber, column: segment.column, rows: [segment.values] });
    }
  });

  blocks.forEach(block => {
    sheet.getRange(block.rowNumber, block.column, block.rows.length, block.rows[0].length).setValues(block.rows);
  });
  return blocks.length;
}

// Fills blank cells of row 1 with the given headers (A1 onward) using one read and at most one write per run.
function fillMissingHeaders_(sheet, headers) {
  if (!headers.length) return;
  const current = sheet.getRange(1, 1, 1, headers.length).getValues()[0];
  applyCellUpdates_(sheet, headers
    .map((header, index) => ({ rowNumber: 1, column: index + 1, value: header }))
    .filter(update => !String(current[update.column - 1] || "").trim()));
}

function applyLineUserDirectoryToStaffRow_(sheet, cols, rowNumber, displayName, messagingLineUserId, liffLineUserId) {
  const row = sheet.getRange(rowNumber, 1, 1, Math.max(sheet.getLastColumn(), 12)).getValues()[0];
  const updates = [];
  const conflicts = [];

  addCellUpdateIfEmpty_(updates, conflicts, row, rowNumber, cols.lineDisplayName, displayName, "LINE表示名");
  addCellUpdateIfEmpty_(updates, conflicts, row, rowNumber, cols.lineUserId, messagingLineUserId, "LINEユーザーID");
  addCellUpdateIfEmpty_(updates, conflicts, row, rowNumber, cols.liffLineUserId, liffLineUserId, "LIFF用LINEユーザーID");
  const pending = addStaffLineLinkPendingUpdate_(sheet, cols, updates, rowNumber);
  applyCellUpdates_(sheet, updates);
  if (pending) conflicts.push("LINE紐づけは管理者の承認待ち");

  return {
    updated: updates.length > 0,
    skipped: updates.length === 0 || conflicts.length > 0,
    status: conflicts.length > 0 ? "スタッフマスタ一部確認" : "スタッフマスタ反映済み",
    note: conflicts.join(" / ")
  };
}

function applyLineUserDirectoryToUserRow_(sheet, cols, rowNumber, displayName, messagingLineUserId, liffLineUserId) {
  // Keep legacy callers harmless: viewer identity belongs to the confirmed link table.
  return {
    updated: false,
    skipped: true,
    status: "利用者LINE連携で管理",
    note: "利用者・家族のLINEを確認・紐づけから管理してください。旧LINE欄へは転記しません。"
  };
}

function addCellUpdateIfEmpty_(updates, conflicts, row, rowNumber, zeroBasedColumn, value, label) {
  const nextValue = String(value || "").trim();
  if (!nextValue || zeroBasedColumn < 0) return;

  const currentValue = String(row[zeroBasedColumn] || "").trim();
  if (!currentValue) {
    updates.push({
      rowNumber: rowNumber,
      column: zeroBasedColumn + 1,
      value: nextValue
    });
    return;
  }

  if (currentValue !== nextValue) {
    conflicts.push(label + "は既存値があるため未上書き");
  }
}

function ensureUserMasterLineColumns_(sheet) {
  const lineDisplayName = ensureHeaderColumn_(sheet, "LINE表示名");
  const lineUserId = ensureHeaderColumn_(sheet, "LINEユーザーID");
  const liffLineUserId = ensureHeaderColumn_(sheet, "LIFF用LINEユーザーID");

  return {
    lineDisplayName: lineDisplayName,
    lineUserId: lineUserId,
    liffLineUserId: liffLineUserId
  };
}

function setupUserMasterLineColumns() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName("利用者マスタ");

  if (!sheet) {
    SpreadsheetApp.getUi().alert("利用者マスタシートがありません。");
    return;
  }

  const cols = ensureUserMasterLineColumns_(sheet);
  SpreadsheetApp.getUi().alert(
    "利用者マスタにLINE連携用の列を設定しました。\n" +
    "LINE表示名：" + columnNumberToLetter_(cols.lineDisplayName + 1) + "列\n" +
    "LINEユーザーID：" + columnNumberToLetter_(cols.lineUserId + 1) + "列\n" +
    "LIFF用LINEユーザーID：" + columnNumberToLetter_(cols.liffLineUserId + 1) + "列"
  );
}

function ensureHeaderColumn_(sheet, headerName) {
  const headerMap = getHeaderColumnMap_(sheet);
  const normalizedHeaderName = normalizeHeaderName_(headerName);

  if (headerMap[headerName] !== undefined) return headerMap[headerName];
  if (headerMap[normalizedHeaderName] !== undefined) return headerMap[normalizedHeaderName];

  const column = sheet.getLastColumn() + 1;
  sheet.getRange(1, column).setValue(headerName);
  return column - 1;
}

function columnNumberToLetter_(columnNumber) {
  let number = Number(columnNumber) || 0;
  let letter = "";

  while (number > 0) {
    const remainder = (number - 1) % 26;
    letter = String.fromCharCode(65 + remainder) + letter;
    number = Math.floor((number - 1) / 26);
  }

  return letter || "";
}

function getMessagingLineUserIdByLiffId_(ss, lineUserId) {
  if (!lineUserId) return "";

  const sheet = ss.getSheetByName(STAFF_SHEET_NAME);
  if (!sheet) return "";

  const values = sheet.getDataRange().getValues();
  const cols = getStaffMasterColumnMap_(sheet);
  const targetUserId = String(lineUserId || "").trim();

  for (let i = 1; i < values.length; i++) {
    const messagingLineUserId = String(values[i][cols.lineUserId] || "").trim();
    const liffLineUserId = String(values[i][cols.liffLineUserId] || "").trim();

    if (liffLineUserId === targetUserId || messagingLineUserId === targetUserId) {
      return messagingLineUserId;
    }
  }

  return "";
}

function sendVisitConfirmationPushFromLiff_(ss, liffLineUserId, staffName, userName, visitType, extraText, messageText) {
  const typeText = visitType === "終了" ? "終了" : "開始";

  try {
    const token = PropertiesService
      .getScriptProperties()
      .getProperty("LINE_CHANNEL_ACCESS_TOKEN");
    const toLineUserId = getMessagingLineUserIdByLiffId_(ss, liffLineUserId);
    const message = messageText || ("利用者：" + userName + " 様の" + typeText + "の実績を登録しました。" + (extraText || ""));

    if (!token) {
      saveLiffOperationLog_(
        ss,
        "pushVisitConfirmation",
        liffLineUserId,
        staffName,
        userName,
        typeText,
        "",
        "",
        "失敗",
        "LINE_CHANNEL_ACCESS_TOKENが未設定のため、確認LINEを送信できませんでした。"
      );
      return;
    }

    if (!toLineUserId) {
      saveLiffOperationLog_(
        ss,
        "pushVisitConfirmation",
        liffLineUserId,
        staffName,
        userName,
        typeText,
        "",
        "",
        "失敗",
        "スタッフマスタC列のLINEユーザーIDが未登録のため、確認LINEを送信できませんでした。"
      );
      return;
    }

    const response = UrlFetchApp.fetch("https://api.line.me/v2/bot/message/push", {
      method: "post",
      contentType: "application/json",
      headers: {
        Authorization: "Bearer " + token
      },
      payload: JSON.stringify({
        to: toLineUserId,
        messages: [
          {
            type: "text",
            text: message
          }
        ]
      }),
      muteHttpExceptions: true
    });
    const responseCode = response.getResponseCode();
    const success = responseCode >= 200 && responseCode < 300;

    saveLiffOperationLog_(
      ss,
      "pushVisitConfirmation",
      liffLineUserId,
      staffName,
      userName,
      typeText,
      "",
      "",
      success ? "成功" : "失敗",
      success
        ? "確認LINEを送信しました。送信先LINEユーザーID：" + toLineUserId
        : "確認LINE送信失敗：" + responseCode + " / 送信先LINEユーザーID：" + toLineUserId + " / " + response.getContentText()
    );

    saveLineMessageLog_(
      ss,
      new Date(),
      success ? "送信" : "送信失敗",
      staffName || "",
      toLineUserId,
      success ? message : "LINE Push送信失敗：" + responseCode + " " + response.getContentText()
    );
  } catch (error) {
    saveLiffOperationLog_(
      ss,
      "pushVisitConfirmation",
      liffLineUserId,
      staffName,
      userName,
      typeText,
      "",
      "",
      "失敗",
      error && error.stack ? error.stack : String(error)
    );
  }
}

function sendScheduleConfirmationPushFromLiff_(ss, liffLineUserId, staffName, userName, dates) {
  const dateText = (dates || []).join("、");

  try {
    const token = PropertiesService
      .getScriptProperties()
      .getProperty("LINE_CHANNEL_ACCESS_TOKEN");
    const toLineUserId = getMessagingLineUserIdByLiffId_(ss, liffLineUserId);
    const message =
      "予定を登録しました\n" +
      "利用者：" + userName + "\n" +
      "日付：" + dateText;

    if (!token) {
      saveLiffOperationLog_(
        ss,
        "pushScheduleConfirmation",
        liffLineUserId,
        staffName,
        userName,
        "",
        dateText,
        "",
        "失敗",
        "LINE_CHANNEL_ACCESS_TOKENが未設定のため、予定確認LINEを送信できませんでした。"
      );
      return;
    }

    if (!toLineUserId) {
      saveLiffOperationLog_(
        ss,
        "pushScheduleConfirmation",
        liffLineUserId,
        staffName,
        userName,
        "",
        dateText,
        "",
        "失敗",
        "スタッフマスタC列のLINEユーザーIDが未登録のため、予定確認LINEを送信できませんでした。"
      );
      return;
    }

    const response = UrlFetchApp.fetch("https://api.line.me/v2/bot/message/push", {
      method: "post",
      contentType: "application/json",
      headers: {
        Authorization: "Bearer " + token
      },
      payload: JSON.stringify({
        to: toLineUserId,
        messages: [
          {
            type: "text",
            text: message
          }
        ]
      }),
      muteHttpExceptions: true
    });
    const responseCode = response.getResponseCode();
    const success = responseCode >= 200 && responseCode < 300;

    saveLiffOperationLog_(
      ss,
      "pushScheduleConfirmation",
      liffLineUserId,
      staffName,
      userName,
      "",
      dateText,
      "",
      success ? "成功" : "失敗",
      success
        ? "予定確認LINEを送信しました。送信先LINEユーザーID：" + toLineUserId
        : "予定確認LINE送信失敗：" + responseCode + " / 送信先LINEユーザーID：" + toLineUserId + " / " + response.getContentText()
    );

    saveLineMessageLog_(
      ss,
      new Date(),
      success ? "送信" : "送信失敗",
      staffName || "",
      toLineUserId,
      success ? message : "予定確認LINE送信失敗：" + responseCode + " " + response.getContentText()
    );
  } catch (error) {
    saveLiffOperationLog_(
      ss,
      "pushScheduleConfirmation",
      liffLineUserId,
      staffName,
      userName,
      "",
      dateText,
      "",
      "失敗",
      error && error.stack ? error.stack : String(error)
    );
  }
}

function testPushFromLiff_(ss, params) {
  const lineUserId = params.lineUserId || "";
  const token = PropertiesService
    .getScriptProperties()
    .getProperty("LINE_CHANNEL_ACCESS_TOKEN");

  if (!lineUserId) {
    return {
      success: false,
      message: "lineUserIdが指定されていません。"
    };
  }

  if (!token) {
    return {
      success: false,
      message: "LINE_CHANNEL_ACCESS_TOKENが未設定です。"
    };
  }

  const message = "LINE返信テストです。連携できています。";
  const response = UrlFetchApp.fetch("https://api.line.me/v2/bot/message/push", {
    method: "post",
    contentType: "application/json",
    headers: {
      Authorization: "Bearer " + token
    },
    payload: JSON.stringify({
      to: lineUserId,
      messages: [
        {
          type: "text",
          text: message
        }
      ]
    }),
    muteHttpExceptions: true
  });
  const responseCode = response.getResponseCode();
  const success = responseCode >= 200 && responseCode < 300;

  saveLiffOperationLog_(
    ss,
    "testPush",
    lineUserId,
    "",
    "",
    "",
    "",
    "",
    success ? "成功" : "失敗",
    success
      ? "テストLINEを送信しました。"
      : "テストLINE送信失敗：" + responseCode + " " + response.getContentText()
  );

  return {
    success: success,
    statusCode: responseCode,
    responseText: response.getContentText(),
    message: success
      ? "テストLINEを送信しました。"
      : "テストLINE送信に失敗しました。"
  };
}

function sendPushMessage_(ss, lineUserId, staffName, message) {
  const token = PropertiesService
    .getScriptProperties()
    .getProperty("LINE_CHANNEL_ACCESS_TOKEN");

  if (!lineUserId || !message) {
    return {
      success: false,
      message: "LINEユーザーIDまたはメッセージが空です。"
    };
  }

  if (!token) {
    saveLineMessageLog_(
      ss,
      new Date(),
      "送信失敗",
      staffName || "",
      lineUserId || "",
      "LINE_CHANNEL_ACCESS_TOKENが未設定のため、確認LINEを送信できませんでした。"
    );
    return {
      success: false,
      message: "LINE_CHANNEL_ACCESS_TOKENが未設定です。"
    };
  }

  const response = UrlFetchApp.fetch("https://api.line.me/v2/bot/message/push", {
    method: "post",
    contentType: "application/json",
    headers: {
      Authorization: "Bearer " + token
    },
    payload: JSON.stringify({
      to: lineUserId,
      messages: [
        {
          type: "text",
          text: message
        }
      ]
    }),
    muteHttpExceptions: true
  });

  const responseCode = response.getResponseCode();

  if (responseCode < 200 || responseCode >= 300) {
    saveLineMessageLog_(
      ss,
      new Date(),
      "送信失敗",
      staffName || "",
      lineUserId || "",
      "LINE Push送信失敗：" + responseCode + " " + response.getContentText()
    );
    return {
      success: false,
      statusCode: responseCode,
      responseText: response.getContentText(),
      message: "LINE Push送信失敗：" + responseCode
    };
  }

  saveLineMessageLog_(
    ss,
    new Date(),
    "送信",
    staffName || "",
    lineUserId || "",
    message
  );

  return {
    success: true,
    statusCode: responseCode,
    responseText: response.getContentText(),
    message: "LINEを送信しました。"
  };
}

/**
 * LINE応答メッセージ配信
 */
function sendReplyMessages_(replyMessages) {
  if (!replyMessages || replyMessages.length === 0) return;

  const token = PropertiesService
    .getScriptProperties()
    .getProperty("LINE_CHANNEL_ACCESS_TOKEN");

  if (!token) {
    saveLineMessageLog_(
      SpreadsheetApp.getActiveSpreadsheet(),
      new Date(),
      "送信失敗",
      "",
      "",
      "LINE_CHANNEL_ACCESS_TOKENが未設定です。"
    );
    return;
  }

  const url = "https://api.line.me/v2/bot/message/reply";
  const usedTokens = {};

  replyMessages.forEach(item => {
    if (!item.replyToken || !item.message) return;

    if (usedTokens[item.replyToken]) return;
    usedTokens[item.replyToken] = true;

    const payload = {
      replyToken: item.replyToken,
      messages: [
        {
          type: "text",
          text: item.message
        }
      ]
    };

    const response = UrlFetchApp.fetch(url, {
      method: "post",
      contentType: "application/json",
      headers: {
        Authorization: "Bearer " + token
      },
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    });

    const responseCode = response.getResponseCode();

    if (responseCode < 200 || responseCode >= 300) {
      saveLineMessageLog_(
        SpreadsheetApp.getActiveSpreadsheet(),
        new Date(),
        "送信失敗",
        item.staffName || "",
        item.userId || "",
        "LINE返信失敗：" + responseCode + " " + response.getContentText()
      );
      return;
    }

    saveLineMessageLog_(
      SpreadsheetApp.getActiveSpreadsheet(),
      new Date(),
      "送信",
      item.staffName || "",
      item.userId || "",
      item.message
    );
  });
}

/**
 * カタカナ名義の標準化（GMO入出金チェック用）
 */
function normalizeKana_(text) {
  return String(text || "")
    .replace(/\s/g, "")
    .replace(/[ｰー－]/g, "ー")
    .replace(/振込/g, "")
    .trim();
}

/**
 * コピペしたGMOネット銀行入出金データを「入出金明細」へ反映、利用者自動照合、回数券集計までを実行
 */
function importGmoNyushukkinFromPaste() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const result = importGmoNyushukkinFromPasteCore_(ss);

  SpreadsheetApp.getUi().alert(result.message);
}

function importGmoNyushukkinFromPasteCore_(ss) {
  const pasteSheet = ss.getSheetByName(GMO_PASTE_SHEET_NAME);

  if (!pasteSheet) {
    return {
      success: false,
      message: "GMO入出金CSV貼付シートがありません。\nCSVを貼り付けるシートを作成してください。"
    };
  }

  const startRow = 17; // 17行目から明細開始と想定
  const lastRow = pasteSheet.getLastRow();

  const values = pasteSheet
    .getRange(startRow, 1, Math.max(lastRow - startRow + 1, 1), 6)
    .getValues();

  if (values.length < 2) {
    return {
      success: false,
      message: "GMO入出金CSV貼付シートにCSVデータを貼り付けてください。"
    };
  }

  const importedCount = importGmoRows_(ss, values);
  const removedDuplicateCount = dedupeNyushukkinRows_(ss);
  const reconciledCount = reconcileNyushukkinUsersCore_(ss);
  updateCouponManagement();
  const couponReport = buildCouponUpdateReport_(ss);

  return {
    success: true,
    importedCount: importedCount,
    removedDuplicateCount: removedDuplicateCount,
    reconciledCount: reconciledCount,
    couponReport: couponReport,
    message:
      "GMO入出金CSVを取り込み、回数券管理を更新しました。\n" +
      "新規取込：" + importedCount + "件\n" +
      "重複整理：" + removedDuplicateCount + "件\n" +
      "照合更新：" + reconciledCount + "件" +
      formatCouponUpdateReportMessage_(couponReport)
  };
}

function getCouponPaymentEventsByUser_(nyushukkinSheet) {
  const values = nyushukkinSheet.getDataRange().getValues();
  const map = {};

  for (let i = 1; i < values.length; i++) {
    const tradeDate = values[i][0];
    const inAmount = Number(values[i][2]) || 0;
    const userName = String(values[i][6] || "").trim();
    const status = String(values[i][7] || "").trim();
    const date = parseDateForCoupon_(tradeDate);

    if (!date || !isOnOrAfterCouponStart_(date)) continue;
    if (!userName || inAmount <= 0 || status !== "照合済") continue;

    const userKey = normalizeName_(userName);
    if (!map[userKey]) map[userKey] = [];
    map[userKey].push({
      date: date,
      amount: inAmount
    });
  }

  return map;
}

function getCouponUsageEventsByUser_(visitSheet) {
  const values = visitSheet.getDataRange().getValues();
  const map = {};
  const seenVisitKeys = {};

  for (let i = 1; i < values.length; i++) {
    const type = values[i][1];
    const userName = String(values[i][3] || "").trim();
    const date = getCouponVisitDate_(values[i]);

    if (!date || !isOnOrAfterCouponStart_(date)) continue;
    if (type !== "終了") continue;
    if (!userName || isAmbiguousUserName_(userName) || userName === "不明") continue;

    const userKey = normalizeName_(userName);
    const visitKey = userKey + "|" + getCouponDateKey_(date);
    if (seenVisitKeys[visitKey]) continue;
    seenVisitKeys[visitKey] = true;

    if (!map[userKey]) map[userKey] = [];
    map[userKey].push({ date: date });
  }

  return map;
}

function isCouponEventAfterBaselineThroughDate_(eventDate, baselineDate, throughDate) {
  if (!eventDate || !throughDate) return false;
  if (baselineDate && eventDate.getTime() <= baselineDate.getTime()) return false;
  return eventDate.getTime() <= throughDate.getTime();
}

function isSameCouponDate_(a, b) {
  if (!a || !b) return false;
  return a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();
}

function formatCouponDateText_(date) {
  return Utilities.formatDate(date, "Asia/Tokyo", "yyyy/MM/dd");
}

function formatCouponShortDateText_(date) {
  return Utilities.formatDate(date, "Asia/Tokyo", "M/d");
}

function formatYenAmountText_(amount) {
  return String(Number(amount) || 0).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "円";
}

function importGmoRows_(ss, rows) {
  const importSheet = ss.getSheetByName("入出金明細");
  const userSheet = ss.getSheetByName("利用者マスタ");

  if (!importSheet) {
    SpreadsheetApp.getUi().alert("入出金明細シートがありません。");
    return;
  }

  if (!userSheet) {
    SpreadsheetApp.getUi().alert("利用者マスタシートがありません。");
    return;
  }

  ensureNyushukkinHeader_(importSheet);

  const userMap = getUserKanaMap_(userSheet);
  const existingKeys = getExistingNyushukkinKeys_(importSheet);
  const output = [];

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];

    const tradeDate = String(row[0] || "").trim();
    const summary = String(row[1] || "").trim();

    if (!tradeDate || tradeDate === "日付" || tradeDate === "取引日") continue;
    if (!summary) continue;

    const inAmount = Number(row[2]) || 0;
    const outAmount = Number(row[3]) || 0;
    const balance = Number(row[4]) || 0;
    const memo = row[5] || "";

    // 銀行から自動で取り込む期間の入金は、CSVからは入れない（二重に数えないため）。
    if (inAmount > 0 && isBankDepositAutoDate_(tradeDate)) continue;

    const key = makeNyushukkinKey_(tradeDate, summary, inAmount, outAmount, balance);
    if (existingKeys[key]) continue;

    let matchedUser = "";
    let status = "未照合";

    if (inAmount > 0) {
      const normalized = normalizeKana_(summary);

      Object.keys(userMap).forEach(kana => {
        if (normalized.indexOf(kana) !== -1) {
          matchedUser = userMap[kana];
          status = "照合済";
        }
      });
    }

    output.push([
      tradeDate,
      summary,
      inAmount,
      outAmount,
      balance,
      memo,
      matchedUser,
      status
    ]);
  }

  if (output.length > 0) {
    importSheet
      .getRange(importSheet.getLastRow() + 1, 1, output.length, output[0].length)
      .setValues(output);
  }

  return output.length;
}

function ensureNyushukkinHeader_(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "取引日", "摘要", "入金額", "出金額", "残高", "メモ", "利用者名", "照合結果"
    ]);
    return;
  }

  const firstCell = sheet.getRange(1, 1).getValue();

  if (!firstCell) {
    sheet.getRange(1, 1, 1, 8).setValues([[
      "取引日", "摘要", "入金額", "出金額", "残高", "メモ", "利用者名", "照合結果"
    ]]);
  }
}

function getUserKanaMap_(userSheet) {
  const userValues = userSheet.getDataRange().getValues();
  const userMap = {};

  for (let i = 1; i < userValues.length; i++) {
    const formalName = userValues[i][0];

    if (!formalName) continue;

    const kanaCandidates = [
      userValues[i][1], // B:振込名義カナ1
      userValues[i][2], // C:振込名義カナ2
      userValues[i][3]  // D:振込名義カナ3
    ];

    kanaCandidates.forEach(kana => {
      const kanaName = normalizeKana_(kana);
      if (!kanaName) return;
      userMap[kanaName] = formalName;
    });
  }

  return userMap;
}

function getExistingNyushukkinKeys_(sheet) {
  const values = sheet.getDataRange().getValues();
  const map = {};

  for (let i = 1; i < values.length; i++) {
    const key = makeNyushukkinKey_(
      values[i][0],
      values[i][1],
      values[i][2],
      values[i][3],
      values[i][4]
    );

    map[key] = true;
  }

  return map;
}

function makeNyushukkinKey_(tradeDate, summary, inAmount, outAmount, balance) {
  return [
    String(tradeDate || "").trim(),
    normalizeNyushukkinSummaryForKey_(summary),
    Number(inAmount) || 0,
    Number(outAmount) || 0,
    Number(balance) || 0
  ].join("|");
}

function normalizeNyushukkinSummaryForKey_(summary) {
  return normalizeKana_(summary)
    .replace(/[　\s]/g, "")
    .replace(/[－ーｰ]/g, "ー");
}

function dedupeNyushukkinRows_(ss) {
  const sheet = ss.getSheetByName("入出金明細");
  if (!sheet || sheet.getLastRow() < 3) return 0;

  const values = sheet.getDataRange().getValues();
  const seen = {};
  const duplicateRows = [];

  for (let i = 1; i < values.length; i++) {
    const row = values[i];
    // 銀行の明細IDがある行は、IDで重複を防いでいる。同じ日の同じ金額でも別の入金なので消さない。
    if (row[8]) continue;
    const key = makeNyushukkinKey_(
      row[0],
      row[1],
      row[2],
      row[3],
      row[4]
    );

    if (seen[key]) {
      duplicateRows.push(i + 1);
      continue;
    }

    seen[key] = true;
  }

  for (let i = duplicateRows.length - 1; i >= 0; i--) {
    sheet.deleteRow(duplicateRows[i]);
  }

  return duplicateRows.length;
}

function reconcileNyushukkinUsers() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const updatedCount = reconcileNyushukkinUsersCore_(ss);
  SpreadsheetApp.getUi().alert("入出金明細の再照合が完了しました。更新件数：" + updatedCount + "件");
}

function reconcileNyushukkinUsersCore_(ss) {
  const nyushukkinSheet = ss.getSheetByName("入出金明細");
  const userSheet = ss.getSheetByName("利用者マスタ");

  if (!nyushukkinSheet || !userSheet) {
    return 0;
  }

  const values = nyushukkinSheet.getDataRange().getValues();
  if (values.length < 2) return 0;

  const userMap = getUserKanaMap_(userSheet);
  let updatedCount = 0;
  // G:H (照合利用者・照合状態) are rewritten in one call instead of two setValue calls per row.
  const matchColumns = values.slice(1).map(row => [
    row[6] === undefined ? "" : row[6],
    row[7] === undefined ? "" : row[7]
  ]);
  let firstChanged = -1;
  let lastChanged = -1;

  for (let i = 1; i < values.length; i++) {
    const summary = values[i][1];
    const inAmount = Number(values[i][2]) || 0;

    if (inAmount <= 0) continue;
    // 自動取り込みで「要確認」にした入金は、人が確かめて「照合済」にするまで変えない。
    if (String(values[i][7] || "") === BANK_DEPOSIT_REVIEW) continue;

    const normalized = normalizeKana_(summary);
    let matchedUser = "";

    Object.keys(userMap).forEach(kana => {
      if (normalized.indexOf(kana) !== -1) {
        matchedUser = userMap[kana];
      }
    });

    if (matchedUser) {
      const current = matchColumns[i - 1];
      if (current[0] !== matchedUser || current[1] !== "照合済") {
        matchColumns[i - 1] = [matchedUser, "照合済"];
        if (firstChanged < 0) firstChanged = i - 1;
        lastChanged = i - 1;
      }
      updatedCount++;
    }
  }

  if (firstChanged >= 0) {
    nyushukkinSheet
      .getRange(firstChanged + 2, 7, lastChanged - firstChanged + 1, 2)
      .setValues(matchColumns.slice(firstChanged, lastChanged + 1));
  }

  return updatedCount;
}

/**
 * 回数券残数及び未入金額、不足額、直近入金実績の自動集計
 */
function refreshCouponAfterVisit_(ss, userName, visitType) {
  if (visitType !== "終了" || isTestUserName_(userName)) return { warning: "", skipped: true };
  try {
    updateCouponManagement(userName);
    return { warning: "", success: true };
  } catch (error) {
    const warning = "\n実績は保存済みですが、回数券残数の更新は未完了です。管理者に更新を依頼してください。";
    console.error("couponAfterVisit: " + String(error));
    try {
      saveLiffOperationLog_(ss, "couponAfterVisit", "", "", userName, visitType, "", "", "更新失敗", String(error));
    } catch (logError) {
      console.error("couponAfterVisit log: " + String(logError));
    }
    return { warning: warning, success: false };
  }
}

function updateCouponManagement(targetUserName) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) throw new Error("回数券更新が処理中です。再更新してください。");
  try {
    return updateCouponManagementLocked_(targetUserName);
  } finally {
    lock.releaseLock();
  }
}

function updateCouponManagementLocked_(targetUserName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const couponSheet = ss.getSheetByName(COUPON_SHEET_NAME);
  const userSheet = ss.getSheetByName("利用者マスタ");
  const nyushukkinSheet = ss.getSheetByName("入出金明細");
  const visitSheet = ss.getSheetByName(VISIT_RESULT_SHEET_NAME);

  if (!couponSheet) {
    if (targetUserName) throw new Error("回数券管理シートがありません。");
    SpreadsheetApp.getUi().alert("回数券管理シートがありません。");
    return;
  }

  if (!userSheet || !nyushukkinSheet || !visitSheet) {
    if (targetUserName) throw new Error("回数券更新に必要なシートがありません。");
    SpreadsheetApp.getUi().alert("利用者マスタ・入出金明細・訪問実績のいずれかがありません。");
    return;
  }

  const existingMemoMap = getExistingCouponMemoMap_(couponSheet);
  const users = getCouponUsers_(userSheet).filter(user =>
    !targetUserName || normalizeName_(user.userName) === normalizeName_(targetUserName));
  if (targetUserName && users.length === 1 && users[0].excluded) return;
  if (targetUserName && users.length !== 1) throw new Error("回数券の対象利用者を一意に特定できません。");
  const baselineMap = getCouponBaselineMap_(ss);
  const includedUsers = users.filter(user => !user.excluded);
  validateNewCouponPayments_(includedUsers, getCouponPaymentEventsByUser_(nyushukkinSheet));
  const paymentMap = getUserPaymentMap_(nyushukkinSheet, baselineMap);
  const usageMap = getUserUsageMap_(visitSheet, baselineMap);
  const currentMonthKey = Utilities.formatDate(new Date(), "Asia/Tokyo", "yyyy-MM");

  const output = [[
    "利用者名",
    "回数券残数",
    "未払い残高",
    "最終入金日",
    "最終入金額",
    "1回単価",
    "不足金額",
    "基準日",
    "基準残数",
    "基準後入金回数",
    "基準後利用回数",
    "当月入金回数",
    "当月利用回数",
    "当月不足回数",
    "確認ステータス",
    "メモ"
  ]];

  includedUsers.forEach(user => {
    const userName = user.userName;
    const userKey = normalizeName_(userName);
    const isNewPricing = user.pricingPolicy === NEW_PRICING;
    // 旧料金: 利用者マスタの1回単価（従来どおり）。新料金: 不足分の請求に使う単発料金。
    const unitPrice = isNewPricing
      ? NEW_PRICING_SHORTAGE_UNIT_PRICE
      : user.unitPrice || existingMemoMap[userKey]?.unitPrice || DEFAULT_REHAB_UNIT_PRICE;
    // 新料金の利用者は入金・利用の全履歴がシステムにあるので、管理者が最初の基準を置かなくてよい
    // （基準なし＝開始から全部数える。最初の月末締めで基準行が自動で作られる）。
    const baseline = baselineMap[userKey] || {
      baselineDate: "",
      baselineBalance: 0,
      memo: ""
    };
    const payment = paymentMap[userKey] || {};
    const lastPaymentDate = payment.lastDate || "";
    const lastPaymentAmount = payment.lastAmount || "";
    const usedCount = usageMap[userKey]?.total || 0;
    if (user.pricingPolicy === PENDING_PRICING && usedCount > 0) {
      throw new Error(userName + "の利用料金区分を確認してください。未払い額を旧単価で仮計算しません。");
    }

    // 旧料金は合計額÷単価、新料金は入金1件ずつ対応表で換算（料金区分.js の couponPaidCount_）。
    const paidCount = couponPaidCount_(user, unitPrice, payment.events || []);
    const couponBalance = (Number(baseline.baselineBalance) || 0) + paidCount - usedCount;
    const unpaidAmount = Math.max(couponBalance < 0 ? Math.abs(couponBalance) * unitPrice : 0, 0);
    const shortageAmount = unpaidAmount;
    const currentMonthPayment = payment.monthly?.[currentMonthKey] || { amount: 0, events: [] };
    const monthPaidCount = couponPaidCount_(user, unitPrice, currentMonthPayment.events || []);
    const monthUsedCount = usageMap[userKey]?.monthly?.[currentMonthKey] || 0;
    const monthShortageCount = Math.max(monthUsedCount - monthPaidCount, 0);
    const status = getCouponStatus_(couponBalance, monthUsedCount, monthPaidCount, baseline, !isNewPricing);
    const memo = baseline.memo ||
      (isNewPricing ? newPricingPaymentsMemo_(payment.events) : existingMemoMap[userKey]?.memo || "");

    output.push([
      userName,
      couponBalance,
      unpaidAmount,
      formatCouponDate_(lastPaymentDate),
      lastPaymentAmount,
      isNewPricing ? NEW_PRICING_UNIT_LABEL : unitPrice,
      shortageAmount,
      baseline.baselineDate || "",
      baseline.baselineDate ? Number(baseline.baselineBalance) || 0 : "",
      paidCount,
      usedCount,
      monthPaidCount,
      monthUsedCount,
      monthShortageCount,
      status,
      memo
    ]);
  });

  if (targetUserName) {
    const headers = couponSheet.getRange(1, 1, 1, output[0].length).getValues()[0];
    if (headers.some((header, index) => header !== output[0][index])) {
      throw new Error("回数券管理の列構成を管理者が確認してください。");
    }
    const lastRow = couponSheet.getLastRow();
    const names = lastRow > 1 ? couponSheet.getRange(2, 1, lastRow - 1, 1).getValues() : [];
    const matches = [];
    names.forEach((row, index) => {
      if (normalizeName_(row[0]) === normalizeName_(targetUserName)) matches.push(index + 2);
    });
    if (matches.length > 1) throw new Error("回数券管理に同じ利用者が複数あります。");
    couponSheet.getRange(matches[0] || lastRow + 1, 1, 1, output[0].length).setValues([output[1]]);
    SpreadsheetApp.flush();
    bumpReadCache_("couponDisplay");
    return;
  }

  couponSheet.clearContents();
  couponSheet.getRange(1, 1, output.length, output[0].length).setValues(output);
  couponSheet.setFrozenRows(1);
  couponSheet.getRange(1, 1, 1, output[0].length)
    .setBackground("#1f2933")
    .setFontColor("#ffffff")
    .setFontWeight("bold");
  couponSheet.getRange(1, 1, Math.max(output.length, 1), output[0].length).setWrap(true);
  SpreadsheetApp.flush();
  bumpReadCache_("couponDisplay");
}

// baselineRequired を false にすると、基準日がなくても「基準未設定」にしない（新料金の利用者）。
function getCouponStatus_(couponBalance, monthUsedCount, monthPaidCount, baseline, baselineRequired) {
  if (baselineRequired !== false && (!baseline || !baseline.baselineDate)) return "基準未設定";
  if (couponBalance < 0) return monthUsedCount > 0 && monthPaidCount === 0 ? "当月未入金" : "不足";
  if (couponBalance > 0) return "残数あり";
  return "OK";
}

function getCouponDisplayMap_(ss) {
  return cachedRead_("couponDisplay", () => readCouponDisplayMap_(ss));
}

function readCouponDisplayMap_(ss) {
  const sheet = ss.getSheetByName(COUPON_SHEET_NAME);
  const map = {};
  if (!sheet || sheet.getLastRow() < 2) return map;

  const values = sheet.getDataRange().getValues();
  const headerMap = buildHeaderColumnMap_(values[0]);
  const userNameCol = getColumnIndex_(headerMap, ["利用者名"], 0);
  const balanceCol = getColumnIndex_(headerMap, ["回数券残数"], 1);
  const unpaidCol = getColumnIndex_(headerMap, ["未払い残高", "不足金額"], 2);
  const monthShortageCol = getColumnIndex_(headerMap, ["当月不足回数"], -1);
  const statusCol = getColumnIndex_(headerMap, ["確認ステータス"], -1);

  for (let i = 1; i < values.length; i++) {
    const userName = String(values[i][userNameCol] || "").trim();
    if (!userName) continue;

    map[normalizeName_(userName)] = {
      balance: Number(values[i][balanceCol]) || 0,
      unpaidAmount: Number(values[i][unpaidCol]) || 0,
      monthShortageCount: monthShortageCol >= 0 ? Number(values[i][monthShortageCol]) || 0 : 0,
      status: statusCol >= 0 ? String(values[i][statusCol] || "").trim() : ""
    };
  }

  return map;
}

function buildCouponUpdateReport_(ss) {
  const sheet = ss.getSheetByName(COUPON_SHEET_NAME);
  const report = {
    negativeBalances: [],
    lowBalances: [],
    baselineUnset: [],
    unreconciledDeposits: []
  };

  if (sheet && sheet.getLastRow() >= 2) {
    const values = sheet.getDataRange().getValues();
    const headerMap = getHeaderColumnMap_(sheet);
    const userNameCol = getColumnIndex_(headerMap, ["利用者名"], 0);
    const balanceCol = getColumnIndex_(headerMap, ["回数券残数"], 1);
    const unpaidCol = getColumnIndex_(headerMap, ["未払い残高", "不足金額"], 2);
    const statusCol = getColumnIndex_(headerMap, ["確認ステータス"], -1);

    for (let i = 1; i < values.length; i++) {
      const userName = String(values[i][userNameCol] || "").trim();
      if (!userName) continue;

      const balance = Number(values[i][balanceCol]) || 0;
      const unpaidAmount = Number(values[i][unpaidCol]) || 0;
      const status = statusCol >= 0 ? String(values[i][statusCol] || "").trim() : "";
      const item = {
        userName: userName,
        balance: balance,
        unpaidAmount: unpaidAmount,
        status: status
      };

      if (balance < 0) {
        report.negativeBalances.push(item);
      } else if (balance <= 1) {
        report.lowBalances.push(item);
      }

      if (status === "基準未設定") {
        report.baselineUnset.push(item);
      }
    }
  }

  report.unreconciledDeposits = getUnreconciledDepositItems_(ss);
  return report;
}

function getUnreconciledDepositItems_(ss) {
  const sheet = ss.getSheetByName("入出金明細");
  if (!sheet || sheet.getLastRow() < 2) return [];

  const values = sheet.getDataRange().getValues();
  const headerMap = getHeaderColumnMap_(sheet);
  const dateCol = getColumnIndex_(headerMap, ["取引日", "日付"], 0);
  const summaryCol = getColumnIndex_(headerMap, ["摘要"], 1);
  const inAmountCol = getColumnIndex_(headerMap, ["入金額", "入金金額"], 2);
  const userNameCol = getColumnIndex_(headerMap, ["利用者名"], 6);
  const statusCol = getColumnIndex_(headerMap, ["照合結果"], 7);
  const items = [];

  for (let i = 1; i < values.length; i++) {
    const inAmount = Number(values[i][inAmountCol]) || 0;
    const status = String(values[i][statusCol] || "").trim();
    const userName = String(values[i][userNameCol] || "").trim();
    const summary = String(values[i][summaryCol] || "").trim();

    if (inAmount <= 0) continue;
    if (status === "照合済" || userName) continue;
    if (isNonUserBankDepositSummary_(summary)) continue;

    items.push({
      rowNumber: i + 1,
      tradeDate: values[i][dateCol],
      summary: summary,
      amount: inAmount
    });
  }

  return items.slice(-20);
}

function isNonUserBankDepositSummary_(summary) {
  return /利息|キャッシュバック|ｷﾔﾂｼﾕﾊﾞﾂｸ|ＭＡＳＴＥＲＣＡＲＤ|Mastercard/i.test(String(summary || ""));
}

function formatCouponUpdateReportMessage_(report) {
  if (!report) return "";

  const lines = [];
  const negatives = report.negativeBalances || [];
  const lows = report.lowBalances || [];
  const unset = report.baselineUnset || [];
  const deposits = report.unreconciledDeposits || [];

  if (negatives.length) {
    lines.push("残数マイナス：" + negatives.map(item => item.userName + " " + item.balance).join("、"));
  }

  if (lows.length) {
    lines.push("残数少なめ：" + lows.map(item => item.userName + " " + item.balance).join("、"));
  }

  if (unset.length) {
    lines.push("基準未設定：" + unset.map(item => item.userName).join("、"));
  }

  if (deposits.length) {
    lines.push("未照合入金：" + deposits.length + "件");
  }

  return lines.length ? "\n\n" + lines.join("\n") : "";
}

function getCouponUsers_(userSheet) {
  const values = userSheet.getDataRange().getValues();
  const policyCol = pricingColumn_(values[0], USER_PRICING_HEADER);
  const couponCol = values[0].indexOf(COUPON_MANAGEMENT_HEADER);
  const users = [];
  const seen = {};

  for (let i = 1; i < values.length; i++) {
    const userName = values[i][0];
    if (!userName || seen[userName]) continue;

    seen[userName] = true;
    const policy = pricingPolicy_(values[i][policyCol]);
    users.push({
      userName,
      pricingPolicy: policy,
      excluded: couponCol >= 0 && String(values[i][couponCol] || "").trim() === COUPON_EXCLUDED,
      // 新料金は入金を対応表（料金区分.js）で回数に換算するので1回単価は使わない。
      // ここでは不足分の請求に使う単発料金を入れておく。旧料金は利用者マスタE列（空なら7,500円）。
      unitPrice: policy === NEW_PRICING ? NEW_PRICING_SHORTAGE_UNIT_PRICE : Number(values[i][4]) || DEFAULT_REHAB_UNIT_PRICE
    });
  }

  return users;
}

function getUserPaymentMap_(nyushukkinSheet, baselineMap) {
  const values = nyushukkinSheet.getDataRange().getValues();
  const map = {};

  for (let i = 1; i < values.length; i++) {
    const tradeDate = values[i][0];
    const inAmount = Number(values[i][2]) || 0;
    const userName = values[i][6];
    const status = values[i][7];

    if (!isOnOrAfterCouponStart_(tradeDate)) continue;
    if (!userName || inAmount <= 0 || status !== "照合済") continue;
    if (!isAfterCouponBaseline_(tradeDate, baselineMap, userName)) continue;

    // 利用者マスタでは「平岩　昭子」、訪問実績では「平岩昭子」のように空白の有無が違うことがあるので、
    // 空白を除いた名前で突き合わせる（空白のない名前はそのまま）。
    const userKey = normalizeName_(userName);
    if (!map[userKey]) {
      map[userKey] = {
        total: 0,
        lastDate: "",
        lastAmount: "",
        monthly: {},
        events: []
      };
    }

    const entry = map[userKey];
    entry.total += inAmount;
    entry.events.push({ date: tradeDate, amount: inAmount });
    const ymKey = getCouponMonthKey_(tradeDate);
    if (ymKey) {
      if (!entry.monthly[ymKey]) entry.monthly[ymKey] = { amount: 0, events: [] };
      entry.monthly[ymKey].amount += inAmount;
      entry.monthly[ymKey].events.push({ date: tradeDate, amount: inAmount });
    }
    if (isLaterCouponDate_(tradeDate, entry.lastDate)) {
      entry.lastDate = tradeDate;
      entry.lastAmount = inAmount;
    }
  }

  return map;
}

function isLaterCouponDate_(candidateValue, currentValue) {
  const candidateDate = parseDateForCoupon_(candidateValue);
  const currentDate = parseDateForCoupon_(currentValue);

  if (!candidateDate) return false;
  if (!currentDate) return true;

  return candidateDate.getTime() > currentDate.getTime();
}

function getUserUsageMap_(visitSheet, baselineMap) {
  const values = visitSheet.getDataRange().getValues();
  const map = {};
  const seenVisitKeys = {};

  for (let i = 1; i < values.length; i++) {
    const visitDate = getCouponVisitDate_(values[i]);
    const type = values[i][1];
    const userName = values[i][3];

    if (!visitDate || !isOnOrAfterCouponStart_(visitDate)) continue;
    if (type !== "終了") continue;
    if (!userName || isAmbiguousUserName_(userName) || userName === "不明") continue;
    if (!isAfterCouponBaseline_(visitDate, baselineMap, userName)) continue;

    const userKey = normalizeName_(userName);
    const visitKey = userKey + "|" + getCouponDateKey_(visitDate);
    if (seenVisitKeys[visitKey]) continue;
    seenVisitKeys[visitKey] = true;

    if (!map[userKey]) {
      map[userKey] = {
        total: 0,
        monthly: {}
      };
    }
    map[userKey].total += 1;

    const ymKey = getCouponMonthKey_(visitDate);
    if (ymKey) {
      if (!map[userKey].monthly[ymKey]) map[userKey].monthly[ymKey] = 0;
      map[userKey].monthly[ymKey] += 1;
    }
  }

  return map;
}

// 給与確定（前月分の明細を作るとき）に、回数券の基準日を前月末日へ繰り上げる。
// 前月の訪問は給与チェックで人の目を通っているので、ここで残数を固める。入金のたびに
// 繰り上げると、入金日より前の訪問があとから登録されたときに基準日より前になって数え
// られなくなるため、締めは月に1回にする。
// 新しい基準残数 = 今の基準残数 + 基準日より後〜前月末の入金回数 − 同じ期間の利用回数。
// 回数券基準は上書きせず行を追加する（履歴を残す。利用者ごとに最後の行を基準として使う）。
// 基準がまだない利用者（管理者が最初の基準を置く）、回数券対象外、テスト利用者は繰り上げない。
function rollCouponBaselinesToMonthEnd_(ss, ym) {
  const result = { updatedCount: 0, items: [], skipped: [], problems: [] };
  const userSheet = ss.getSheetByName(USER_MASTER_SHEET_NAME);
  const nyushukkinSheet = ss.getSheetByName("入出金明細");
  const visitSheet = ss.getSheetByName(VISIT_RESULT_SHEET_NAME);
  const baselineSheet = ss.getSheetByName(COUPON_BASELINE_SHEET_NAME);
  const monthEnd = couponMonthEndDate_(ym);
  if (!userSheet || !nyushukkinSheet || !visitSheet || !baselineSheet || !monthEnd) return result;

  const users = getCouponUsers_(userSheet).filter(user => !user.excluded && !isTestUserName_(user.userName));
  const baselineMap = getCouponBaselineMap_(ss);
  const paymentEventMap = getCouponPaymentEventsByUser_(nyushukkinSheet);
  validateNewCouponPayments_(users, paymentEventMap);
  const usageEventMap = getCouponUsageEventsByUser_(visitSheet);
  const rows = [];

  users.forEach(user => {
    const userKey = normalizeName_(user.userName);
    const isNewPricing = user.pricingPolicy === NEW_PRICING;
    const baseline = baselineMap[userKey];
    const baselineDate = baseline ? parseDateForCoupon_(baseline.baselineDate) : null;
    // 旧料金で基準がない利用者は管理者が最初の基準を置く（繰り上げない）。
    // 新料金の利用者は全履歴がシステムにあるので、基準がなければ開始から数えて最初の基準行を作る。
    if (!baselineDate && !isNewPricing) {
      result.skipped.push(user.userName + "（基準未設定）");
      return;
    }
    if (baselineDate && baselineDate.getTime() >= monthEnd.getTime()) return;

    const unitPrice = user.unitPrice || DEFAULT_REHAB_UNIT_PRICE;
    const payments = (paymentEventMap[userKey] || [])
      .filter(payment => isCouponEventAfterBaselineThroughDate_(payment.date, baselineDate, monthEnd));
    const paidCount = couponPaidCount_(user, unitPrice, payments);
    const usedCount = (usageEventMap[userKey] || [])
      .filter(usage => isCouponEventAfterBaselineThroughDate_(usage.date, baselineDate, monthEnd))
      .length;
    // 入金も利用もまだない新料金の利用者には、空の基準行を作らない。
    if (!baselineDate && !payments.length && !usedCount) return;
    const newBalance = (baseline ? Number(baseline.baselineBalance) || 0 : 0) + paidCount - usedCount;
    const memo =
      monthEnd.getFullYear() + "年" + (monthEnd.getMonth() + 1) + "月分の給与確定時に繰り上げ。" +
      formatCouponShortDateText_(monthEnd) + "時点 残数" + newBalance + "回" +
      (baselineDate
        ? "（前の基準日" + formatCouponShortDateText_(baselineDate) + "より後の入金" + paidCount + "回・利用" + usedCount + "回を反映）"
        : "（" + NEW_PRICING_UNIT_LABEL + "。開始からの入金" + paidCount + "回・利用" + usedCount + "回を反映）");

    rows.push([user.userName, formatCouponDateText_(monthEnd), newBalance, memo]);
    result.items.push({ userName: user.userName, baselineDate: formatCouponDateText_(monthEnd), baselineBalance: newBalance });
  });

  if (rows.length) {
    baselineSheet.getRange(baselineSheet.getLastRow() + 1, 1, rows.length, rows[0].length).setValues(rows);
    result.updatedCount = rows.length;
  }

  return result;
}

// 給与確定の処理から呼ぶ。繰り上げや再計算に失敗しても明細作成は止めず、確認事項として返す。
function rollCouponBaselinesForPayroll_(ss, ym) {
  let result;
  try {
    result = rollCouponBaselinesToMonthEnd_(ss, ym);
  } catch (error) {
    return { updatedCount: 0, items: [], skipped: [], problems: ["回数券基準の繰り上げに失敗：" + error.message] };
  }
  if (result.updatedCount) {
    try {
      updateCouponManagement();
    } catch (error) {
      result.problems.push("回数券管理の再計算に失敗：" + error.message + "。「回数券を更新」を実行してください。");
    }
  }
  return result;
}

function formatCouponBaselineRolloverText_(result) {
  if (!result) return "";
  const lines = [];
  if (result.updatedCount) {
    lines.push(
      "回数券の基準日を" + result.items[0].baselineDate + "へ繰り上げ：" +
      result.items.map(item => item.userName + " 残数" + item.baselineBalance + "回").join("、")
    );
  }
  if (result.skipped && result.skipped.length) {
    lines.push("回数券の基準日を繰り上げていない利用者：" + result.skipped.join("、"));
  }
  return lines.join("\n");
}

// "2026-11" → 2026/11/30
function couponMonthEndDate_(ym) {
  const match = String(ym || "").match(/^(\d{4})-(\d{1,2})$/);
  if (!match) return null;
  return new Date(Number(match[1]), Number(match[2]), 0);
}

// 同じ利用者の行が複数あるときは、いちばん下の行（最新の繰り上げ）を基準にする。
function getCouponBaselineMap_(ss) {
  const sheet = ensureCouponBaselineSheet_(ss);
  const values = sheet.getDataRange().getValues();
  const map = {};

  for (let i = 1; i < values.length; i++) {
    const userName = String(values[i][0] || "").trim();
    if (!userName) continue;

    map[normalizeName_(userName)] = {
      baselineDate: values[i][1] || "",
      baselineBalance: Number(values[i][2]) || 0,
      memo: values[i][3] || ""
    };
  }

  return map;
}

function ensureCouponBaselineSheet_(ss) {
  const headers = ["利用者名", "基準日", "基準残数", "管理メモ"];
  let sheet = ss.getSheetByName(COUPON_BASELINE_SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(COUPON_BASELINE_SHEET_NAME);
  }

  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);

  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, headers.length)
    .setBackground("#1f2933")
    .setFontColor("#ffffff")
    .setFontWeight("bold");
  sheet.setColumnWidth(1, 140);
  sheet.setColumnWidth(2, 120);
  sheet.setColumnWidth(3, 100);
  sheet.setColumnWidth(4, 360);

  return sheet;
}

function isAfterCouponBaseline_(value, baselineMap, userName) {
  const baseline = baselineMap && baselineMap[normalizeName_(userName)];
  if (!baseline || !baseline.baselineDate) return true;

  const targetDate = parseDateForCoupon_(value);
  const baselineDate = parseDateForCoupon_(baseline.baselineDate);

  if (!targetDate || !baselineDate) return true;
  return targetDate.getTime() > baselineDate.getTime();
}

// 回数券は「訪問した日」で数える。LIFFでは過去の訪問をあとからまとめて登録できるので、
// 受信日時（登録した日）で数えると、同じ日に登録した2回分が1回に見えたり、月をまたいで
// 登録した分が翌月の利用になったりする。訪問実績の日付列（M/d。年は受信日時から補う）を
// 優先し、日付が空の行だけ受信日時で数える。
function getCouponVisitDate_(row) {
  if (!row) return null;
  const receivedDate = parseDateForCoupon_(row[0]);
  const visitDate = parseComparisonDate_(row[4], receivedDate);
  return visitDate || receivedDate;
}

function getCouponDateKey_(value) {
  const date = parseDateForCoupon_(value);
  if (!date) return String(value || "").trim();
  return Utilities.formatDate(date, "Asia/Tokyo", "yyyy-MM-dd");
}

// 入出金明細の取引日は「20260915」のような8桁で入っている。そのまま書くと日付の表示形式の
// セルでは通し番号として扱われ「57372/06/16」のようになるため、日付の文字列にして書く。
function formatCouponDate_(value) {
  const date = parseDateForCoupon_(value);
  return date ? Utilities.formatDate(date, "Asia/Tokyo", "yyyy/MM/dd") : "";
}

function getCouponMonthKey_(value) {
  const date = parseDateForCoupon_(value);
  if (!date) return "";
  return Utilities.formatDate(date, "Asia/Tokyo", "yyyy-MM");
}

function parseDateForCoupon_(value) {
  if (!value) return null;

  if (Object.prototype.toString.call(value) === "[object Date]") {
    return new Date(value.getFullYear(), value.getMonth(), value.getDate());
  }

  const text = String(value).trim();

  if (text.length === 8 && !isNaN(Number(text))) {
    return new Date(
      Number(text.substring(0, 4)),
      Number(text.substring(4, 6)) - 1,
      Number(text.substring(6, 8))
    );
  }

  const normalized = text.replace(/-/g, "/");
  const parts = normalized.split("/");

  if (parts.length >= 3) {
    return new Date(
      Number(parts[0]),
      Number(parts[1]) - 1,
      Number(parts[2])
    );
  }

  return null;
}

function isOnOrAfterCouponStart_(value) {
  const targetDate = parseDateForCoupon_(value);
  const startDate = parseDateForCoupon_(COUPON_START_DATE_TEXT);

  if (!targetDate || !startDate) return false;

  return targetDate.getTime() >= startDate.getTime();
}

function getExistingCouponMemoMap_(couponSheet) {
  const values = couponSheet.getDataRange().getValues();
  const map = {};
  const headerMap = getHeaderColumnMap_(couponSheet);
  const userNameCol = getColumnIndex_(headerMap, ["利用者名"], 0);
  const unitPriceCol = getColumnIndex_(headerMap, ["1回単価"], 5);
  const memoCol = getColumnIndex_(headerMap, ["メモ"], 7);

  for (let i = 1; i < values.length; i++) {
    const userName = values[i][userNameCol];
    if (!userName) continue;

    map[normalizeName_(userName)] = {
      unitPrice: Number(values[i][unitPriceCol]) || DEFAULT_REHAB_UNIT_PRICE,
      memo: values[i][memoCol] || ""
    };
  }

  return map;
}

function runCouponAll() {
  importGmoNyushukkinFromPaste();
}

// 「GMO入出金CSV貼付」の取込・照合をせずに、入出金明細と訪問実績から回数券管理だけを計算し直す。
// 入出金明細へ手で入金を入れたあとに使う（「🎫 回数券を更新」はCSV貼付シートの取込も行う）。
function recalculateCouponManagement() {
  updateCouponManagement();
  const report = buildCouponUpdateReport_(SpreadsheetApp.getActiveSpreadsheet());
  SpreadsheetApp.getUi().alert("回数券管理を計算し直しました。" + formatCouponUpdateReportMessage_(report));
}

/**
 * 練習用のテスト利用者を、担当利用者がいないスタッフと内田宗一郎に追加する
 */
function addTestUserForAllStaff() {
  const enabled = String(PropertiesService.getScriptProperties().getProperty("ENABLE_TEST_USER_SEEDING") || "").trim();
  if (enabled !== "true") {
    SpreadsheetApp.getUi().alert("テスト利用者の自動追加は現在無効です。必要な場合のみ、Script Propertiesで ENABLE_TEST_USER_SEEDING=true を設定してから実行してください。");
    return;
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const staffSheet = ss.getSheetByName(STAFF_SHEET_NAME);
  const staffUserSheet = ss.getSheetByName(STAFF_USER_MASTER_SHEET_NAME);

  if (!staffSheet || !staffUserSheet) {
    SpreadsheetApp.getUi().alert("スタッフマスタ、またはスタッフ利用者マスタがありません。");
    return;
  }

  const staffValues = staffSheet.getDataRange().getValues();
  const staffCols = getStaffMasterColumnMap_(staffSheet);
  const staffUserValues = staffUserSheet.getDataRange().getValues();
  const existing = {};
  const hasRealUser = {};
  const rows = [];

  for (let i = 1; i < staffUserValues.length; i++) {
    const staffName = staffUserValues[i][0];
    const userName = staffUserValues[i][1];
    const key = normalizeName_(staffName) + "|" + normalizeName_(userName);
    existing[key] = true;

    if (staffName && userName && !isTestUserName_(userName)) {
      hasRealUser[normalizeName_(staffName)] = true;
    }
  }

  for (let i = 1; i < staffValues.length; i++) {
    const staffName = String(staffValues[i][staffCols.name] || "").trim();
    if (!staffName) continue;

    const staffKey = normalizeName_(staffName);
    if (hasRealUser[staffKey] && staffKey !== normalizeName_("内田宗一郎")) continue;

    const key = normalizeName_(staffName) + "|" + normalizeName_(TEST_USER_NAME);
    if (existing[key]) continue;

    rows.push([
      staffName,
      TEST_USER_NAME,
      TEST_USER_NAME
    ]);
    existing[key] = true;
  }

  if (rows.length > 0) {
    staffUserSheet
      .getRange(staffUserSheet.getLastRow() + 1, 1, rows.length, rows[0].length)
      .setValues(rows);
  }

  updateLiffDisplayMaster(true);
  SpreadsheetApp.getUi().alert("担当利用者がいないスタッフと内田宗一郎へテスト利用者を追加しました。追加：" + rows.length + "件");
}

/**
 * LIFF起動時に読む軽量マスタを作成・更新する
 */
function updateLiffDisplayMaster(suppressAlert, targetSs) {
  // フォーム送信トリガーでは「開いているシート」がフォームの回答シートになるため、本体シートを引数で受け取る。
  const ss = targetSs || SpreadsheetApp.getActiveSpreadsheet();
  const staffSheet = ss.getSheetByName(STAFF_SHEET_NAME);
  const staffUserSheet = ss.getSheetByName(STAFF_USER_MASTER_SHEET_NAME);

  if (!staffSheet || !staffUserSheet) {
    const message = "スタッフマスタ、またはスタッフ利用者マスタがありません。";
    // 自動処理からは画面を出せないので、原因が分かるエラーとして返す。
    if (suppressAlert) throw new Error("LIFF表示用マスタの更新：" + message);
    SpreadsheetApp.getUi().alert(message);
    return;
  }

  ensureUserStatusColumn_(ss);
  ensureUserMasterBaseColumns_(ss.getSheetByName(USER_MASTER_SHEET_NAME));
  ensureStaffMasterHeaders_(staffSheet);
  ensureStaffUserMasterSheet_(ss);
  ensureImportantInfoMasterSheet_(ss);
  const usersByStaff = buildLiffUsersByStaffMap_(ss, staffUserSheet);
  const staffResourcesByName = getStaffResourceMap_(staffSheet);
  const importantInfo = getImportantInfoLinks_(ss);
  const staffValues = staffSheet.getDataRange().getValues();
  const cols = getStaffMasterColumnMap_(staffSheet);
  const now = new Date();
  const rows = [];
  const initDataMap = {};

  for (let i = 1; i < staffValues.length; i++) {
    const staffName = String(staffValues[i][cols.name] || "").trim();
    const liffLineUserId = isStaffLineLinkPending_(staffValues[i], cols)
      ? ""
      : String(staffValues[i][cols.liffLineUserId] || "").trim();

    if (!staffName) continue;

    const displayUsers = usersByStaff[normalizeName_(staffName)] || [];
    const staffResources = staffResourcesByName[normalizeName_(staffName)] || {};

    rows.push([
      liffLineUserId,
      staffName,
      displayUsers.map(user => user.name).join("\n"),
      staffResources.staffFolderUrl || "",
      JSON.stringify(displayUsers),
      now
    ]);

    if (liffLineUserId) {
      initDataMap[liffLineUserId] = {
        staffName: staffName,
        staffResources: staffResources,
        importantInfo: importantInfo,
        users: displayUsers
      };
    }
  }

  const sheet = ss.getSheetByName(LIFF_DISPLAY_MASTER_SHEET_NAME) ||
    ss.insertSheet(LIFF_DISPLAY_MASTER_SHEET_NAME);
  const headers = [
    "LIFF用LINEユーザーID",
    "スタッフ名",
    "利用者一覧",
    LIFF_STAFF_FOLDER_LINK_HEADER,
    "利用者リンクJSON",
    "更新日時"
  ];

  sheet.clear();
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  sheet.getRange(1, 1, 1, headers.length).setNote(
    "自動生成・手入力不要。スタッフマスタ、利用者マスタ、スタッフ利用者マスタを変更後、LIFF表示用マスタを更新してください。予定・実績・回数券・利用者の閲覧許可はこのシートでは管理しません。"
  );

  if (rows.length > 0) {
    sheet.getRange(2, 1, rows.length, headers.length).setValues(rows);
  }

  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, headers.length)
    .setBackground("#1f2933")
    .setFontColor("#ffffff")
    .setFontWeight("bold");
  sheet.getRange(1, 1, Math.max(sheet.getLastRow(), 1), headers.length).setWrap(true);
  sheet.setColumnWidth(1, 250);
  sheet.setColumnWidth(2, 140);
  sheet.setColumnWidth(3, 280);
  sheet.setColumnWidth(4, 260);
  sheet.setColumnWidth(5, 360);
  sheet.setColumnWidth(6, 150);
  saveLiffDisplayMasterProperties_(initDataMap);

  if (!suppressAlert) {
    SpreadsheetApp.getUi().alert("LIFF表示用マスタを更新しました。スタッフ：" + rows.length + "件");
  }
}

function setupUserStatusColumn() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const result = ensureUserStatusColumn_(ss);
  SpreadsheetApp.getUi().alert(result.message);
}

function ensureUserStatusColumn_(ss) {
  const sheet = ss.getSheetByName("利用者マスタ");
  if (!sheet) {
    return {
      ok: false,
      message: "利用者マスタシートがありません。"
    };
  }

  if (sheet.getLastRow() < 1) {
    sheet.getRange(1, 1).setValue("利用者名");
  }

  const headerMap = getHeaderColumnMap_(sheet);
  let statusCol = getColumnIndex_(headerMap, ["状態", "ステータス", "利用状態"], -1);
  const lastRow = Math.max(sheet.getLastRow(), 2);

  if (statusCol < 0) {
    statusCol = sheet.getLastColumn();
    sheet.getRange(1, statusCol + 1).setValue("状態");
    sheet.getRange(2, statusCol + 1, lastRow - 1, 1).setValue("利用中");
  }

  const rule = SpreadsheetApp.newDataValidation()
    .requireValueInList(["利用中", "終了", "休止"], true)
    .setAllowInvalid(true)
    .build();

  sheet.getRange(2, statusCol + 1, Math.max(sheet.getMaxRows() - 1, 1), 1).setDataValidation(rule);
  sheet.setColumnWidth(statusCol + 1, 100);
  sheet.getRange(1, statusCol + 1)
    .setBackground("#1f2933")
    .setFontColor("#ffffff")
    .setFontWeight("bold");

  return {
    ok: true,
    message: "利用者マスタに状態列を設定しました。利用中・終了・休止を選べます。"
  };
}

function getLiffDisplayMasterCacheVersion_() {
  return PropertiesService
    .getScriptProperties()
    .getProperty("LIFF_DISPLAY_MASTER_CACHE_VERSION") || "1";
}

function buildUsersByStaffMap_(ss, staffUserSheet) {
  const values = staffUserSheet.getDataRange().getValues();
  const activeUserMap = getActiveUserMap_(ss);
  const map = {};
  const seen = {};

  for (let i = 1; i < values.length; i++) {
    const staffName = String(values[i][0] || "").trim();
    const userName = String(values[i][1] || "").trim();
    const staffKey = normalizeName_(staffName);
    const userKey = normalizeName_(userName);

    if (!staffKey || !userName) continue;
    if (!isActiveUserForLiffDisplay_(activeUserMap, userName)) continue;
    if (!map[staffKey]) map[staffKey] = [];
    if (!seen[staffKey]) seen[staffKey] = {};
    if (seen[staffKey][userKey]) continue;

    seen[staffKey][userKey] = true;
    map[staffKey].push(userName);
  }

  Object.keys(map).forEach(staffKey => {
    map[staffKey].sort((a, b) => a.localeCompare(b, "ja"));
  });

  return map;
}

function buildLiffUsersByStaffMap_(ss, staffUserSheet) {
  const values = staffUserSheet.getDataRange().getValues();
  const activeUserMap = getActiveUserMap_(ss);
  const userResourceMap = getUserResourceMap_(ss);
  const headerMap = getHeaderColumnMap_(staffUserSheet);
  const staffNameCol = getColumnIndex_(headerMap, ["スタッフ名", "氏名"], 0);
  const userNameCol = getColumnIndex_(headerMap, ["利用者名", "利用者", "氏名"], 1);
  const relationChartUrlCol = getColumnIndex_(headerMap, [STAFF_USER_CHART_URL_HEADER], -1);
  const map = {};
  const seen = {};

  for (let i = 1; i < values.length; i++) {
    const row = values[i];
    const staffName = String(row[staffNameCol] || "").trim();
    const userName = String(row[userNameCol] || "").trim();
    const staffKey = normalizeName_(staffName);
    const userKey = normalizeName_(userName);

    if (!staffKey || !userName) continue;
    if (!isActiveUserForLiffDisplay_(activeUserMap, userName)) continue;
    if (!map[staffKey]) map[staffKey] = [];
    if (!seen[staffKey]) seen[staffKey] = {};
    if (seen[staffKey][userKey]) continue;

    const userResources = userResourceMap[userKey] || {};
    const relationChartUrl = relationChartUrlCol >= 0
      ? normalizeResourceUrl_(row[relationChartUrlCol])
      : "";

    seen[staffKey][userKey] = true;
    map[staffKey].push({
      name: userResources.name || userName,
      chartUrl: relationChartUrl || userResources.chartUrl || "",
      userFolderUrl: userResources.userFolderUrl || ""
    });
  }

  Object.keys(map).forEach(staffKey => {
    map[staffKey].sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "ja"));
  });

  return map;
}

function getStaffResourceMap_(staffSheet) {
  if (!staffSheet || staffSheet.getLastRow() < 2) return {};

  const cols = getStaffMasterColumnMap_(staffSheet);
  const values = staffSheet.getRange(2, 1, staffSheet.getLastRow() - 1, staffSheet.getLastColumn()).getValues();
  const map = {};

  values.forEach(row => {
    const staffName = String(row[cols.name] || "").trim();
    if (!staffName) return;

    const folderUrl = buildDriveFolderUrlFromId_(cols.payrollFolderId >= 0 ? row[cols.payrollFolderId] : "");
    map[normalizeName_(staffName)] = {
      staffFolderUrl: folderUrl
    };
  });

  return map;
}

function buildDriveFolderUrlFromId_(folderIdOrUrl) {
  const value = String(folderIdOrUrl || "").trim();
  if (!value) return "";
  if (/^https?:\/\//i.test(value)) return normalizeResourceUrl_(value);
  return "https://drive.google.com/drive/folders/" + encodeURIComponent(value);
}

function getUserResourceMap_(ss, readOnly) {
  // Screens only read links, which rarely change: serve them from a 5-minute cache.
  if (readOnly) return cachedRead_("userResources", () => readUserResourceMap_(ss, true));
  return readUserResourceMap_(ss, false);
}

function readUserResourceMap_(ss, readOnly) {
  const sheet = ss.getSheetByName(USER_MASTER_SHEET_NAME);
  if (!sheet) return {};

  if (!readOnly) ensureUserMasterBaseColumns_(sheet);

  const all = sheet.getDataRange().getValues();
  if (all.length < 2) return {};
  const headerMap = buildHeaderColumnMap_(all[0]);
  const nameCol = getColumnIndex_(headerMap, ["利用者名", "氏名", "名前"], 0);
  const chartUrlCol = getColumnIndex_(headerMap, [USER_CHART_URL_HEADER], -1);
  const userFolderUrlCol = getColumnIndex_(headerMap, [USER_FOLDER_URL_HEADER], -1);
  const basicInfoUrlCol = getColumnIndex_(headerMap, [USER_BASIC_INFO_URL_HEADER], -1);
  const values = all.slice(1);
  const map = {};

  values.forEach(row => {
    const userName = String(row[nameCol] || "").trim();
    if (!userName) return;

    map[normalizeName_(userName)] = {
      name: userName,
      chartUrl: chartUrlCol >= 0 ? normalizeResourceUrl_(row[chartUrlCol]) : "",
      userFolderUrl: userFolderUrlCol >= 0 ? normalizeResourceUrl_(row[userFolderUrlCol]) : "",
      basicInfoUrl: basicInfoUrlCol >= 0 ? normalizeResourceUrl_(row[basicInfoUrlCol]) : ""
    };
  });

  return map;
}

function normalizeResourceUrl_(value) {
  const url = String(value || "").trim();
  return /^https?:\/\//i.test(url) ? url : "";
}

function getImportantInfoLinks_(ss) {
  const sheet = ss.getSheetByName(IMPORTANT_INFO_MASTER_SHEET_NAME);

  if (!sheet || sheet.getLastRow() < 2) {
    return {};
  }

  const headerMap = getHeaderColumnMap_(sheet);
  const pdfUrlCol = getColumnIndex_(headerMap, [IMPORTANT_PDF_URL_HEADER, "PDF URL"], -1);
  const videoUrlCol = getColumnIndex_(headerMap, [IMPORTANT_VIDEO_URL_HEADER, "動画URL"], -1);
  const formUrlCol = getColumnIndex_(headerMap, [IMPORTANT_CONSENT_FORM_URL_HEADER, "同意フォームURL"], -1);
  const row = sheet.getRange(2, 1, 1, sheet.getLastColumn()).getValues()[0];

  return {
    pdfUrl: pdfUrlCol >= 0 ? normalizeResourceUrl_(row[pdfUrlCol]) : "",
    videoUrl: videoUrlCol >= 0 ? normalizeResourceUrl_(row[videoUrlCol]) : "",
    consentFormUrl: formUrlCol >= 0 ? normalizeResourceUrl_(row[formUrlCol]) : ""
  };
}

function setupImportantInfoMasterSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ensureImportantInfoMasterSheet_(ss);

  SpreadsheetApp.getUi().alert(
    "重要事項説明マスタを整えました。\n" +
    "2行目に、PDF・説明動画・同意フォームのURLを入力してください。\n" +
    "入力後は「LIFF表示用マスタを更新」を実行するとLIFFへ反映されます。"
  );

  return sheet;
}

function ensureImportantInfoMasterSheet_(ss) {
  const sheet = ss.getSheetByName(IMPORTANT_INFO_MASTER_SHEET_NAME) ||
    ss.insertSheet(IMPORTANT_INFO_MASTER_SHEET_NAME);
  const headers = [
    IMPORTANT_PDF_URL_HEADER,
    IMPORTANT_VIDEO_URL_HEADER,
    IMPORTANT_CONSENT_FORM_URL_HEADER,
    "メモ",
    "更新日時"
  ];

  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  if (sheet.getLastRow() < 2) {
    sheet.getRange(2, 1, 1, headers.length).setValues([["", "", "", "", new Date()]]);
  } else {
    const timestampCell = sheet.getRange(2, headers.length);
    if (!timestampCell.getValue()) timestampCell.setValue(new Date());
  }

  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, headers.length)
    .setBackground("#1f2933")
    .setFontColor("#ffffff")
    .setFontWeight("bold");
  sheet.getRange(1, 1, Math.max(sheet.getLastRow(), 1), headers.length).setWrap(true);
  sheet.setColumnWidth(1, 280);
  sheet.setColumnWidth(2, 260);
  sheet.setColumnWidth(3, 260);
  sheet.setColumnWidth(4, 260);
  sheet.setColumnWidth(5, 150);

  return sheet;
}

function parseLiffUserLinksJson_(value, fallbackText) {
  const text = String(value || "").trim();
  if (text) {
    try {
      const parsed = JSON.parse(text);
      if (Array.isArray(parsed)) {
        return parsed
          .map(item => {
            if (typeof item === "string") {
              return { name: item };
            }
            return {
              name: String(item && item.name || "").trim(),
              chartUrl: normalizeResourceUrl_(item && item.chartUrl),
              userFolderUrl: normalizeResourceUrl_(item && item.userFolderUrl)
            };
          })
          .filter(item => item.name);
      }
    } catch (error) {
      // 古い表示用マスタや手入力があっても、利用者一覧テキストに戻せるようにする。
    }
  }

  return String(fallbackText || "")
    .split(/\n/)
    .map(name => String(name || "").trim())
    .filter(Boolean)
    .map(name => ({ name }));
}

function getActiveUserMap_(ss) {
  const sheet = ss.getSheetByName("利用者マスタ");
  if (!sheet || sheet.getLastRow() < 2) return null;

  const headerMap = getHeaderColumnMap_(sheet);
  const nameCol = getColumnIndex_(headerMap, ["利用者名", "氏名", "名前"], 0);
  const statusCol = getColumnIndex_(headerMap, ["状態", "ステータス", "利用状態"], -1);

  if (statusCol < 0) return null;

  const values = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
  const map = {};

  values.forEach(row => {
    const userName = String(row[nameCol] || "").trim();
    if (!userName) return;

    map[normalizeName_(userName)] = isActiveUserStatus_(row[statusCol]);
  });

  return map;
}

function isActiveUserForLiffDisplay_(activeUserMap, userName) {
  if (isTestUserName_(userName)) return true;
  if (!activeUserMap) return true;

  const key = normalizeName_(userName);
  if (activeUserMap[key] === undefined) return true;

  return activeUserMap[key];
}

function isActiveUserStatus_(status) {
  const text = normalizeName_(status);
  if (!text) return true;

  return !/終了|利用終了|停止|中止|休止|介入終了|退会/.test(text);
}

/**
 * 訪問予定と訪問実績を1枚の照合シートにまとめる
 */
function updateScheduleVisitComparison() {
  const result = updateScheduleVisitComparisonCore_(SpreadsheetApp.getActiveSpreadsheet());
  payrollAlert_(result.message);
}

function updateScheduleVisitComparisonCore_(ss) {
  const scheduleSheet = ss.getSheetByName(SCHEDULE_SHEET_NAME);
  const visitSheet = ss.getSheetByName(VISIT_RESULT_SHEET_NAME);

  if (!scheduleSheet || !visitSheet) {
    return { success: false, message: "訪問予定シート、または訪問実績シートがありません。" };
  }

  const rows = buildScheduleVisitComparisonItems_(scheduleSheet, visitSheet)
    .sort((a, b) => {
      const dateDiff = b.date.getTime() - a.date.getTime();
      if (dateDiff !== 0) return dateDiff;

      const staffDiff = a.staffName.localeCompare(b.staffName, "ja");
      if (staffDiff !== 0) return staffDiff;

      return a.userName.localeCompare(b.userName, "ja");
    })
    .map(item => {
      const status = getScheduleVisitStatus_(item);
      const note = getScheduleVisitNote_(item);

      return [
        Utilities.formatDate(item.date, "Asia/Tokyo", "yyyy/MM/dd"),
        getJapaneseWeekday_(item.date),
        item.userName,
        item.staffName,
        item.planned ? "予定あり" : "",
        item.startTimes.join("、"),
        item.endTimes.join("、"),
        status,
        item.scheduleRegisteredAts.join("、"),
        item.visitRegisteredAts.join("、"),
        note
      ];
    });

  const sheet = ss.getSheetByName(SCHEDULE_VISIT_COMPARISON_SHEET_NAME) ||
    ss.insertSheet(SCHEDULE_VISIT_COMPARISON_SHEET_NAME);
  const headers = [
    "日付",
    "曜日",
    "利用者",
    "担当スタッフ",
    "予定",
    "開始実績",
    "終了実績",
    "判定",
    "予定登録日時",
    "実績登録日時",
    "備考"
  ];

  sheet.clear();
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);

  if (rows.length > 0) {
    sheet.getRange(2, 1, rows.length, headers.length).setValues(rows);
  }

  formatScheduleVisitComparisonSheet_(sheet, headers.length);
  return { success: true, count: rows.length, message: "予定・実績照合シートを更新しました。件数：" + rows.length + "件" };
}

// 日付・スタッフ・利用者ごとに予定と開始/終了実績を突き合わせた一覧（テスト利用者・キャンセル予定は除く）。
function buildScheduleVisitComparisonItems_(scheduleSheet, visitSheet) {
  const comparisonMap = {};
  collectScheduleComparisonRows_(scheduleSheet, comparisonMap);
  collectVisitComparisonRows_(visitSheet, comparisonMap);
  return Object.keys(comparisonMap).map(key => comparisonMap[key]);
}

function collectScheduleComparisonRows_(sheet, comparisonMap) {
  if (!sheet || sheet.getLastRow() < 2) return;

  const values = sheet.getRange(2, 1, sheet.getLastRow() - 1, Math.min(sheet.getLastColumn(), 11)).getValues();

  values.forEach(row => {
    const registeredAt = row[0];
    const staffName = String(row[1] || "").trim();
    const userName = String(row[2] || "").trim();
    const visitDate = row[3];
    const status = row[8];
    if (!staffName || !userName || !visitDate) return;
    if (isTestUserName_(userName)) return;
    if (isCancelledScheduleStatus_(status)) return;

    const date = parseComparisonDate_(visitDate, registeredAt);
    if (!date) return;

    const item = getScheduleVisitComparisonItem_(comparisonMap, date, staffName, userName);
    item.planned = true;
    addUniqueText_(item.scheduleRegisteredAts, formatComparisonDateTime_(registeredAt));
  });
}

function collectVisitComparisonRows_(sheet, comparisonMap) {
  if (!sheet || sheet.getLastRow() < 2) return;

  const values = sheet.getRange(2, 1, sheet.getLastRow() - 1, Math.min(sheet.getLastColumn(), 8)).getValues();

  values.forEach(row => {
    const registeredAt = row[0];
    const type = String(row[1] || "").trim();
    const staffName = String(row[2] || "").trim();
    const userName = String(row[3] || "").trim();
    const visitDate = row[4];
    const visitTime = row[5];
    if (!staffName || !userName || !visitDate) return;
    if (isTestUserName_(userName)) return;

    const date = parseComparisonDate_(visitDate, registeredAt);
    if (!date) return;

    const item = getScheduleVisitComparisonItem_(comparisonMap, date, staffName, userName);
    const timeText = formatComparisonTime_(visitTime || registeredAt);

    if (type === "開始") {
      addUniqueText_(item.startTimes, timeText);
    } else if (type === "終了") {
      addUniqueText_(item.endTimes, timeText);
    } else {
      addUniqueText_(item.otherVisitTypes, type);
    }

    addUniqueText_(item.visitRegisteredAts, formatComparisonDateTime_(registeredAt));
  });
}

function getScheduleVisitComparisonItem_(comparisonMap, date, staffName, userName) {
  const key = [
    Utilities.formatDate(date, "Asia/Tokyo", "yyyy-MM-dd"),
    normalizeName_(staffName),
    normalizeName_(userName)
  ].join("|");

  if (!comparisonMap[key]) {
    comparisonMap[key] = {
      date: date,
      staffName: staffName,
      userName: userName,
      planned: false,
      startTimes: [],
      endTimes: [],
      otherVisitTypes: [],
      scheduleRegisteredAts: [],
      visitRegisteredAts: []
    };
  }

  return comparisonMap[key];
}

// 当日以降で実績がまだない予定は「予定」。「未実施」は、日が過ぎても実績がないものだけにする。
function getScheduleVisitStatus_(item, now) {
  const base = now || new Date();
  const today = new Date(base.getFullYear(), base.getMonth(), base.getDate());
  const hasStart = item.startTimes.length > 0;
  const hasEnd = item.endTimes.length > 0;
  const hasVisit = hasStart || hasEnd || item.otherVisitTypes.length > 0;

  if (item.planned && hasStart && hasEnd) return "OK";
  if (item.planned && !hasVisit) return item.date.getTime() >= today.getTime() ? "予定" : "未実施";
  if (!item.planned && hasVisit) return "予定外";
  if (item.planned && hasVisit) return "不完全";

  return "";
}

function getScheduleVisitNote_(item) {
  const notes = [];

  if (item.planned && item.startTimes.length > 0 && item.endTimes.length === 0) {
    notes.push("開始のみ");
  }

  if (item.planned && item.startTimes.length === 0 && item.endTimes.length > 0) {
    notes.push("終了のみ");
  }

  if (!item.planned && (item.startTimes.length > 0 || item.endTimes.length > 0)) {
    notes.push("予定にない実績");
  }

  if (item.startTimes.length > 1) {
    notes.push("開始が複数");
  }

  if (item.endTimes.length > 1) {
    notes.push("終了が複数");
  }

  if (item.otherVisitTypes.length > 0) {
    notes.push("開始/終了以外：" + item.otherVisitTypes.join("、"));
  }

  return notes.join("、");
}

function parseComparisonDate_(value, fallbackDate) {
  const hasBase = Object.prototype.toString.call(fallbackDate) === "[object Date]" && !isNaN(fallbackDate.getTime());

  if (Object.prototype.toString.call(value) === "[object Date]" && !isNaN(value.getTime())) {
    const date = new Date(value.getFullYear(), value.getMonth(), value.getDate());
    // Dates are written as "M/d", and Sheets turns that into a date in the year of writing.
    // So a date in the same year as the registration may really belong to the next or previous
    // year. A different year means it was entered with a year (or already adjusted): keep it.
    return hasBase && date.getFullYear() === fallbackDate.getFullYear()
      ? adjustMonthDayYear_(date, fallbackDate)
      : date;
  }

  const text = String(value || "").trim();
  if (!text) return null;

  const ymd = text.match(/^(\d{4})[-\/年](\d{1,2})[-\/月](\d{1,2})日?/);
  if (ymd) {
    return new Date(Number(ymd[1]), Number(ymd[2]) - 1, Number(ymd[3]));
  }

  const md = text.match(/^(\d{1,2})[\/月](\d{1,2})日?/);
  if (md) {
    const base = hasBase ? fallbackDate : new Date();
    return adjustMonthDayYear_(new Date(base.getFullYear(), Number(md[1]) - 1, Number(md[2])), base);
  }

  const date = new Date(text);
  if (!isNaN(date.getTime())) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }

  return null;
}

// "M/d" has no year. Pick the year that puts the date within 4 months before to 8
// months after the base (registration/recorded) date: bookings are made ahead, and
// back-dated records are recent. This keeps a January visit booked in December (or a
// late-December visit recorded in January) from landing a year off.
function adjustMonthDayYear_(date, base) {
  const DAY_MS = 24 * 60 * 60 * 1000;
  if (date.getTime() < base.getTime() - 120 * DAY_MS) date.setFullYear(date.getFullYear() + 1);
  else if (date.getTime() >= base.getTime() + 245 * DAY_MS) date.setFullYear(date.getFullYear() - 1);
  return date;
}

function formatComparisonTime_(value) {
  if (Object.prototype.toString.call(value) === "[object Date]" && !isNaN(value.getTime())) {
    return Utilities.formatDate(value, "Asia/Tokyo", "H:mm");
  }

  const text = String(value || "").trim();
  const match = text.match(/^(\d{1,2}):(\d{2})/);
  if (match) return Number(match[1]) + ":" + match[2];

  return text;
}

function formatComparisonDateTime_(value) {
  if (Object.prototype.toString.call(value) === "[object Date]" && !isNaN(value.getTime())) {
    return Utilities.formatDate(value, "Asia/Tokyo", "yyyy/MM/dd H:mm");
  }

  return String(value || "").trim();
}

function getJapaneseWeekday_(date) {
  return ["日", "月", "火", "水", "木", "金", "土"][date.getDay()];
}

function addUniqueText_(list, value) {
  const text = String(value || "").trim();
  if (text && list.indexOf(text) === -1) {
    list.push(text);
  }
}

function formatScheduleVisitComparisonSheet_(sheet, columnCount) {
  const maxRows = Math.max(sheet.getMaxRows() - 1, 1);
  const statusRange = sheet.getRange(2, 1, maxRows, columnCount);
  const rules = [
    SpreadsheetApp.newConditionalFormatRule()
      .whenFormulaSatisfied('=$H2="OK"')
      .setBackground("#dff6e5")
      .setRanges([statusRange])
      .build(),
    SpreadsheetApp.newConditionalFormatRule()
      .whenFormulaSatisfied('=$H2="予定"')
      .setBackground("#e8f1fb")
      .setRanges([statusRange])
      .build(),
    SpreadsheetApp.newConditionalFormatRule()
      .whenFormulaSatisfied('=$H2="未実施"')
      .setBackground("#fde2e2")
      .setRanges([statusRange])
      .build(),
    SpreadsheetApp.newConditionalFormatRule()
      .whenFormulaSatisfied('=$H2="予定外"')
      .setBackground("#fff1c2")
      .setRanges([statusRange])
      .build(),
    SpreadsheetApp.newConditionalFormatRule()
      .whenFormulaSatisfied('=$H2="不完全"')
      .setBackground("#ffe4c7")
      .setRanges([statusRange])
      .build()
  ];

  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, columnCount)
    .setBackground("#1f2933")
    .setFontColor("#ffffff")
    .setFontWeight("bold");
  sheet.getRange(1, 1, sheet.getMaxRows(), columnCount).setVerticalAlignment("middle");
  sheet.getRange(1, 1, sheet.getMaxRows(), columnCount).setWrap(true);
  sheet.setConditionalFormatRules(rules);

  if (sheet.getFilter()) {
    sheet.getFilter().remove();
  }

  sheet.getRange(1, 1, Math.max(sheet.getLastRow(), 1), columnCount).createFilter();
  sheet.setRowHeight(1, 48);

  const columnWidths = [100, 55, 120, 130, 90, 90, 100, 110, 180, 330, 280];
  columnWidths.slice(0, columnCount).forEach((width, index) => {
    sheet.setColumnWidth(index + 1, width);
  });
  if (columnCount > columnWidths.length) {
    sheet.setColumnWidths(columnWidths.length + 1, columnCount - columnWidths.length, 120);
  }
}

function setupMasterIdColumns() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const result = setupMasterIdColumnsCore_(ss);
  SpreadsheetApp.getUi().alert(result.message);
}

function setupMasterIdColumnsCore_(ss) {
  const staffResult = ensureStaffMasterIds_(ss);
  const userResult = ensureUserMasterIds_(ss);
  const relationResult = ensureStaffUserMasterIds_(ss);
  const referrerResult = ensureReferrerMasterIds_(ss);

  return {
    success: true,
    staffAddedCount: staffResult.addedCount,
    userAddedCount: userResult.addedCount,
    referrerAddedCount: referrerResult.addedCount,
    relationUpdatedCount: relationResult.updatedCount,
    relationSkippedCount: relationResult.skippedCount,
    message:
      "ID列の整備が完了しました。\n" +
      "スタッフID追加：" + staffResult.addedCount + "件\n" +
      "利用者ID追加：" + userResult.addedCount + "件\n" +
      "紹介者ID追加：" + referrerResult.addedCount + "件\n" +
      "スタッフ利用者マスタID反映：" + relationResult.updatedCount + "件\n" +
      "確認が必要：" + relationResult.skippedCount + "件"
  };
}

function ensureStaffMasterIds_(ss) {
  const sheet = ss.getSheetByName(STAFF_SHEET_NAME);
  if (!sheet) return { addedCount: 0 };

  ensureStaffMasterHeaders_(sheet);
  const idCol = ensureHeaderColumn_(sheet, STAFF_ID_HEADER);
  const cols = getStaffMasterColumnMap_(sheet);
  return fillMissingEntityIds_(sheet, idCol, cols.name, "S");
}

function ensureUserMasterIds_(ss) {
  const sheet = ss.getSheetByName(USER_MASTER_SHEET_NAME);
  if (!sheet) return { addedCount: 0 };

  ensureUserMasterBaseColumns_(sheet);
  const idCol = ensureHeaderColumn_(sheet, USER_ID_HEADER);
  const headerMap = getHeaderColumnMap_(sheet);
  const nameCol = getColumnIndex_(headerMap, ["利用者名", "氏名", "名前"], 0);
  return fillMissingEntityIds_(sheet, idCol, nameCol, "U");
}

function fillMissingEntityIds_(sheet, idCol, nameCol, prefix) {
  if (!sheet || sheet.getLastRow() < 2) return { addedCount: 0 };

  const values = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
  const existingIds = {};
  let maxNumber = 0;
  let addedCount = 0;
  const idUpdates = [];

  values.forEach(row => {
    const currentId = String(row[idCol] || "").trim();
    if (!currentId) return;
    existingIds[currentId] = true;

    const match = currentId.match(new RegExp("^" + prefix + "(\\d+)$"));
    if (match) {
      maxNumber = Math.max(maxNumber, Number(match[1]) || 0);
    }
  });

  values.forEach((row, index) => {
    const name = String(row[nameCol] || "").trim();
    const currentId = String(row[idCol] || "").trim();
    if (!name || currentId) return;

    let nextId = "";
    do {
      maxNumber++;
      nextId = prefix + String(maxNumber).padStart(3, "0");
    } while (existingIds[nextId]);

    existingIds[nextId] = true;
    idUpdates.push({ rowNumber: index + 2, column: idCol + 1, value: nextId });
    addedCount++;
  });
  applyCellUpdates_(sheet, idUpdates);

  return { addedCount: addedCount };
}

function ensureStaffUserMasterIds_(ss) {
  const sheet = ss.getSheetByName(STAFF_USER_MASTER_SHEET_NAME);
  if (!sheet || sheet.getLastRow() < 2) return { updatedCount: 0, skippedCount: 0 };

  const staffIdMap = getMasterNameToIdMap_(ss, STAFF_SHEET_NAME, ["スタッフ名", "氏名"], STAFF_ID_HEADER);
  const userIdMap = getMasterNameToIdMap_(ss, USER_MASTER_SHEET_NAME, ["利用者名", "氏名", "名前"], USER_ID_HEADER);
  const staffIdCol = ensureHeaderColumn_(sheet, STAFF_ID_HEADER);
  const userIdCol = ensureHeaderColumn_(sheet, USER_ID_HEADER);
  const headerMap = getHeaderColumnMap_(sheet);
  const staffNameCol = getColumnIndex_(headerMap, ["スタッフ名", "氏名"], 0);
  const userNameCol = getColumnIndex_(headerMap, ["利用者名", "氏名", "名前"], 1);
  const values = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
  let updatedCount = 0;
  let skippedCount = 0;
  const idUpdates = [];

  values.forEach((row, index) => {
    const rowNumber = index + 2;
    const staffName = String(row[staffNameCol] || "").trim();
    const userName = String(row[userNameCol] || "").trim();
    const staffId = staffIdMap[normalizeName_(staffName)] || "";
    const userId = userIdMap[normalizeName_(userName)] || "";
    let updated = false;

    if (staffName && staffId && !String(row[staffIdCol] || "").trim()) {
      idUpdates.push({ rowNumber: rowNumber, column: staffIdCol + 1, value: staffId });
      updated = true;
    }

    if (userName && userId && !String(row[userIdCol] || "").trim()) {
      idUpdates.push({ rowNumber: rowNumber, column: userIdCol + 1, value: userId });
      updated = true;
    }

    if (updated) updatedCount++;
    if ((staffName && !staffId) || (userName && !userId)) skippedCount++;
  });
  applyCellUpdates_(sheet, idUpdates);

  return {
    updatedCount: updatedCount,
    skippedCount: skippedCount
  };
}

function getMasterNameToIdMap_(ss, sheetName, nameHeaders, idHeader) {
  const sheet = ss.getSheetByName(sheetName);
  const map = {};
  if (!sheet || sheet.getLastRow() < 2) return map;

  const headerMap = getHeaderColumnMap_(sheet);
  const nameCol = getColumnIndex_(headerMap, nameHeaders, 0);
  const idCol = getColumnIndex_(headerMap, [idHeader], -1);
  if (idCol < 0) return map;

  const values = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
  values.forEach(row => {
    const name = String(row[nameCol] || "").trim();
    const id = String(row[idCol] || "").trim();
    const key = normalizeName_(name);
    if (key && id && !map[key]) map[key] = id;
  });

  return map;
}

function importUserQuestionnaireToUserMaster() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const result = importUserQuestionnaireToUserMasterCore_(ss);
  SpreadsheetApp.getUi().alert(result.message);
}

function runDataSetupAll() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const result = runDataSetupAllCore_(ss);
  SpreadsheetApp.getUi().alert(result.message);
}

function runDataSetupAllCore_(ss) {
  const messages = [];

  const firstIdResult = setupMasterIdColumnsCore_(ss);
  messages.push(firstIdResult.message);

  const staffImportResult = importStaffQuestionnaireToStaffMasterCore_(ss);
  messages.push(staffImportResult.message);

  const importResult = importUserQuestionnaireToUserMasterCore_(ss);
  messages.push(importResult.message);

  const directorySheet = ensureLineUserDirectorySheet_(ss);
  const directoryUpdatedCount = updateLineUserDirectoryLinksWithoutAlert_(ss, directorySheet);
  messages.push("LINEユーザー一覧の紐づけ候補を更新しました。件数：" + directoryUpdatedCount + "件");

  const lineApplyResult = applyLineUserDirectoryToMastersCore_(ss);
  messages.push(lineApplyResult.message);

  const secondIdResult = setupMasterIdColumnsCore_(ss);
  // 紹介者管理（紹介者マスタ・紹介管理への反映）は2026-10-24に廃止。自動処理からは外し、シートは過去の記録として残す。
  const bankStatusResult = updateStaffBankRegistrationStatus_(ss);
  messages.push(
    "最終ID確認が完了しました。\n" +
    "スタッフID追加：" + secondIdResult.staffAddedCount + "件\n" +
    "利用者ID追加：" + secondIdResult.userAddedCount + "件\n" +
    "スタッフ利用者マスタID反映：" + secondIdResult.relationUpdatedCount + "件\n" +
    "確認が必要：" + secondIdResult.relationSkippedCount + "件\n" +
    "紹介者管理：廃止のため処理なし\n" +
    "振込先登録状況更新：" + bankStatusResult.updatedCount + "件\n" +
    "フォルダ管理：既存のスタッフフォルダIDを保持（自動作成なし）"
  );

  updateLiffDisplayMaster(true);
  messages.push("LIFF表示用マスタを更新しました。");

  return {
    success: true,
    message: "データ整備を一括実行しました。\n\n" + messages.join("\n\n")
  };
}

function importUserQuestionnaireToUserMasterCore_(ss) {
  const sourceSheet = getUserQuestionnaireSourceSheet_();
  const userSheet = ss.getSheetByName(USER_MASTER_SHEET_NAME);

  if (!userSheet) {
    return {
      success: false,
      message: "利用者マスタシートがありません。"
    };
  }

  if (!sourceSheet) {
    return {
      success: false,
      message:
        "利用者アンケートの集計スプレッドシートを開けませんでした。\n" +
        "GAS実行アカウントに閲覧権限があるか確認してください。"
    };
  }

  if (sourceSheet.getLastRow() < 2) {
    return {
      success: true,
      addedCount: 0,
      skippedCount: 0,
      message: "取込対象の利用者アンケート回答はありません。"
    };
  }

  ensureUserMasterBaseColumns_(userSheet);
  const sourceValues = sourceSheet.getDataRange().getValues();
  const sourceHeaderMap = getHeaderColumnMap_(sourceSheet);
  const userHeaderMap = getHeaderColumnMap_(userSheet);
  const nameCol = getColumnIndex_(userHeaderMap, ["利用者名", "氏名", "名前"], 0);
  const existingUsers = getExistingUserNameMap_(userSheet, nameCol);
  const rows = [];
  const skipped = [];
  let lineMatchedCount = 0;

  for (let i = 1; i < sourceValues.length; i++) {
    const sourceRow = sourceValues[i];
    const userName = getQuestionnaireValue_(sourceRow, sourceHeaderMap, [
      "利用者名",
      "氏名",
      "お名前",
      "名前",
      "フルネーム"
    ], 1);

    if (!userName) continue;

    const userKey = normalizeName_(userName);
    if (existingUsers[userKey]) {
      skipped.push(userName);
      continue;
    }

    const row = createBlankUserMasterRow_(userSheet);
    const headerMap = getHeaderColumnMap_(userSheet);

    setRowValueByHeaders_(row, headerMap, ["利用者名", "氏名", "名前"], userName, 0);
    // 新規の利用者はすべて新料金（2026-12-23 決定）。マスタにいる既存の利用者は上で飛ばすので、区分は変わらない。
    setRowValueByHeaders_(row, headerMap, [USER_PRICING_HEADER], NEW_PRICING, -1);
    setRowValueByHeaders_(row, headerMap, ["住所", "ご住所"], getQuestionnaireValue_(sourceRow, sourceHeaderMap, ["住所", "ご住所"], 2), -1);
    setRowValueByHeaders_(row, headerMap, ["電話番号", "電話", "連絡先"], getQuestionnaireValue_(sourceRow, sourceHeaderMap, ["電話番号", "電話", "連絡先"], 3), -1);
    setRowValueByHeaders_(row, headerMap, ["病名もしくは症状", "病名・症状", "症状"], getQuestionnaireValue_(sourceRow, sourceHeaderMap, ["病名もしくは症状", "病名・症状", "症状"], 4), -1);
    setRowValueByHeaders_(row, headerMap, ["紹介者"], getQuestionnaireValue_(sourceRow, sourceHeaderMap, ["紹介者"], 5), -1);
    setRowValueByHeaders_(row, headerMap, ["その他", "備考"], getQuestionnaireValue_(sourceRow, sourceHeaderMap, ["その他", "備考"], 6), -1);

    // Viewer identity is confirmed separately in 利用者LINE連携, never by form name.

    rows.push(row);
    existingUsers[userKey] = true;
  }

  // 値のあるセルだけを書く。空欄まで書くと、その行に入っている計算式（退院からの日数など）が消える。
  const firstRow = nextUserMasterRow_(userSheet, nameCol);
  const lastNewRow = firstRow + rows.length - 1;
  if (lastNewRow > userSheet.getMaxRows()) userSheet.insertRowsAfter(userSheet.getMaxRows(), lastNewRow - userSheet.getMaxRows());
  const updates = [];
  rows.forEach((row, index) => row.forEach((value, col) => {
    if (value !== "") updates.push({ rowNumber: firstRow + index, column: col + 1, value: value });
  }));
  applyCellUpdates_(userSheet, updates);

  const idResult = ensureUserMasterIds_(ss);
  updateLineUserDirectoryLinksWithoutAlert_(ss, ensureLineUserDirectorySheet_(ss));

  return {
    success: true,
    addedCount: rows.length,
    skippedCount: skipped.length,
    lineMatchedCount: lineMatchedCount,
    idAddedCount: idResult.addedCount,
    message:
      "利用者アンケートを利用者マスタへ取り込みました。\n" +
      "追加：" + rows.length + "件\n" +
      "既存のためスキップ：" + skipped.length + "件\n" +
      "LINE連携：利用者・家族のLINEを確認・紐づけから設定してください。\n" +
      "利用者ID追加：" + idResult.addedCount + "件"
  };
}

function ensureUserMasterBaseColumns_(sheet) {
  ensureAnyHeaderColumn_(sheet, ["利用者名", "氏名", "名前"], "利用者名");
  ensureHeaderColumn_(sheet, "住所");
  ensureHeaderColumn_(sheet, "電話番号");
  ensureHeaderColumn_(sheet, "病名もしくは症状");
  ensureHeaderColumn_(sheet, "紹介者");
  ensureHeaderColumn_(sheet, REFERRER_ID_HEADER);
  ensureHeaderColumn_(sheet, "紹介者名");
  ensureHeaderColumn_(sheet, "紹介元種別");
  ensureHeaderColumn_(sheet, "その他");
  ensureUserMasterLineColumns_(sheet);
  ensureHeaderColumn_(sheet, USER_ID_HEADER);
  ensureHeaderColumn_(sheet, USER_CHART_URL_HEADER);
  ensureHeaderColumn_(sheet, USER_FOLDER_URL_HEADER);
  ensureHeaderColumn_(sheet, USER_BASIC_INFO_URL_HEADER);
  ensureHeaderColumn_(sheet, USER_PRICING_HEADER);
}

// 2026-10-24: 紹介者への事務手数料と登録フォームの「紹介者」欄を廃止したため、
// 紹介者管理はフォーム回答後の自動処理と「データ整備を一括実行」から外した。
// 以下の関数は過去データの確認用に残している（メニューには出していない）。
function syncReferralData() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const result = syncReferralDataCore_(ss);
  SpreadsheetApp.getUi().alert(result.message);
}

function syncReferralDataCore_(ss) {
  ensureReferralSheets_(ss);
  const referrerIdResult = ensureReferrerMasterIds_(ss);
  const userResult = syncUserMasterReferralColumns_(ss);
  const referralResult = syncReferralManagementRows_(ss);

  return {
    success: true,
    referrerIdAddedCount: referrerIdResult.addedCount,
    userUpdatedCount: userResult.updatedCount,
    unmatchedCount: userResult.unmatchedCount,
    referralAddedCount: referralResult.addedCount,
    message:
      "紹介者管理を整えました。\n" +
      "紹介者マスタID追加：" + referrerIdResult.addedCount + "件\n" +
      "利用者マスタの紹介者紐づけ更新：" + userResult.updatedCount + "件\n" +
      "紹介者マスタ未登録のため確認が必要：" + userResult.unmatchedCount + "件\n" +
      "紹介管理追加：" + referralResult.addedCount + "件"
  };
}

function ensureReferralSheets_(ss) {
  const referrerSheet = ensureSheetWithHeaders_(ss, REFERRER_MASTER_SHEET_NAME, [
    REFERRER_ID_HEADER,
    "紹介者名",
    "所属",
    "職種",
    "LINE表示名",
    "LINEユーザーID",
    "LIFF用LINEユーザーID",
    "紹介料対象",
    "紹介料支払状況",
    "状態",
    "メモ"
  ]);

  const referralSheet = ensureSheetWithHeaders_(ss, REFERRAL_MANAGEMENT_SHEET_NAME, [
    "紹介日",
    REFERRER_ID_HEADER,
    "紹介者名",
    USER_ID_HEADER,
    "利用者名",
    "紹介元種別",
    "利用開始日",
    "紹介料対象",
    "紹介料支払状況",
    "状態",
    "メモ"
  ]);

  return {
    referrerSheet: referrerSheet,
    referralSheet: referralSheet
  };
}

function ensureSheetWithHeaders_(ss, sheetName, headers) {
  let sheet = ss.getSheetByName(sheetName);

  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  }

  if (sheet.getLastRow() < 1) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  } else {
    headers.forEach(header => ensureHeaderColumn_(sheet, header));
  }

  sheet.setFrozenRows(1);
  return sheet;
}

function ensureReferrerMasterIds_(ss) {
  const sheets = ensureReferralSheets_(ss);
  const sheet = sheets.referrerSheet;
  const idCol = ensureHeaderColumn_(sheet, REFERRER_ID_HEADER);
  const headerMap = getHeaderColumnMap_(sheet);
  const nameCol = getColumnIndex_(headerMap, ["紹介者名", "氏名", "名前"], 1);
  return fillMissingEntityIds_(sheet, idCol, nameCol, "R");
}

function syncUserMasterReferralColumns_(ss) {
  const userSheet = ss.getSheetByName(USER_MASTER_SHEET_NAME);
  if (!userSheet || userSheet.getLastRow() < 2) {
    return { updatedCount: 0, unmatchedCount: 0 };
  }

  ensureUserMasterBaseColumns_(userSheet);
  ensureReferralSheets_(ss);

  const referrerMap = getReferrerNameToIdMap_(ss);
  const headerMap = getHeaderColumnMap_(userSheet);
  const referrerTextCol = getColumnIndex_(headerMap, ["紹介者"], -1);
  const referrerIdCol = getColumnIndex_(headerMap, [REFERRER_ID_HEADER], -1);
  const referrerNameCol = getColumnIndex_(headerMap, ["紹介者名"], -1);
  const referrerTypeCol = getColumnIndex_(headerMap, ["紹介元種別"], -1);
  const values = userSheet.getRange(2, 1, userSheet.getLastRow() - 1, userSheet.getLastColumn()).getValues();
  let updatedCount = 0;
  let unmatchedCount = 0;
  const referralUpdates = [];

  values.forEach((row, index) => {
    const rowNumber = index + 2;
    const rawReferrerName = getReferralNameFromUserRow_(row, referrerTextCol, referrerNameCol);
    if (!rawReferrerName) return;

    const referrer = referrerMap[normalizeName_(rawReferrerName)] || null;
    let updated = false;

    if (referrer) {
      if (referrerIdCol >= 0 && !String(row[referrerIdCol] || "").trim()) {
        referralUpdates.push({ rowNumber: rowNumber, column: referrerIdCol + 1, value: referrer.id });
        updated = true;
      }
      if (referrerNameCol >= 0 && !String(row[referrerNameCol] || "").trim()) {
        referralUpdates.push({ rowNumber: rowNumber, column: referrerNameCol + 1, value: referrer.name });
        updated = true;
      }
      if (referrerTypeCol >= 0 && !String(row[referrerTypeCol] || "").trim()) {
        referralUpdates.push({ rowNumber: rowNumber, column: referrerTypeCol + 1, value: "紹介者マスタ" });
        updated = true;
      }
    } else {
      unmatchedCount++;
      if (referrerNameCol >= 0 && !String(row[referrerNameCol] || "").trim()) {
        referralUpdates.push({ rowNumber: rowNumber, column: referrerNameCol + 1, value: rawReferrerName });
        updated = true;
      }
      if (referrerTypeCol >= 0 && !String(row[referrerTypeCol] || "").trim()) {
        referralUpdates.push({ rowNumber: rowNumber, column: referrerTypeCol + 1, value: "紹介者マスタ未登録" });
        updated = true;
      }
    }

    if (updated) updatedCount++;
  });
  applyCellUpdates_(userSheet, referralUpdates);

  return {
    updatedCount: updatedCount,
    unmatchedCount: unmatchedCount
  };
}

function syncReferralManagementRows_(ss) {
  const userSheet = ss.getSheetByName(USER_MASTER_SHEET_NAME);
  const sheets = ensureReferralSheets_(ss);
  const referralSheet = sheets.referralSheet;

  if (!userSheet || userSheet.getLastRow() < 2) {
    return { addedCount: 0 };
  }

  ensureUserMasterBaseColumns_(userSheet);
  const userHeaderMap = getHeaderColumnMap_(userSheet);
  const referralHeaderMap = getHeaderColumnMap_(referralSheet);
  const existingKeys = getExistingReferralManagementKeys_(referralSheet);
  const referrerTextCol = getColumnIndex_(userHeaderMap, ["紹介者"], -1);
  const referrerIdCol = getColumnIndex_(userHeaderMap, [REFERRER_ID_HEADER], -1);
  const referrerNameCol = getColumnIndex_(userHeaderMap, ["紹介者名"], -1);
  const referrerTypeCol = getColumnIndex_(userHeaderMap, ["紹介元種別"], -1);
  const userIdCol = getColumnIndex_(userHeaderMap, [USER_ID_HEADER], -1);
  const userNameCol = getColumnIndex_(userHeaderMap, ["利用者名", "氏名", "名前"], 0);
  const values = userSheet.getRange(2, 1, userSheet.getLastRow() - 1, userSheet.getLastColumn()).getValues();
  const rows = [];

  values.forEach(row => {
    const userName = String(row[userNameCol] || "").trim();
    const userId = userIdCol >= 0 ? String(row[userIdCol] || "").trim() : "";
    const referrerName = getReferralNameFromUserRow_(row, referrerNameCol, referrerTextCol);
    const referrerId = referrerIdCol >= 0 ? String(row[referrerIdCol] || "").trim() : "";
    if (!userName || !referrerName) return;

    const key = createReferralManagementKey_(userId, userName, referrerId, referrerName);
    if (existingKeys[key]) return;

    const newRow = new Array(referralSheet.getLastColumn()).fill("");
    setRowValueByHeaders_(newRow, referralHeaderMap, ["紹介日"], new Date(), -1);
    setRowValueByHeaders_(newRow, referralHeaderMap, [REFERRER_ID_HEADER], referrerId, -1);
    setRowValueByHeaders_(newRow, referralHeaderMap, ["紹介者名"], referrerName, -1);
    setRowValueByHeaders_(newRow, referralHeaderMap, [USER_ID_HEADER], userId, -1);
    setRowValueByHeaders_(newRow, referralHeaderMap, ["利用者名"], userName, -1);
    setRowValueByHeaders_(newRow, referralHeaderMap, ["紹介元種別"], referrerTypeCol >= 0 ? row[referrerTypeCol] : "", -1);
    setRowValueByHeaders_(newRow, referralHeaderMap, ["紹介料対象"], "確認中", -1);
    setRowValueByHeaders_(newRow, referralHeaderMap, ["紹介料支払状況"], "未処理", -1);
    setRowValueByHeaders_(newRow, referralHeaderMap, ["状態"], referrerId ? "紐づけ済み" : "紹介者確認", -1);
    setRowValueByHeaders_(newRow, referralHeaderMap, ["メモ"], referrerId ? "" : "紹介者マスタに登録後、紹介者IDを確認してください。", -1);
    rows.push(newRow);
    existingKeys[key] = true;
  });

  if (rows.length > 0) {
    referralSheet
      .getRange(referralSheet.getLastRow() + 1, 1, rows.length, rows[0].length)
      .setValues(rows);
  }

  return { addedCount: rows.length };
}

function getReferrerNameToIdMap_(ss) {
  const sheet = ss.getSheetByName(REFERRER_MASTER_SHEET_NAME);
  const map = {};
  if (!sheet || sheet.getLastRow() < 2) return map;

  const headerMap = getHeaderColumnMap_(sheet);
  const idCol = getColumnIndex_(headerMap, [REFERRER_ID_HEADER], 0);
  const nameCol = getColumnIndex_(headerMap, ["紹介者名", "氏名", "名前"], 1);
  const values = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();

  values.forEach(row => {
    const id = String(row[idCol] || "").trim();
    const name = String(row[nameCol] || "").trim();
    const key = normalizeName_(name);
    if (key && id && !map[key]) {
      map[key] = {
        id: id,
        name: name
      };
    }
  });

  return map;
}

function getExistingReferralManagementKeys_(sheet) {
  const keys = {};
  if (!sheet || sheet.getLastRow() < 2) return keys;

  const headerMap = getHeaderColumnMap_(sheet);
  const userIdCol = getColumnIndex_(headerMap, [USER_ID_HEADER], -1);
  const userNameCol = getColumnIndex_(headerMap, ["利用者名"], -1);
  const referrerIdCol = getColumnIndex_(headerMap, [REFERRER_ID_HEADER], -1);
  const referrerNameCol = getColumnIndex_(headerMap, ["紹介者名"], -1);
  const values = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();

  values.forEach(row => {
    const userId = userIdCol >= 0 ? row[userIdCol] : "";
    const userName = userNameCol >= 0 ? row[userNameCol] : "";
    const referrerId = referrerIdCol >= 0 ? row[referrerIdCol] : "";
    const referrerName = referrerNameCol >= 0 ? row[referrerNameCol] : "";
    const key = createReferralManagementKey_(userId, userName, referrerId, referrerName);
    if (key) keys[key] = true;
  });

  return keys;
}

function createReferralManagementKey_(userId, userName, referrerId, referrerName) {
  const userKey = String(userId || "").trim() || normalizeName_(userName);
  const referrerKey = String(referrerId || "").trim() || normalizeName_(referrerName);
  if (!userKey || !referrerKey) return "";
  return userKey + "::" + referrerKey;
}

function getReferralNameFromUserRow_(row, primaryCol, fallbackCol) {
  const primary = primaryCol >= 0 ? String(row[primaryCol] || "").trim() : "";
  const fallback = fallbackCol >= 0 ? String(row[fallbackCol] || "").trim() : "";
  return primary || fallback;
}

function ensureAnyHeaderColumn_(sheet, headerNames, defaultHeaderName) {
  const headerMap = getHeaderColumnMap_(sheet);
  const existingCol = getColumnIndex_(headerMap, headerNames, -1);
  if (existingCol >= 0) return existingCol;
  return ensureHeaderColumn_(sheet, defaultHeaderName);
}

// 次の利用者を書く行。氏名が入っている最後の行の次を返す。
// 計算式だけの行も getLastRow() に数えられ、新しい利用者がずっと下の行に入ってしまうため使わない（2026-12-23）。
function nextUserMasterRow_(sheet, nameCol) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return 2;
  const names = sheet.getRange(2, nameCol + 1, lastRow - 1, 1).getValues();
  for (let i = names.length - 1; i >= 0; i--) {
    if (String(names[i][0] || "").trim()) return i + 3;
  }
  return 2;
}

function createBlankUserMasterRow_(sheet) {
  return new Array(sheet.getLastColumn()).fill("");
}

function getExistingUserNameMap_(sheet, userNameCol) {
  const map = {};
  if (!sheet || sheet.getLastRow() < 2) return map;

  const values = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
  values.forEach(row => {
    const userName = String(row[userNameCol] || "").trim();
    if (userName) map[normalizeName_(userName)] = true;
  });

  return map;
}

function setRowValueByHeaders_(row, headerMap, headerNames, value, fallbackIndex) {
  const col = getColumnIndex_(headerMap, headerNames, fallbackIndex);
  if (col < 0 || col >= row.length) return;
  row[col] = value || "";
}

function findLineUserDirectoryByDisplayName_(ss, displayName) {
  const sheet = ss.getSheetByName(LINE_USER_DIRECTORY_SHEET_NAME);
  const target = normalizeName_(displayName);
  if (!sheet || !target || sheet.getLastRow() < 2) return null;

  const values = sheet.getRange(2, 1, sheet.getLastRow() - 1, 13).getValues();
  const matches = values
    .map(row => ({
      messagingLineUserId: String(row[2] || "").trim(),
      liffLineUserId: String(row[3] || "").trim(),
      displayName: String(row[4] || "").trim()
    }))
    .filter(row => normalizeName_(row.displayName) === target);

  return matches.length === 1 ? matches[0] : null;
}

function getUserQuestionnaireSourceSheet_() {
  try {
    const sourceSs = SpreadsheetApp.openById(USER_QUESTIONNAIRE_SPREADSHEET_ID);
    const sheets = sourceSs.getSheets();

    for (let i = 0; i < sheets.length; i++) {
      if (sheets[i].getSheetId() === USER_QUESTIONNAIRE_SHEET_ID) {
        return sheets[i];
      }
    }

    return sheets[0] || null;
  } catch (error) {
    return null;
  }
}

function setupAdminMaster() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ensureAdminMasterSheet_(ss);
  SpreadsheetApp.getUi().alert(
    "管理者マスタを設定しました。\n" +
    "管理画面を使う人の LIFF用LINEユーザーID を登録してください。"
  );
}

function ensureAdminMasterSheet_(ss) {
  let sheet = ss.getSheetByName(ADMIN_MASTER_SHEET_NAME);
  const headers = ["管理者名", "LINE表示名", "LIFF用LINEユーザーID", "メモ"];

  if (!sheet) {
    sheet = ss.insertSheet(ADMIN_MASTER_SHEET_NAME);
  }

  if (sheet.getLastRow() < 1) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
    return sheet;
  }

  headers.forEach(header => ensureHeaderColumn_(sheet, header));
  return sheet;
}

function isAdminLiffUser_(ss, lineUserId) {
  const target = String(lineUserId || "").trim();
  if (!target) return false;
  if (ADMIN_LINE_USER_ID && ADMIN_LINE_USER_ID === target) return true;

  const sheet = ss.getSheetByName(ADMIN_MASTER_SHEET_NAME);
  if (!sheet || sheet.getLastRow() < 2) return false;

  const headerMap = getHeaderColumnMap_(sheet);
  const liffCol = getColumnIndex_(headerMap, ["LIFF用LINEユーザーID", "LIFF LINEユーザーID"], 2);
  const values = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();

  return values.some(row => String(row[liffCol] || "").trim() === target);
}

function adminDeniedResponse_(lineUserId) {
  return {
    success: false,
    unauthorized: true,
    lineUserId: lineUserId || "",
    message:
      "管理者として登録されていません。\n" +
      "管理者マスタの「LIFF用LINEユーザーID」にこのIDを登録してください。\n" +
      (lineUserId || "")
  };
}

function getAdminDashboardForLiff_(lineUserId, displayName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!isAdminLiffUser_(ss, lineUserId)) {
    ensureAdminMasterSheet_(ss);
    return adminDeniedResponse_(lineUserId);
  }
  // Recording the admin's own LINE row reads both masters and writes a row (seconds
  // when the sheets are cold); once a day is enough. It runs before the cached payload,
  // because that write bumps the LINE-directory version this cache follows.
  const dirCache = CacheService.getScriptCache();
  const dirKey = "adminDirSaved:" + String(lineUserId || "");
  if (!dirCache.get(dirKey)) {
    saveLineUserDirectory_(ss, {
      source: "管理画面LIFF",
      liffLineUserId: lineUserId,
      displayName: displayName,
      checkedAt: new Date()
    });
    dirCache.put(dirKey, "1", 86400);
  }

  // Two-minute cache, refreshed by any admin action and by writes to the sheets it
  // shows, so the panel is up to date right after an operation.
  const cached = cachedRead_("adminDashboard", () => buildAdminDashboardForLiff_(ss, lineUserId, displayName),
    { versions: ["adminData", "schedules", "adminLineDirectory", "firstVisit"], ttl: 120 });
  return Object.assign({}, cached, { adminName: displayName || "", lineUserId: lineUserId || "" });
}

function buildAdminDashboardForLiff_(ss, lineUserId, displayName) {
  markLiffPhase_("open");
  // Cached until the LINE user list is written (see bumpReadCache_("adminLineDirectory")).
  const unlinkedLineUsers = cachedRead_("adminLineDirectory", () => {
    const directorySheet = ensureLineUserDirectorySheet_(ss);
    const rows = directorySheet.getLastRow() < 2
      ? []
      : directorySheet.getRange(2, 1, directorySheet.getLastRow() - 1, 13).getValues();
    return rows
      .filter(row => String(row[9] || "").indexOf("反映済み") === -1)
      .slice(0, 50)
      .map(row => ({
        displayName: row[4] || "",
        type: row[5] || "",
        candidateName: row[6] || "",
        status: row[9] || "",
        source: row[10] || "",
        note: row[12] || ""
      }));
  });
  markLiffPhase_("dirRead");
  const relationshipData = getAdminRelationshipData_(ss);
  markLiffPhase_("relations");
  const pendingStaffLineLinks = getPendingStaffLineLinks_(ss);
  const firstVisitCandidates = getOpenFirstVisitCandidatesForAdmin_(ss);
  markLiffPhase_("pendingAndFirstVisit");

  return {
    success: true,
    adminName: displayName || "",
    lineUserId: lineUserId || "",
    relationshipCount: relationshipData.relationships.length,
    issueCount: relationshipData.issues.length,
    unlinkedCount: unlinkedLineUsers.length,
    relationships: relationshipData.relationships,
    staffCards: relationshipData.staffCards,
    staffs: relationshipData.staffs,
    users: relationshipData.users,
    unassignedUsers: relationshipData.unassignedUsers,
    issues: relationshipData.issues,
    unlinkedLineUsers: unlinkedLineUsers,
    pendingStaffLineLinks: pendingStaffLineLinks,
    firstVisitCandidates: firstVisitCandidates,
    message: ""
  };
}

function adminPreviewSchedulesFromLiff_(lineUserId, displayName, targetType, targetId) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  saveLineUserDirectory_(ss, {
    source: "管理画面LIFF",
    liffLineUserId: lineUserId,
    displayName: displayName,
    checkedAt: new Date()
  });

  if (!isAdminLiffUser_(ss, lineUserId)) {
    ensureAdminMasterSheet_(ss);
    return adminDeniedResponse_(lineUserId);
  }

  const normalizedType = String(targetType || "").trim();
  const normalizedId = String(targetId || "").trim();
  if (normalizedType !== "staff" && normalizedType !== "user") {
    return {
      success: false,
      message: "表示する画面を選択してください。"
    };
  }
  if (!normalizedId) {
    return {
      success: false,
      message: "表示する対象を選択してください。"
    };
  }

  const targetMap = normalizedType === "staff" ? getAdminStaffMap_(ss) : getAdminUserMap_(ss);
  const target = targetMap.byId[normalizedId];
  if (!target || !target.name) {
    return {
      success: false,
      message: "対象が見つかりません。データ整備を実行してから再度お試しください。"
    };
  }

  const scheduleSheet = ss.getSheetByName(SCHEDULE_SHEET_NAME);
  if (!scheduleSheet) {
    return {
      success: false,
      message: "訪問予定シートが見つかりません。"
    };
  }

  ensureScheduleStatusColumns_(scheduleSheet);
  const visitStatusIndex = buildVisitStatusIndex_(ss.getSheetByName(VISIT_RESULT_SHEET_NAME), undefined, undefined, new Date(getLiffScheduleDateWindow_().startTime));
  const schedules = normalizedType === "staff"
    ? collectActiveSchedulesForStaff_(scheduleSheet, target.name, visitStatusIndex)
    : collectActiveSchedulesForUser_(scheduleSheet, target.name, visitStatusIndex);
  let coupon = null;
  if (normalizedType === "user") {
    // Match the real user response, including when there are no schedules.
    coupon = getCouponDisplayMap_(ss)[normalizeName_(target.name)] || null;
  } else {
    enrichLiffScheduleItemsWithUserResources_(ss, schedules);
  }

  return {
    success: true,
    preview: true,
    targetType: normalizedType,
    targetId: normalizedId,
    targetName: target.name,
    displayName: target.lineDisplayName || "",
    coupon: coupon,
    schedules: schedules,
    message: schedules.length ? "代理表示を読み込みました。" : "対象期間内の予定はありません。"
  };
}

function getAdminRelationshipData_(ss) {
  const staffUserSheet = ss.getSheetByName(STAFF_USER_MASTER_SHEET_NAME);
  const staffMap = getAdminStaffMap_(ss);
  markLiffPhase_("staffMap");
  const userMap = getAdminUserMap_(ss);
  markLiffPhase_("userMap");
  const checklistContext = buildAssignmentStartChecklistContext_(ss);
  markLiffPhase_("checklistCtx");
  const relationships = [];
  const issues = [];
  const linkedUserKeys = {};

  if (!staffUserSheet || staffUserSheet.getLastRow() < 2) {
    return {
      relationships: [],
      staffCards: buildAdminStaffCards_(staffMap.list, []),
      staffs: staffMap.list,
      users: userMap.list,
      unassignedUsers: userMap.list,
      issues: [{
        type: "スタッフ利用者マスタ",
        message: "スタッフ利用者マスタに紐づけデータがありません。"
      }]
    };
  }

  const headerMap = getHeaderColumnMap_(staffUserSheet);
  const staffNameCol = getColumnIndex_(headerMap, ["スタッフ名", "氏名"], 0);
  const userNameCol = getColumnIndex_(headerMap, ["利用者名", "氏名", "名前"], 1);
  const lineLabelCol = getColumnIndex_(headerMap, ["LINE表記", "LINE表示名", "LINE名"], 2);
  const staffIdCol = getColumnIndex_(headerMap, [STAFF_ID_HEADER], -1);
  const userIdCol = getColumnIndex_(headerMap, [USER_ID_HEADER], -1);
  const values = staffUserSheet.getRange(2, 1, staffUserSheet.getLastRow() - 1, staffUserSheet.getLastColumn()).getValues();

  values.forEach((row, index) => {
    const staffName = String(row[staffNameCol] || "").trim();
    const userName = String(row[userNameCol] || "").trim();
    if (!staffName && !userName) return;

    const staffId = staffIdCol >= 0 ? String(row[staffIdCol] || "").trim() : "";
    const userId = userIdCol >= 0 ? String(row[userIdCol] || "").trim() : "";
    const staff = staffMap.byName[normalizeName_(staffName)] || staffMap.byId[staffId] || {};
    const user = userMap.byName[normalizeName_(userName)] || userMap.byId[userId] || {};
    const lineLabel = lineLabelCol >= 0 ? String(row[lineLabelCol] || "").trim() : "";
    const relationIssues = [];

    if (!staffName) relationIssues.push("スタッフ名なし");
    if (!userName) relationIssues.push("利用者名なし");
    if (!staff.id) relationIssues.push("スタッフID未設定");
    if (!user.id) relationIssues.push("利用者ID未設定");
    // 利用者のLINE連携は任意（2026-12-22）。なくても訪問を始められるので、問題として数えない。

    const relationship = {
      rowNumber: index + 2,
      staffName: staffName,
      staffId: staff.id || staffId || "",
      staffLineDisplayName: staff.lineDisplayName || "",
      userName: userName,
      userId: user.id || userId || "",
      userLineDisplayName: user.lineDisplayName || lineLabel || "",
      userViewers: user.userViewers || [],
      userStatus: user.status || "",
      userLiffLinked: !!user.userLiffLinked,
      userMessagingLinked: !!user.userMessagingLinked,
      issueText: relationIssues.join("、"),
      assignmentStartChecklist: buildAssignmentStartChecklist_(ss, staff, user, checklistContext)
    };

    relationships.push(relationship);
    if (relationship.userId) linkedUserKeys["id:" + relationship.userId] = true;
    if (relationship.userName) linkedUserKeys["name:" + normalizeName_(relationship.userName)] = true;

    if (relationIssues.length) {
      issues.push({
        type: "紐づけ確認",
        staffName: staffName,
        userName: userName,
        message: relationIssues.join("、")
      });
    }
  });

  return {
    relationships: relationships,
    staffCards: buildAdminStaffCards_(staffMap.list, relationships),
    staffs: staffMap.list,
    users: userMap.list,
    unassignedUsers: userMap.list.filter(user => {
      const status = normalizeName_(user.status);
      if (status === "終了" || status === "休止") return false;
      if (user.id && linkedUserKeys["id:" + user.id]) return false;
      if (user.name && linkedUserKeys["name:" + normalizeName_(user.name)]) return false;
      return true;
    }),
    issues: issues
  };
}

function getAdminStaffMap_(ss) {
  const sheet = ss.getSheetByName(STAFF_SHEET_NAME);
  const map = { byName: {}, byId: {}, list: [] };
  if (!sheet || sheet.getLastRow() < 2) return map;

  const all = sheet.getDataRange().getValues();
  const cols = getStaffMasterColumnMap_(sheet, all[0]);
  const headerMap = buildHeaderColumnMap_(all[0]);
  const idCol = getColumnIndex_(headerMap, [STAFF_ID_HEADER], -1);
  const values = all.slice(1);

  values.forEach(row => {
    const name = String(row[cols.name] || "").trim();
    const id = idCol >= 0 ? String(row[idCol] || "").trim() : "";
    const item = {
      name: name,
      id: id,
      lineDisplayName: String(row[cols.lineDisplayName] || "").trim(),
      messagingLineUserId: String(row[cols.lineUserId] || "").trim(),
      liffLineUserId: String(row[cols.liffLineUserId] || "").trim(),
      gmail: getPreferredGmailAddressFromStaffRow_(row, headerMap),
      staffFolderId: String(row[cols.payrollFolderId] || "").trim(),
      folderShareStatus: getRowValueByHeaders_(row, headerMap, [STAFF_FOLDER_SHARE_STATUS_HEADER], -1),
      bankRegistrationStatus: cols.bankRegistrationStatus >= 0 ? String(row[cols.bankRegistrationStatus] || "").trim() : "",
      lineLinkPending: isStaffLineLinkPending_(row, cols)
    };

    if (name) map.byName[normalizeName_(name)] = item;
    if (id) map.byId[id] = item;
    if (name) map.list.push(item);
  });

  map.list.sort((a, b) => String(a.name).localeCompare(String(b.name), "ja"));
  return map;
}

function getAdminUserMap_(ss) {
  const sheet = ss.getSheetByName(USER_MASTER_SHEET_NAME);
  const map = { byName: {}, byId: {}, list: [] };
  if (!sheet || sheet.getLastRow() < 2) return map;
  const linkSummaries = getAdminUserLinkSummary_(ss);

  const all = sheet.getDataRange().getValues();
  const headerMap = buildHeaderColumnMap_(all[0]);
  const nameCol = getColumnIndex_(headerMap, ["利用者名", "氏名", "名前"], 0);
  const idCol = getColumnIndex_(headerMap, [USER_ID_HEADER], -1);
  const lineDisplayNameCol = getColumnIndex_(headerMap, ["LINE表示名", "LINE名"], -1);
  const messagingLineUserIdCol = getColumnIndex_(headerMap, ["LINEユーザーID", "Messaging API LINEユーザーID"], -1);
  const liffLineUserIdCol = getColumnIndex_(headerMap, ["LIFF用LINEユーザーID", "LIFF LINEユーザーID"], -1);
  const statusCol = getColumnIndex_(headerMap, ["状態"], -1);
  const preferredWeekdayCol = getColumnIndex_(headerMap, ["訪問希望曜日", "希望曜日"], -1);
  const preferredTimeCol = getColumnIndex_(headerMap, ["訪問希望時間帯", "希望時間帯"], -1);
  const values = all.slice(1);

  values.forEach(row => {
    const name = String(row[nameCol] || "").trim();
    const id = idCol >= 0 ? String(row[idCol] || "").trim() : "";
    const item = {
      name: name,
      id: id,
      lineDisplayName: lineDisplayNameCol >= 0 ? String(row[lineDisplayNameCol] || "").trim() : "",
      messagingLineUserId: messagingLineUserIdCol >= 0 ? String(row[messagingLineUserIdCol] || "").trim() : "",
      liffLineUserId: liffLineUserIdCol >= 0 ? String(row[liffLineUserIdCol] || "").trim() : "",
      status: statusCol >= 0 ? String(row[statusCol] || "").trim() : "",
      preferredWeekday: preferredWeekdayCol >= 0 ? String(row[preferredWeekdayCol] || "").trim() : "",
      preferredTime: preferredTimeCol >= 0 ? String(row[preferredTimeCol] || "").trim() : ""
    };

    const links = linkSummaries[id];
    item.userLiffLinked = !!(links && links.liffLinked && isActiveUserStatus_(item.status));
    item.userMessagingLinked = !!(links && links.messagingLinked);
    item.userViewers = links ? links.viewers : [];
    if (name) map.byName[normalizeName_(name)] = item;
    if (id) map.byId[id] = item;
    if (name) map.list.push(item);
  });

  map.list.sort((a, b) => String(a.name).localeCompare(String(b.name), "ja"));
  return map;
}

function buildAdminStaffCards_(staffs, relationships) {
  const byStaffId = {};
  const cards = [];

  (staffs || []).forEach(staff => {
    const key = staff.id || "name:" + normalizeName_(staff.name);
    const card = {
      staffId: staff.id || "",
      staffName: staff.name || "",
      lineDisplayName: staff.lineDisplayName || "",
      liffLinked: !!staff.liffLineUserId,
      messagingLinked: !!staff.messagingLineUserId,
      relationships: []
    };
    byStaffId[key] = card;
    cards.push(card);
  });

  (relationships || []).forEach(relationship => {
    const key = relationship.staffId || "name:" + normalizeName_(relationship.staffName);
    if (!byStaffId[key]) {
      byStaffId[key] = {
        staffId: relationship.staffId || "",
        staffName: relationship.staffName || "スタッフ未設定",
        lineDisplayName: relationship.staffLineDisplayName || "",
        liffLinked: false,
        messagingLinked: false,
        relationships: []
      };
      cards.push(byStaffId[key]);
    }
    byStaffId[key].relationships.push(relationship);
  });

  cards.sort((a, b) => String(a.staffName).localeCompare(String(b.staffName), "ja"));
  return cards;
}

function adminSetupIdsFromLiff_(lineUserId, displayName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!isAdminLiffUser_(ss, lineUserId)) return adminDeniedResponse_(lineUserId);
  return setupMasterIdColumnsCore_(ss);
}

function adminRunDataSetupAllFromLiff_(lineUserId, displayName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!isAdminLiffUser_(ss, lineUserId)) return adminDeniedResponse_(lineUserId);
  return runDataSetupAllCore_(ss);
}

function adminUpdateLiffDisplayMasterFromLiff_(lineUserId, displayName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!isAdminLiffUser_(ss, lineUserId)) return adminDeniedResponse_(lineUserId);
  updateLiffDisplayMaster(true);
  return {
    success: true,
    message: "LIFF表示用マスタを更新しました。"
  };
}

function adminRunCouponAllFromLiff_(lineUserId, displayName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!isAdminLiffUser_(ss, lineUserId)) return adminDeniedResponse_(lineUserId);
  return importGmoNyushukkinFromPasteCore_(ss);
}

function adminImportUserQuestionnaireFromLiff_(lineUserId, displayName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!isAdminLiffUser_(ss, lineUserId)) return adminDeniedResponse_(lineUserId);
  return importUserQuestionnaireToUserMasterCore_(ss);
}

function adminImportStaffBankQuestionnaireFromLiff_(lineUserId, displayName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!isAdminLiffUser_(ss, lineUserId)) return adminDeniedResponse_(lineUserId);
  return importStaffBankQuestionnaireToStaffMasterCore_(ss);
}

function adminApplyLineUsersFromLiff_(lineUserId, displayName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!isAdminLiffUser_(ss, lineUserId)) return adminDeniedResponse_(lineUserId);
  return applyLineUserDirectoryToMastersCore_(ss);
}

function adminSetupStaffQuestionnaireAutoImportTriggerFromLiff_(lineUserId, displayName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!isAdminLiffUser_(ss, lineUserId)) return adminDeniedResponse_(lineUserId);
  return setupStaffQuestionnaireAutoImportTriggerCore_();
}

function adminSetupUserQuestionnaireAutoImportTriggerFromLiff_(lineUserId, displayName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!isAdminLiffUser_(ss, lineUserId)) return adminDeniedResponse_(lineUserId);
  return setupUserQuestionnaireAutoImportTriggerCore_();
}

function getPendingStaffLineLinks_(ss) {
  const sheet = ss.getSheetByName(STAFF_SHEET_NAME);
  if (!sheet || sheet.getLastRow() < 2) return [];
  const cols = getStaffMasterColumnMap_(sheet);
  if (cols.lineLinkConfirm < 0) return [];

  const values = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
  const pending = [];
  values.forEach((row, index) => {
    if (!isStaffLineLinkPending_(row, cols)) return;
    pending.push({
      staffRow: index + 2,
      staffName: String(row[cols.name] || "").trim(),
      lineDisplayName: String(row[cols.lineDisplayName] || "").trim(),
      hasMessagingLineUserId: !!String(row[cols.lineUserId] || "").trim(),
      hasLiffLineUserId: !!String(row[cols.liffLineUserId] || "").trim()
    });
  });
  return pending;
}

// 承認 marks the link 確認済 so the staff member can use LINE/LIFF. 取り消し clears the
// automatically filled LINE columns so the real person can register again.
function adminResolveStaffLineLinkFromLiff_(lineUserId, displayName, staffRow, staffName, approve) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!isAdminLiffUser_(ss, lineUserId)) return adminDeniedResponse_(lineUserId);

  const sheet = ss.getSheetByName(STAFF_SHEET_NAME);
  const rowNumber = Number(staffRow);
  if (!sheet || !(rowNumber >= 2) || rowNumber > sheet.getLastRow()) {
    return { success: false, message: "対象のスタッフが見つかりません。画面を更新してください。" };
  }

  const cols = getStaffMasterColumnMap_(sheet);
  const row = sheet.getRange(rowNumber, 1, 1, sheet.getLastColumn()).getValues()[0];
  const rowStaffName = String(row[cols.name] || "").trim();
  if (normalizeName_(rowStaffName) !== normalizeName_(staffName) || !isStaffLineLinkPending_(row, cols)) {
    return { success: false, message: "対象のスタッフの状態が変わっています。画面を更新してください。" };
  }

  if (approve) {
    applyCellUpdates_(sheet, [{ rowNumber: rowNumber, column: cols.lineLinkConfirm + 1, value: STAFF_LINE_LINK_CONFIRMED }]);
  } else {
    applyCellUpdates_(sheet, [cols.lineDisplayName, cols.lineUserId, cols.liffLineUserId, cols.lineLinkConfirm]
      .filter(col => col >= 0)
      .map(col => ({ rowNumber: rowNumber, column: col + 1, value: "" })));
  }
  updateLiffDisplayMaster(true);

  return {
    success: true,
    message: approve
      ? rowStaffName + " さんのLINE紐づけを承認しました。"
      : rowStaffName + " さんのLINE紐づけを取り消しました。本人にもう一度スタッフ登録から進めてもらってください。"
  };
}

function adminCreateAndShareStaffFolderFromLiff_(lineUserId, displayName, staffName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!isAdminLiffUser_(ss, lineUserId)) return adminDeniedResponse_(lineUserId);
  const targetStaffName = String(staffName || "").trim();
  if (!targetStaffName) {
    return {
      success: false,
      message: "スタッフ名を指定してください。"
    };
  }
  return prepareStaffFolderIdsCore_(ss, {
    createMissing: true,
    shareWithGmail: true,
    processOnlyMissingFolderId: true,
    retryShareExistingFolder: true,
    targetStaffName: targetStaffName
  });
}

function adminSendStaffBankRegistrationGuideFromLiff_(lineUserId, displayName, staffId, userId) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!isAdminLiffUser_(ss, lineUserId)) return adminDeniedResponse_(lineUserId);

  const staffMap = getAdminStaffMap_(ss);
  const userMap = getAdminUserMap_(ss);
  const staff = staffMap.byId[String(staffId || "").trim()];
  const user = userMap.byId[String(userId || "").trim()] || {};

  if (!staff || !staff.id) {
    return {
      success: false,
      message: "銀行登録フォームを案内するスタッフを確認できませんでした。画面を更新してください。"
    };
  }

  const bankStatus = String(staff.bankRegistrationStatus || "").trim();
  if (bankStatus === "登録済" || bankStatus === "登録済み") {
    return {
      success: false,
      assignmentStartChecklist: buildAssignmentStartChecklist_(ss, staff, user),
      message: staff.name + "さんは振込先登録状況が「" + bankStatus + "」です。送信は行いませんでした。"
    };
  }

  if (!staff.messagingLineUserId) {
    return {
      success: false,
      assignmentStartChecklist: buildAssignmentStartChecklist_(ss, staff, user),
      message: staff.name + "さんのMessaging API LINEユーザーIDが未登録のため、LINE送信できません。"
    };
  }

  if (staff.lineLinkPending) {
    return {
      success: false,
      assignmentStartChecklist: buildAssignmentStartChecklist_(ss, staff, user),
      message: staff.name + "さんのLINE紐づけが承認待ちのため、送信は行いませんでした。先に承認してください。"
    };
  }

  const formUrl = getStaffBankRegistrationFormUrl_();
  if (!formUrl) {
    return {
      success: false,
      assignmentStartChecklist: buildAssignmentStartChecklist_(ss, staff, user),
      message: "銀行登録フォームURLを確認できませんでした。口座登録フォーム回答スプレッドシートの紐づけ、またはScript PropertiesのSTAFF_BANK_REGISTRATION_FORM_URLを確認してください。"
    };
  }

  const message = buildStaffBankRegistrationGuideMessage_(staff, user, formUrl);
  const result = sendPushMessage_(ss, staff.messagingLineUserId, staff.name, message);

  saveLiffOperationLog_(
    ss,
    "adminSendStaffBankRegistrationGuide",
    lineUserId,
    staff.name || "",
    user.name || "",
    "",
    "",
    "",
    result.success ? "成功" : "失敗",
    result.success
      ? "管理者LIFFから銀行登録フォーム案内を送信しました。"
      : "管理者LIFFから銀行登録フォーム案内を送信できませんでした。" + (result.message ? " " + result.message : "")
  );

  return {
    success: result.success,
    assignmentStartChecklist: buildAssignmentStartChecklist_(ss, staff, user),
    message: result.success
      ? staff.name + "さんへ銀行登録フォーム案内を送信しました。"
      : staff.name + "さんへの銀行登録フォーム案内送信に失敗しました。" + (result.message ? "\n" + result.message : "")
  };
}

function adminSaveRelationshipFromLiff_(lineUserId, displayName, rowNumber, staffId, userId) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!isAdminLiffUser_(ss, lineUserId)) return adminDeniedResponse_(lineUserId);
  return saveStaffUserRelationship_(ss, rowNumber, staffId, userId);
}

function adminDeleteRelationshipFromLiff_(lineUserId, displayName, rowNumber) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!isAdminLiffUser_(ss, lineUserId)) return adminDeniedResponse_(lineUserId);

  const sheet = ss.getSheetByName(STAFF_USER_MASTER_SHEET_NAME);
  const targetRow = Number(rowNumber) || 0;

  if (!sheet || targetRow < 2 || targetRow > sheet.getLastRow()) {
    return {
      success: false,
      message: "解除する紐づけ行を確認できませんでした。画面を更新してください。"
    };
  }

  const row = sheet.getRange(targetRow, 1, 1, sheet.getLastColumn()).getValues()[0];
  const headerMap = getHeaderColumnMap_(sheet);
  const staffNameCol = getColumnIndex_(headerMap, ["スタッフ名", "氏名"], 0);
  const userNameCol = getColumnIndex_(headerMap, ["利用者名", "氏名", "名前"], 1);
  const staffName = String(row[staffNameCol] || "").trim();
  const userName = String(row[userNameCol] || "").trim();

  sheet.deleteRow(targetRow);
  updateLiffDisplayMaster(true);

  return {
    success: true,
    message: "紐づけを解除しました。\n" + staffName + " → " + userName
  };
}

function saveStaffUserRelationship_(ss, rowNumber, staffId, userId) {
  const staffMap = getAdminStaffMap_(ss);
  const userMap = getAdminUserMap_(ss);
  const staff = staffMap.byId[String(staffId || "").trim()];
  const user = userMap.byId[String(userId || "").trim()];

  if (!staff || !staff.id) {
    return {
      success: false,
      message: "スタッフを選択してください。"
    };
  }

  if (!user || !user.id) {
    return {
      success: false,
      message: "利用者を選択してください。"
    };
  }

  const sheet = ensureStaffUserMasterSheet_(ss);
  const staffIdCol = ensureHeaderColumn_(sheet, STAFF_ID_HEADER);
  const userIdCol = ensureHeaderColumn_(sheet, USER_ID_HEADER);
  const headerMap = getHeaderColumnMap_(sheet);
  const travelPolicyCol = ensureHeaderColumn_(sheet, TRAVEL_PRICING_HEADER);
  const staffNameCol = getColumnIndex_(headerMap, ["スタッフ名", "氏名"], 0);
  const userNameCol = getColumnIndex_(headerMap, ["利用者名", "氏名", "名前"], 1);
  const lineLabelCol = getColumnIndex_(headerMap, ["LINE表記", "LINE表示名", "LINE名"], 2);
  const values = sheet.getLastRow() < 2
    ? []
    : sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
  let targetRow = Number(rowNumber) || 0;

  if (targetRow < 2 || targetRow > sheet.getLastRow()) {
    values.forEach((row, index) => {
      const currentStaffId = String(row[staffIdCol] || "").trim();
      const currentUserId = String(row[userIdCol] || "").trim();
      const currentStaffName = String(row[staffNameCol] || "").trim();
      const currentUserName = String(row[userNameCol] || "").trim();
      const sameStaff =
        (currentStaffId && currentStaffId === staff.id) ||
        normalizeName_(currentStaffName) === normalizeName_(staff.name);
      const sameUser =
        (currentUserId && currentUserId === user.id) ||
        normalizeName_(currentUserName) === normalizeName_(user.name);

      if (sameStaff && sameUser) {
        targetRow = index + 2;
      }
    });
  }

  if (targetRow < 2 || targetRow > sheet.getLastRow()) {
    targetRow = sheet.getLastRow() + 1;
  }

  const maxColumn = Math.max(sheet.getLastColumn(), userIdCol + 1, staffIdCol + 1, 8);
  const isNewRelationship = targetRow > sheet.getLastRow();
  if (!isNewRelationship) {
    const oldRow = values[targetRow - 2];
    if (String(oldRow[staffIdCol] || "") !== staff.id || String(oldRow[userIdCol] || "") !== user.id) {
      return { success: false, message: "既存の紐づけを別のスタッフ・利用者に上書きできません。料金条件を守るため、新しい紐づけとして追加してください。" };
    }
  }
  if (targetRow > sheet.getLastRow()) {
    sheet.getRange(targetRow, 1, 1, maxColumn).setValues([new Array(maxColumn).fill("")]);
  }

  sheet.getRange(targetRow, staffNameCol + 1).setValue(staff.name);
  sheet.getRange(targetRow, userNameCol + 1).setValue(user.name);
  if (lineLabelCol >= 0) {
    sheet.getRange(targetRow, lineLabelCol + 1).setValue(user.lineDisplayName || user.name);
  }
  sheet.getRange(targetRow, staffIdCol + 1).setValue(staff.id);
  sheet.getRange(targetRow, userIdCol + 1).setValue(user.id);
  if (isNewRelationship) {
    const userPolicy = pricingUserMap_(ss)[normalizeName_(user.name)] || LEGACY_PRICING;
    const staffPolicy = pricingStaffMap_(ss)[normalizeName_(staff.name)] || LEGACY_PRICING;
    // Old user/new staff combinations require explicit travel-contract review.
    const travelPolicy = userPolicy === NEW_PRICING ? NEW_PRICING :
      (userPolicy === LEGACY_PRICING && staffPolicy === LEGACY_PRICING ? LEGACY_PRICING : PENDING_PRICING);
    sheet.getRange(targetRow, travelPolicyCol + 1).setValue(travelPolicy);
  }

  setupMasterIdColumnsCore_(ss);
  updateLiffDisplayMaster(true);

  const checklist = buildAssignmentStartChecklist_(ss, staff, user);

  return {
    success: true,
    message: "紐づけを保存しました。\n" + staff.name + " → " + user.name,
    assignmentStartChecklist: checklist
  };
}

function buildAssignmentStartChecklistContext_(ss) {
  return {
    importantInfo: getImportantInfoLinks_(ss),
    scheduleStatusByKey: buildAssignmentScheduleStatusIndex_(ss)
  };
}

function buildAssignmentScheduleStatusIndex_(ss) {
  // Cached until 訪問予定 is written (see bumpReadCache_("schedules")).
  return cachedRead_("schedules", () => {
    const map = readAssignmentScheduleStatusIndex_(ss);
    const texts = {};
    Object.keys(map).forEach(key => { texts[key] = { text: map[key].text }; });
    return texts;
  });
}

function readAssignmentScheduleStatusIndex_(ss) {
  const map = {};
  const sheet = ss.getSheetByName(SCHEDULE_SHEET_NAME);
  if (!sheet) return map;

  const values = sheet.getDataRange().getValues().slice(1);

  values.forEach(row => {
    const staffName = String(row[1] || "").trim();
    const userName = String(row[2] || "").trim();
    const visitDate = row[3];
    const status = String(row[8] || "予定").trim();
    if (!staffName || !userName || !visitDate || isCancelledScheduleStatus_(status)) return;

    const key = getAssignmentScheduleStatusKey_(staffName, userName);
    const item = {
      date: parseComparisonDate_(visitDate, row[0]),
      text: formatScheduleDateForLiff_(visitDate, row[0]) + "（" + (status || "予定") + "）"
    };
    const current = map[key];
    if (!current || compareNullableDates_(item.date, current.date) < 0) {
      map[key] = item;
    }
  });

  return map;
}

function getAssignmentScheduleStatusKey_(staffName, userName) {
  return normalizeName_(staffName) + "\t" + normalizeName_(userName);
}

function compareNullableDates_(a, b) {
  const aTime = a ? a.getTime() : 0;
  const bTime = b ? b.getTime() : 0;
  return aTime - bTime;
}

function buildAssignmentStartChecklist_(ss, staff, user, context) {
  const staffName = staff && staff.name ? staff.name : "";
  const userName = user && user.name ? user.name : "";
  const checklistContext = context || buildAssignmentStartChecklistContext_(ss);
  const scheduleStatus = getAssignmentScheduleStatusFromContext_(checklistContext, staffName, userName);
  const folderShareStatus = String(staff && staff.folderShareStatus || "").trim();
  const bankStatus = String(staff && staff.bankRegistrationStatus || "").trim();
  const userStatus = String(user && user.status || "").trim();
  const importantInfo = checklistContext.importantInfo || {};
  const hasImportantInfo = !!(importantInfo.pdfUrl || importantInfo.videoUrl || importantInfo.consentFormUrl);
  const items = [
    {
      key: "liffDisplay",
      label: "LIFF表示",
      status: "ok",
      message: "紐づけ保存後にLIFF表示用マスタを更新済みです。"
    },
    {
      key: "staffLiff",
      label: "スタッフLIFF",
      status: staff && staff.liffLineUserId ? "ok" : "warn",
      message: staff && staff.liffLineUserId
        ? "スタッフのLIFF用LINEユーザーIDがあります。"
        : "スタッフのLIFF用LINEユーザーIDが未設定です。"
    },
    {
      key: "userLine",
      label: "利用者LINE",
      status: user && user.userLiffLinked ? "ok" : "pending",
      message: user && user.userLiffLinked
        ? "本人・家族のLINE連携を確認済みです。"
        : "LINE連携なし（任意）。なくても訪問を始められます。日程と入金は担当スタッフから直接お伝えください。"
    },
    {
      key: "userStatus",
      label: "利用者状態",
      status: userStatus === "利用中" ? "ok" : "warn",
      message: userStatus
        ? "利用者状態：" + userStatus
        : "利用者マスタの状態が未設定です。"
    },
    {
      key: "staffFolder",
      label: "スタッフフォルダ",
      status: staff && staff.staffFolderId && folderShareStatus.indexOf("共有済") === 0 ? "ok" : "warn",
      message: staff && staff.staffFolderId
        ? "フォルダIDあり" + (folderShareStatus ? " / " + folderShareStatus : " / 共有状況未確認")
        : "スタッフフォルダIDが未設定です。"
    },
    {
      key: "bank",
      label: "銀行登録",
      status: bankStatus === "登録済" || bankStatus === "登録済み" ? "ok" : "pending",
      message: bankStatus
        ? "振込先登録状況：" + bankStatus
        : "担当開始後、必要に応じてスタッフへ銀行登録フォームを案内してください。"
    },
    {
      key: "visitPreference",
      label: "訪問希望",
      status: user && (user.preferredWeekday || user.preferredTime) ? "ok" : "pending",
      message: user && (user.preferredWeekday || user.preferredTime)
        ? "希望：" + (user.preferredWeekday || "-") + " / " + (user.preferredTime || "-")
        : "利用者の訪問希望曜日・時間帯を確認してください。"
    },
    {
      key: "firstSchedule",
      label: "初回訪問予定",
      status: scheduleStatus.exists ? "ok" : "pending",
      message: scheduleStatus.exists
        ? "登録済み予定：" + scheduleStatus.text
        : "初回訪問候補日が決まったら、訪問予定を登録してください。"
    },
    {
      key: "importantInfo",
      label: "重要事項説明",
      status: hasImportantInfo ? "ok" : "warn",
      message: hasImportantInfo
        ? "リッチメニューまたはLIFF画面から案内できます。自動送信はしません。"
        : "重要事項説明マスタのURLを確認してください。"
    }
  ];

  return {
    staffName: staffName,
    staffId: staff && staff.id || "",
    userName: userName,
    userId: user && user.id || "",
    canSendBankRegistrationGuide: !!(
      staff &&
      staff.id &&
      staff.messagingLineUserId &&
      !(bankStatus === "登録済" || bankStatus === "登録済み")
    ),
    bankRegistrationGuideDisabledReason: getBankRegistrationGuideDisabledReason_(staff, bankStatus),
    items: items,
    nextActions: buildAssignmentStartNextActions_(items)
  };
}

function getAssignmentScheduleStatusFromContext_(context, staffName, userName) {
  if (!staffName || !userName) {
    return {
      exists: false,
      text: ""
    };
  }

  const item = context && context.scheduleStatusByKey
    ? context.scheduleStatusByKey[getAssignmentScheduleStatusKey_(staffName, userName)]
    : null;
  return {
    exists: !!item,
    text: item ? item.text : ""
  };
}

function getBankRegistrationGuideDisabledReason_(staff, bankStatus) {
  if (!staff || !staff.id) return "スタッフを確認できません。";
  if (!staff.messagingLineUserId) return "スタッフのMessaging API LINEユーザーIDが未登録です。";
  if (bankStatus === "登録済" || bankStatus === "登録済み") return "振込先は登録済みです。";
  return "";
}

function getStaffBankRegistrationFormUrl_() {
  const props = PropertiesService.getScriptProperties();
  const configuredUrl = props.getProperty("STAFF_BANK_REGISTRATION_FORM_URL");
  if (configuredUrl) return configuredUrl;

  try {
    const sourceSs = SpreadsheetApp.openById(STAFF_BANK_QUESTIONNAIRE_SPREADSHEET_ID);
    return sourceSs.getFormUrl() || "";
  } catch (error) {
    return "";
  }
}

function buildStaffBankRegistrationGuideMessage_(staff, user, formUrl) {
  const lines = [
    (staff && staff.name ? staff.name + "さん" : "スタッフの皆さま"),
    "",
    "担当利用者の登録が完了しました。",
    "次回からスタッフ用Webアプリを開くと、担当利用者の名前を選択できます。"
  ];

  if (user && user.name) {
    lines.push("担当利用者：" + user.name + " 様");
  }

  return lines.concat([
    "",
    "給与振込の口座と、マイナンバーの登録をお願いします。",
    "マイナンバーは、源泉徴収票・給与支払報告書など、税の手続きにだけ使います。",
    "下のフォームから入力してください。",
    "",
    formUrl,
    "",
    "すでに登録済みの場合は、この案内は行き違いです。",
    "よろしくお願いします。"
  ]).join("\n");
}

function buildAssignmentStartNextActions_(items) {
  const actions = [];
  const byKey = {};
  (items || []).forEach(item => {
    byKey[item.key] = item;
  });

  if (byKey.bank && byKey.bank.status !== "ok") {
    actions.push("スタッフへ銀行登録フォームを案内する。");
  }
  if (byKey.visitPreference && byKey.visitPreference.status !== "ok") {
    actions.push("利用者の訪問希望曜日・時間帯を確認する。");
  }
  if (byKey.firstSchedule && byKey.firstSchedule.status !== "ok") {
    actions.push("初回訪問候補日が決まったら訪問予定を登録する。");
  }
  if (byKey.staffFolder && byKey.staffFolder.status !== "ok") {
    actions.push("スタッフフォルダIDとGmail共有状況を確認する。");
  }
  if (!actions.length) {
    actions.push("代理表示テストでスタッフ画面・利用者画面の見え方を確認する。");
  }
  return actions;
}

function getAssignmentScheduleStatus_(ss, staffName, userName) {
  const sheet = ss.getSheetByName(SCHEDULE_SHEET_NAME);
  if (!sheet || sheet.getLastRow() < 2 || !staffName || !userName) {
    return {
      exists: false,
      text: ""
    };
  }

  ensureScheduleStatusColumns_(sheet);
  const values = sheet.getRange(2, 1, sheet.getLastRow() - 1, Math.min(sheet.getLastColumn(), 11)).getValues();
  const targetStaff = normalizeName_(staffName);
  const targetUser = normalizeName_(userName);
  const matches = [];

  values.forEach(row => {
    const rowStaffName = String(row[1] || "").trim();
    const rowUserName = String(row[2] || "").trim();
    const visitDate = row[3];
    const status = String(row[8] || "予定").trim();
    if (normalizeName_(rowStaffName) !== targetStaff) return;
    if (normalizeName_(rowUserName) !== targetUser) return;
    if (!visitDate || isCancelledScheduleStatus_(status)) return;
    matches.push({
      date: parseComparisonDate_(visitDate, row[0]),
      text: formatScheduleDateForLiff_(visitDate, row[0]) + "（" + (status || "予定") + "）"
    });
  });

  matches.sort((a, b) => {
    const aTime = a.date ? a.date.getTime() : 0;
    const bTime = b.date ? b.date.getTime() : 0;
    return aTime - bTime;
  });

  return {
    exists: matches.length > 0,
    text: matches.length ? matches[0].text : ""
  };
}

function ensureStaffUserMasterSheet_(ss) {
  let sheet = ss.getSheetByName(STAFF_USER_MASTER_SHEET_NAME);
  const headers = [
    "スタッフ名",
    "利用者名",
    "LINE表記",
    "給与単価",
    "給与交通費",
    "距離km",
    "利用者請求交通費",
    "交通費備考",
    STAFF_ID_HEADER,
    USER_ID_HEADER,
    STAFF_USER_CHART_URL_HEADER
  ];

  if (!sheet) {
    sheet = ss.insertSheet(STAFF_USER_MASTER_SHEET_NAME);
  }

  if (sheet.getLastRow() < 1) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
    return sheet;
  }

  fillMissingHeaders_(sheet, headers.slice(0, 8));
  headers.forEach((header, index) => {
    if (index >= 8) {
      ensureHeaderColumn_(sheet, header);
    }
  });

  return sheet;
}

/**
 * Googleフォームの回答シートから、スタッフマスタに必要な項目だけを追記する
 *
 * 使い方：
 * 1. フォーム回答シートを開く
 * 2. メニューから「スタッフアンケートをスタッフマスタへ取込」を実行
 *
 * 既にスタッフマスタに同じ氏名がある行は追記しない。
 */
function importStaffQuestionnaireToStaffMaster() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const result = importStaffQuestionnaireToStaffMasterCore_(ss);
  SpreadsheetApp.getUi().alert(result.message);
}

function importStaffQuestionnaireToStaffMasterNoUi() {
  const ss = SpreadsheetApp.openById(MAIN_SPREADSHEET_ID);
  return importStaffQuestionnaireToStaffMasterCore_(ss);
}

function importStaffBankQuestionnaireToStaffMaster() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const result = importStaffBankQuestionnaireToStaffMasterCore_(ss);
  SpreadsheetApp.getUi().alert(result.message);
}

function importStaffBankQuestionnaireToStaffMasterNoUi() {
  const ss = SpreadsheetApp.openById(MAIN_SPREADSHEET_ID);
  return importStaffBankQuestionnaireToStaffMasterCore_(ss);
}

function setupUserQuestionnaireAutoImportTrigger() {
  const ui = SpreadsheetApp.getUi();
  const response = ui.alert(
    "利用者登録フォーム自動処理の確認",
    "利用者登録フォームの回答後に、利用者マスタ取込・LINE情報反映・LIFF表示用マスタ更新・管理者へのLINE通知を自動実行するトリガーを設定します。\n\nフォルダ作成や、利用者本人への通知は行いません。\n設定してよろしいですか？",
    ui.ButtonSet.OK_CANCEL
  );

  if (response !== ui.Button.OK) {
    ui.alert("利用者登録フォーム自動処理の設定はキャンセルしました。");
    return;
  }

  const result = setupUserQuestionnaireAutoImportTriggerCore_();
  ui.alert(result.message);
}

function setupUserQuestionnaireAutoImportTriggerNoUi() {
  return setupUserQuestionnaireAutoImportTriggerCore_();
}

function handleUserQuestionnaireFormSubmit(e) {
  return runUserQuestionnaireAutoImportCore_(e);
}

function fillStaffReceiverNamesFromKana() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const result = fillStaffReceiverNamesFromKanaCore_(ss);
  SpreadsheetApp.getUi().alert(result.message);
}

function fillStaffReceiverNamesFromKanaNoUi() {
  const ss = SpreadsheetApp.openById(MAIN_SPREADSHEET_ID);
  return fillStaffReceiverNamesFromKanaCore_(ss);
}

function syncExistingStaffFolderIds() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const result = syncExistingStaffFolderIdsCore_(ss);
  SpreadsheetApp.getUi().alert(result.message);
}

function createAndShareStaffFolders() {
  const ui = SpreadsheetApp.getUi();
  const response = ui.alert(
    "スタッフフォルダ作成・共有の確認",
    "スタッフフォルダIDが空欄のスタッフについて、既存フォルダを確認したうえで、見つからない場合だけ新規フォルダを作成し、Gmailアドレスへ共有します。\n\n休止中スタッフフォルダも確認します。\n実行してよろしいですか？",
    ui.ButtonSet.OK_CANCEL
  );

  if (response !== ui.Button.OK) {
    ui.alert("スタッフフォルダ作成・共有はキャンセルしました。");
    return;
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const result = createAndShareStaffFoldersCore_(ss);
  ui.alert(result.message);
}

function syncExistingStaffFolderIdsNoUi() {
  const ss = SpreadsheetApp.openById(MAIN_SPREADSHEET_ID);
  return syncExistingStaffFolderIdsCore_(ss);
}

function createAndShareStaffFoldersNoUi() {
  const ss = SpreadsheetApp.openById(MAIN_SPREADSHEET_ID);
  return createAndShareStaffFoldersCore_(ss);
}

function setupStaffQuestionnaireAutoImportTrigger() {
  const ui = SpreadsheetApp.getUi();
  const response = ui.alert(
    "スタッフ登録フォーム自動処理の確認",
    "スタッフ登録フォームの回答後に、スタッフマスタ取込・既存フォルダ確認・必要時のスタッフフォルダ作成・Gmail共有・ログ記録を自動実行するトリガーを設定します。\n\n相手には共有通知メールが届く可能性があります。\n設定してよろしいですか？",
    ui.ButtonSet.OK_CANCEL
  );

  if (response !== ui.Button.OK) {
    ui.alert("スタッフ登録フォーム自動処理の設定はキャンセルしました。");
    return;
  }

  const result = setupStaffQuestionnaireAutoImportTriggerCore_();
  ui.alert(result.message);
}

function setupStaffQuestionnaireAutoImportTriggerNoUi() {
  return setupStaffQuestionnaireAutoImportTriggerCore_();
}

function handleStaffQuestionnaireFormSubmit(e) {
  return runStaffQuestionnaireAutoImportCore_(e);
}

function importStaffQuestionnaireToStaffMasterCore_(ss) {
  const sourceSheet = getStaffQuestionnaireSourceSheet_();
  const staffSheet = ss.getSheetByName(STAFF_SHEET_NAME);

  if (!staffSheet) {
    return {
      success: false,
      addedCount: 0,
      skippedCount: 0,
      message: "スタッフマスタシートがありません。"
    };
  }

  if (!sourceSheet) {
    return {
      success: false,
      addedCount: 0,
      skippedCount: 0,
      message:
        "スタッフアンケートの集計スプレッドシートを開けませんでした。\n" +
        "GAS実行アカウントに、アンケート集計スプレッドシートの閲覧権限があるか確認してください。"
    };
  }

  if (sourceSheet.getLastRow() < 2) {
    return {
      success: true,
      addedCount: 0,
      skippedCount: 0,
      message: "取込対象のスタッフアンケート回答はありません。"
    };
  }

  ensureStaffMasterHeaders_(staffSheet);
  ensureStaffMasterProfileColumns_(staffSheet);
  const staffPricingCol = ensureHeaderColumn_(staffSheet, STAFF_PRICING_HEADER);
  ensureHeaderColumn_(staffSheet, STAFF_LINE_LINK_CONFIRM_HEADER);

  const sourceValues = sourceSheet.getDataRange().getValues();
  const sourceHeaderMap = getHeaderColumnMap_(sourceSheet);
  const staffCols = getStaffMasterColumnMap_(staffSheet);
  const staffHeaderMap = getHeaderColumnMap_(staffSheet);
  const existingStaffs = getExistingStaffRowMap_(staffSheet, staffCols.name);
  const rows = [];
  const skipped = [];
  let existingUpdatedCount = 0;
  let profileUpdatedCount = 0;
  let lineMatchedCount = 0;

  for (let i = 1; i < sourceValues.length; i++) {
    const sourceRow = sourceValues[i];
    const staffName = getQuestionnaireStaffName_(sourceRow, sourceHeaderMap);

    if (!staffName) continue;

    const staffKey = normalizeName_(staffName);
    const lineMatch = findLineUserDirectoryByDisplayName_(ss, staffName);

    if (existingStaffs[staffKey]) {
      const updateResult = updateExistingStaffFromQuestionnaire_(
        staffSheet,
        existingStaffs[staffKey].rowNumber,
        staffHeaderMap,
        staffCols,
        sourceRow,
        sourceHeaderMap,
        lineMatch
      );
      if (updateResult.updated) existingUpdatedCount++;
      profileUpdatedCount += updateResult.profileUpdatedCount;
      if (updateResult.lineUpdated) lineMatchedCount++;
      skipped.push(staffName);
      continue;
    }

    const row = createBlankStaffMasterRow_(staffSheet);
    row[staffPricingCol] = PENDING_PRICING;

    row[staffCols.name] = staffName;
    setStaffQuestionnaireValuesToRow_(row, staffHeaderMap, sourceRow, sourceHeaderMap);
    if (lineMatch) {
      setRowValueByHeaders_(row, staffHeaderMap, ["LINE表示名"], lineMatch.displayName, STAFF_COL_LINE_DISPLAY_NAME);
      setRowValueByHeaders_(row, staffHeaderMap, ["LINEユーザーID", "Messaging API LINEユーザーID"], lineMatch.messagingLineUserId, STAFF_COL_LINE_USER_ID);
      setRowValueByHeaders_(row, staffHeaderMap, ["LIFF用LINEユーザーID", "LIFF LINEユーザーID"], lineMatch.liffLineUserId, STAFF_COL_LIFF_LINE_USER_ID);
      if (lineMatch.messagingLineUserId || lineMatch.liffLineUserId) {
        setRowValueByHeaders_(row, staffHeaderMap, [STAFF_LINE_LINK_CONFIRM_HEADER], STAFF_LINE_LINK_PENDING, -1);
      }
      lineMatchedCount++;
    }
    if (staffCols.bankRegistrationStatus >= 0) {
      row[staffCols.bankRegistrationStatus] = "未登録";
    }

    rows.push(row);
    existingStaffs[staffKey] = true;
  }

  if (rows.length > 0) {
    staffSheet
      .getRange(staffSheet.getLastRow() + 1, 1, rows.length, rows[0].length)
      .setValues(rows);
  }

  const idResult = ensureStaffMasterIds_(ss);

  return {
    success: true,
    addedCount: rows.length,
    skippedCount: skipped.length,
    idAddedCount: idResult.addedCount,
    message:
      "スタッフアンケートをスタッフマスタへ取り込みました。\n" +
      "取込元：" + sourceSheet.getParent().getName() + " / " + sourceSheet.getName() + "\n" +
      "追加：" + rows.length + "件\n" +
      "既存のためスキップ：" + skipped.length + "件\n" +
      "既存スタッフの補完：" + existingUpdatedCount + "件\n" +
      "基本情報の補完：" + profileUpdatedCount + "項目\n" +
      "LINE情報を同時反映：" + lineMatchedCount + "件\n" +
      "スタッフID追加：" + idResult.addedCount + "件\n" +
      "振込先情報：初回登録では取り込まず、必要時に別途登録します。\n" +
      "フォルダ管理：既存のスタッフフォルダIDを保持し、自動作成・自動書き換えは行いません。"
  };
}

function getStaffQuestionnaireSourceSheet_() {
  try {
    const sourceSs = SpreadsheetApp.openById(STAFF_QUESTIONNAIRE_SPREADSHEET_ID);
    const sheets = sourceSs.getSheets();

    for (let i = 0; i < sheets.length; i++) {
      if (sheets[i].getSheetId() === STAFF_QUESTIONNAIRE_SHEET_ID) {
        return sheets[i];
      }
    }

    return sheets[0] || null;
  } catch (error) {
    return null;
  }
}

// onlyRowNumber を渡すと、回答シートのその行だけを取り込む（BankFormImport.js の自動取り込み用）。
function importStaffBankQuestionnaireToStaffMasterCore_(ss, onlyRowNumber) {
  const sourceSheet = getStaffBankQuestionnaireSourceSheet_();
  const staffSheet = ss.getSheetByName(STAFF_SHEET_NAME);

  if (!staffSheet) {
    return {
      success: false,
      updatedCount: 0,
      message: "スタッフマスタシートがありません。"
    };
  }

  if (!sourceSheet) {
    return {
      success: false,
      updatedCount: 0,
      message:
        "口座登録フォームの回答スプレッドシートを開けませんでした。\n" +
        "GAS実行アカウントに、口座登録フォーム回答シートの閲覧権限があるか確認してください。"
    };
  }

  if (sourceSheet.getLastRow() < 2) {
    return {
      success: true,
      updatedCount: 0,
      message: "取込対象の口座登録回答はありません。"
    };
  }

  ensureStaffMasterHeaders_(staffSheet);
  ensureStaffMasterBankInfoColumns_(staffSheet);

  const sourceValues = sourceSheet.getDataRange().getValues();
  const sourceHeaderMap = getHeaderColumnMap_(sourceSheet);
  const staffHeaderMap = getHeaderColumnMap_(staffSheet);
  const staffCols = getStaffMasterColumnMap_(staffSheet);
  const existingStaffs = getExistingStaffRowMap_(staffSheet, staffCols.name);
  const unmatched = [];
  const conflicts = [];
  let updatedCount = 0;
  let statusUpdatedCount = 0;
  const rowNumbers = [];

  for (let i = 1; i < sourceValues.length; i++) {
    if (onlyRowNumber && i + 1 !== onlyRowNumber) continue;
    const sourceRow = sourceValues[i];
    const staffName = getQuestionnaireStaffName_(sourceRow, sourceHeaderMap);
    if (!staffName) continue;

    const staffInfo = existingStaffs[normalizeName_(staffName)];
    if (!staffInfo || !staffInfo.rowNumber) {
      unmatched.push(staffName);
      continue;
    }

    const result = updateStaffBankInfoFromQuestionnaire_(
      staffSheet,
      staffInfo.rowNumber,
      staffHeaderMap,
      staffCols,
      sourceRow,
      sourceHeaderMap
    );

    rowNumbers.push(staffInfo.rowNumber);
    if (result.updatedCount > 0) updatedCount++;
    if (result.statusUpdated) statusUpdatedCount++;
    if (result.conflicts.length > 0) {
      conflicts.push(staffName + "：" + result.conflicts.join("、"));
    }
  }

  return {
    success: true,
    updatedCount: updatedCount,
    statusUpdatedCount: statusUpdatedCount,
    unmatchedCount: unmatched.length,
    conflictCount: conflicts.length,
    rowNumbers: rowNumbers,
    message:
      "口座登録フォームをスタッフマスタへ取り込みました。\n" +
      "取込元：" + sourceSheet.getParent().getName() + " / " + sourceSheet.getName() + "\n" +
      "口座情報を更新：" + updatedCount + "件\n" +
      "振込先登録状況を更新：" + statusUpdatedCount + "件\n" +
      "スタッフマスタ未一致：" + unmatched.length + "件" + (unmatched.length ? "\n- " + unmatched.slice(0, 10).join("\n- ") : "") + "\n" +
      "既存値と違うため要確認：" + conflicts.length + "件" + (conflicts.length ? "\n- " + conflicts.slice(0, 10).join("\n- ") : "") + "\n" +
      "注意：受取人名（口座名義カナ）が未入力の場合は、振込先登録状況を「要確認」にします。"
  };
}

function getStaffBankQuestionnaireSourceSheet_() {
  try {
    const sourceSs = SpreadsheetApp.openById(STAFF_BANK_QUESTIONNAIRE_SPREADSHEET_ID);
    const sheets = sourceSs.getSheets();

    for (let i = 0; i < sheets.length; i++) {
      if (sheets[i].getSheetId() === STAFF_BANK_QUESTIONNAIRE_SHEET_ID) {
        return sheets[i];
      }
    }

    return sheets[0] || null;
  } catch (error) {
    return null;
  }
}

function ensureStaffMasterBankInfoColumns_(sheet) {
  [
    "銀行名",
    "支店名"
  ].forEach(header => ensureHeaderColumn_(sheet, header));
}

function fillStaffReceiverNamesFromKanaCore_(ss) {
  const sheet = ss.getSheetByName(STAFF_SHEET_NAME);
  if (!sheet || sheet.getLastRow() < 2) {
    return {
      success: false,
      updatedCount: 0,
      message: "スタッフマスタに更新対象がありません。"
    };
  }

  ensureStaffMasterHeaders_(sheet);
  ensureStaffMasterProfileColumns_(sheet);

  const headerMap = getHeaderColumnMap_(sheet);
  const staffCols = getStaffMasterColumnMap_(sheet);
  const values = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
  const updates = [];
  const skipped = [];

  values.forEach((row, index) => {
    const staffName = String(row[staffCols.name] || "").trim();
    if (!staffName) return;
    if (String(row[staffCols.receiverName] || "").trim()) return;

    const receiverName = buildReceiverNameKanaFromStaffMasterRow_(row, headerMap);
    if (!receiverName) {
      skipped.push(staffName);
      return;
    }

    updates.push({
      rowNumber: index + 2,
      column: staffCols.receiverName + 1,
      value: receiverName
    });
  });

  applyCellUpdates_(sheet, updates);
  const statusResult = updateStaffBankRegistrationStatus_(ss);

  return {
    success: true,
    updatedCount: updates.length,
    skippedCount: skipped.length,
    message:
      "スタッフマスタのカナから受取人名を補完しました。\n" +
      "更新：" + updates.length + "件\n" +
      "カナ未入力のため未更新：" + skipped.length + "件" + (skipped.length ? "\n- " + skipped.slice(0, 10).join("\n- ") : "") + "\n" +
      "振込先登録状況更新：" + statusResult.updatedCount + "件"
  };
}

function setupStaffQuestionnaireAutoImportTriggerCore_() {
  const sourceSs = SpreadsheetApp.openById(STAFF_QUESTIONNAIRE_SPREADSHEET_ID);
  const triggers = ScriptApp.getProjectTriggers();
  let deletedCount = 0;

  triggers.forEach(trigger => {
    if (trigger.getHandlerFunction() === "handleStaffQuestionnaireFormSubmit") {
      ScriptApp.deleteTrigger(trigger);
      deletedCount++;
    }
  });

  ScriptApp
    .newTrigger("handleStaffQuestionnaireFormSubmit")
    .forSpreadsheet(sourceSs)
    .onFormSubmit()
    .create();

  return {
    success: true,
    message:
      "スタッフ登録フォームの自動処理トリガーを設定しました。\n" +
      "既存トリガー削除：" + deletedCount + "件\n" +
      "新規トリガー作成：1件\n" +
      "次回以降、フォーム回答後にスタッフマスタ取込・スタッフフォルダ作成/共有・ログ記録を自動実行します。"
  };
}

function setupUserQuestionnaireAutoImportTriggerCore_() {
  const sourceSs = SpreadsheetApp.openById(USER_QUESTIONNAIRE_SPREADSHEET_ID);
  const triggers = ScriptApp.getProjectTriggers();
  let deletedCount = 0;

  triggers.forEach(trigger => {
    if (trigger.getHandlerFunction() === "handleUserQuestionnaireFormSubmit") {
      ScriptApp.deleteTrigger(trigger);
      deletedCount++;
    }
  });

  ScriptApp
    .newTrigger("handleUserQuestionnaireFormSubmit")
    .forSpreadsheet(sourceSs)
    .onFormSubmit()
    .create();

  return {
    success: true,
    message:
      "利用者登録フォームの自動処理トリガーを設定しました。\n" +
      "既存トリガー削除：" + deletedCount + "件\n" +
      "新規トリガー作成：1件\n" +
      "次回以降、フォーム回答後に利用者マスタ取込・LINE情報反映・LIFF表示用マスタ更新・管理者へのLINE通知を自動実行します。"
  };
}

function runUserQuestionnaireAutoImportCore_(event) {
  const ss = SpreadsheetApp.openById(MAIN_SPREADSHEET_ID);
  const userName = getUserNameFromFormSubmitEvent_(event);
  let importResult = null;
  let lineApplyResult = null;
  let idResult = null;
  let referralResult = null;
  let status = "完了";
  let errorMessage = "";

  try {
    importResult = importUserQuestionnaireToUserMasterCore_(ss);
    if (importResult.success === false) throw new Error(importResult.message);
    updateLineUserDirectoryLinksWithoutAlert_(ss, ensureLineUserDirectorySheet_(ss));
    lineApplyResult = applyLineUserDirectoryToMastersCore_(ss);
    idResult = setupMasterIdColumnsCore_(ss);
    // 紹介者管理は2026-10-24に廃止（フォームの「紹介者」質問も削除済み）。自動処理では何もしない。
    updateLiffDisplayMaster(true, ss);
  } catch (error) {
    status = "失敗";
    errorMessage = error.message;
  }

  appendUserRegistrationLog_(ss, {
    receivedAt: new Date(),
    userName: userName,
    status: status,
    importMessage: importResult ? importResult.message : "",
    lineMessage: lineApplyResult ? lineApplyResult.message : "",
    idMessage: idResult ? idResult.message : "",
    referralMessage: "紹介者管理：2026-10-24に廃止したため処理なし",
    liffMessage: status === "完了" ? "LIFF表示用マスタを更新しました。" : "",
    errorMessage: errorMessage
  });

  // 回答が届いたことを管理者へLINEで知らせる（2026-12-04）。氏名だけを載せ、住所・電話・病名は送らない。
  // 通知に失敗しても取込は終わっているので、結果だけ返して処理は止めない。
  const noticeResult = notifyAdminUserQuestionnaireSubmitted_(
    ss, userName, status, !!(importResult && importResult.success !== false));

  return {
    success: status === "完了",
    status: status,
    userName: userName,
    importResult: importResult,
    lineApplyResult: lineApplyResult,
    idResult: idResult,
    referralResult: referralResult,
    errorMessage: errorMessage,
    noticeResult: noticeResult
  };
}

// 利用申請フォームの回答をLINEで知らせる（送り先は GroupChat.js の sendTeamNotice_）。送るのは氏名と自動処理の結果だけ。
function notifyAdminUserQuestionnaireSubmitted_(ss, userName, status, imported) {
  try {
    const name = String(userName || "").trim() || "（氏名未取得）";
    const lines = [
      "【新規の利用申請】",
      "利用申請フォームに回答がありました。",
      "氏名：" + name,
      "自動処理：" + (status === "完了"
        ? "完了（利用者マスタへ取込済み）"
        : (imported ? "一部失敗（利用者マスタへは取込済み。その後の更新で失敗）" : "失敗（利用者マスタへの取込を確認できません）"))
    ];
    if (status !== "完了") {
      lines.push("「" + USER_REGISTRATION_LOG_SHEET_NAME + "」シートのエラー内容を確認してください。");
    }
    lines.push("内容はフォームの回答シートと「利用者マスタ」で確認してください。");
    const result = sendTeamNotice_(ss, lines.join("\n"));
    return {
      success: !!(result && result.success),
      message: result && result.message ? result.message : (result && result.success ? "管理者へ通知しました。" : "管理者への通知に失敗しました。")
    };
  } catch (error) {
    console.error("notifyAdminUserQuestionnaireSubmitted_ failed: " + (error && error.message ? error.message : error));
    return { success: false, message: "管理者への通知に失敗しました：" + (error && error.message ? error.message : String(error)) };
  }
}

function runStaffQuestionnaireAutoImportCore_(event) {
  const ss = SpreadsheetApp.openById(MAIN_SPREADSHEET_ID);
  const staffName = getStaffNameFromFormSubmitEvent_(event);
  let importResult = null;
  let folderResult = null;
  let status = "完了";
  let errorMessage = "";

  try {
    importResult = importStaffQuestionnaireToStaffMasterCore_(ss);
    folderResult = createAndShareStaffFoldersCore_(ss);
  } catch (error) {
    status = "失敗";
    errorMessage = error.message;
  }

  appendStaffRegistrationLog_(ss, {
    receivedAt: new Date(),
    staffName: staffName,
    status: status,
    importMessage: importResult ? importResult.message : "",
    folderMessage: folderResult ? folderResult.message : "",
    errorMessage: errorMessage
  });

  // 通知に失敗しても取込は終わっているので、結果だけ返して処理は止めない。
  const noticeResult = notifyStaffQuestionnaireSubmitted_(ss, staffName, status);

  return {
    success: status === "完了",
    status: status,
    staffName: staffName,
    importResult: importResult,
    folderResult: folderResult,
    errorMessage: errorMessage,
    noticeResult: noticeResult
  };
}

function getUserNameFromFormSubmitEvent_(event) {
  if (!event || !event.namedValues) return "";

  const namedValues = event.namedValues;
  const getNamedValue = keys => {
    for (let i = 0; i < keys.length; i++) {
      const values = namedValues[keys[i]];
      if (values && values.length > 0 && String(values[0] || "").trim()) {
        return String(values[0] || "").trim();
      }
    }
    return "";
  };

  return getNamedValue(["利用者名", "氏名", "お名前", "名前", "フルネーム"]);
}

function getStaffNameFromFormSubmitEvent_(event) {
  if (!event || !event.namedValues) return "";

  const namedValues = event.namedValues;
  const getNamedValue = keys => {
    for (let i = 0; i < keys.length; i++) {
      const values = namedValues[keys[i]];
      if (values && values.length > 0 && String(values[0] || "").trim()) {
        return String(values[0] || "").trim();
      }
    }
    return "";
  };

  const fullName = getNamedValue(["スタッフ名", "氏名", "お名前", "名前", "フルネーム"]);
  if (fullName) return fullName;

  const familyName = getNamedValue(["姓", "姓（漢字）", "姓(漢字)", "苗字", "名字"]);
  const givenName = getNamedValue(["名", "名（漢字）", "名(漢字)", "名前（名）", "お名前（名）"]);
  return (familyName + givenName).trim();
}

function appendStaffRegistrationLog_(ss, result) {
  const sheet = ensureStaffRegistrationLogSheet_(ss);
  sheet.appendRow([
    result.receivedAt,
    result.staffName,
    result.status,
    result.importMessage,
    result.folderMessage,
    result.errorMessage
  ]);
}

function appendUserRegistrationLog_(ss, result) {
  const sheet = ensureUserRegistrationLogSheet_(ss);
  sheet.appendRow([
    result.receivedAt,
    result.userName,
    result.status,
    result.importMessage,
    result.lineMessage,
    result.idMessage,
    result.referralMessage,
    result.liffMessage,
    result.errorMessage
  ]);
}

function ensureStaffRegistrationLogSheet_(ss) {
  let sheet = ss.getSheetByName(STAFF_REGISTRATION_LOG_SHEET_NAME);
  const headers = [
    "日時",
    "スタッフ名",
    "処理結果",
    "スタッフマスタ取込結果",
    "スタッフフォルダ処理結果",
    "エラー内容"
  ];

  if (!sheet) {
    sheet = ss.insertSheet(STAFF_REGISTRATION_LOG_SHEET_NAME);
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
    return sheet;
  }

  if (sheet.getLastRow() < 1) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
    return sheet;
  }

  fillMissingHeaders_(sheet, headers);

  return sheet;
}

function ensureUserRegistrationLogSheet_(ss) {
  let sheet = ss.getSheetByName(USER_REGISTRATION_LOG_SHEET_NAME);
  const headers = [
    "日時",
    "利用者名",
    "処理結果",
    "利用者マスタ取込結果",
    "LINE情報反映結果",
    "ID列整備結果",
    "紹介者管理結果",
    "LIFF表示更新結果",
    "エラー内容"
  ];

  if (!sheet) {
    sheet = ss.insertSheet(USER_REGISTRATION_LOG_SHEET_NAME);
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
    return sheet;
  }

  if (sheet.getLastRow() < 1) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
    return sheet;
  }

  fillMissingHeaders_(sheet, headers);

  return sheet;
}

function syncExistingStaffFolderIdsCore_(ss) {
  return prepareStaffFolderIdsCore_(ss, {
    createMissing: false,
    shareWithGmail: false,
    processOnlyMissingFolderId: true
  });
}

function createAndShareStaffFoldersCore_(ss) {
  return prepareStaffFolderIdsCore_(ss, {
    createMissing: true,
    shareWithGmail: true,
    processOnlyMissingFolderId: true
  });
}

function prepareStaffFolderIdsCore_(ss, options) {
  const sheet = ss.getSheetByName(STAFF_SHEET_NAME);
  if (!sheet || sheet.getLastRow() < 2) {
    return {
      success: false,
      message: "スタッフマスタに確認対象がありません。"
    };
  }

  ensureStaffMasterHeaders_(sheet);
  ensureStaffMasterProfileColumns_(sheet);

  const headerMap = getHeaderColumnMap_(sheet);
  const staffCols = getStaffMasterColumnMap_(sheet);
  const folderShareStatusCol = getColumnIndex_(headerMap, [STAFF_FOLDER_SHARE_STATUS_HEADER], -1);
  const values = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
  const allFolders = listStaffFoldersForMatching_();
  const updates = [];
  const foundActive = [];
  const foundInactive = [];
  const created = [];
  const shared = [];
  const missing = [];
  const skipped = [];
  const conflicts = [];

  values.forEach((row, index) => {
    const rowNumber = index + 2;
    const staffName = String(row[staffCols.name] || "").trim();
    if (!staffName) return;
    if (options.targetStaffName && normalizeName_(staffName) !== normalizeName_(options.targetStaffName)) return;

    const currentFolderId = String(row[staffCols.payrollFolderId] || "").trim();
    if (options.processOnlyMissingFolderId && currentFolderId && !(options.retryShareExistingFolder && options.shareWithGmail)) return;

    const staffFolderName = buildStaffFolderNameFromRow_(row, headerMap, staffName);
    const gmail = getPreferredGmailAddressFromStaffRow_(row, headerMap);
    let folderInfo = currentFolderId ? findStaffFolderById_(allFolders, currentFolderId) : null;
    if (currentFolderId && !folderInfo) {
      try {
        const folder = DriveApp.getFolderById(currentFolderId);
        folderInfo = {
          id: folder.getId(),
          name: folder.getName(),
          location: "スタッフフォルダID",
          folder: folder
        };
      } catch (error) {
        conflicts.push(staffName + "：スタッフフォルダID確認失敗 " + error.message);
        return;
      }
    }
    const matchResult = folderInfo ? { folderInfo: folderInfo, conflict: false, names: [] } : findStaffFolderMatch_(allFolders, staffFolderName, staffName);

    if (matchResult.conflict) {
      conflicts.push(staffName + "：" + matchResult.names.join(" / "));
      return;
    }

    folderInfo = matchResult.folderInfo;
    if (!folderInfo && options.createMissing) {
      if (!staffFolderName || staffFolderName === staffName) {
        skipped.push(staffName + "（姓・名・資格の確認が必要）");
        return;
      }
      if (!gmail) {
        skipped.push(staffName + "（Gmailアドレス未確認）");
        return;
      }

      const parentFolder = DriveApp.getFolderById(STAFF_FOLDER_PARENT_FOLDER_ID);
      const folder = parentFolder.createFolder(staffFolderName);
      folderInfo = {
        id: folder.getId(),
        name: folder.getName(),
        location: "スタッフ一覧",
        folder: folder
      };
      allFolders.push(folderInfo);
      created.push(staffName + "：" + folderInfo.name);
    }

    if (!folderInfo) {
      missing.push(staffName);
      return;
    }

    if (!currentFolderId) {
      updates.push({
        rowNumber: rowNumber,
        column: staffCols.payrollFolderId + 1,
        value: folderInfo.id
      });
    }

    if (folderInfo.location === "休止中スタッフ") {
      foundInactive.push(staffName + "：" + folderInfo.name);
    } else {
      foundActive.push(staffName + "：" + folderInfo.name);
    }

    if (options.shareWithGmail && !gmail) {
      skipped.push(staffName + "（Gmailアドレス未確認）");
      if (folderShareStatusCol >= 0) {
        updates.push({
          rowNumber: rowNumber,
          column: folderShareStatusCol + 1,
          value: "Gmailアドレス未確認"
        });
      }
      return;
    }

    if (options.shareWithGmail && gmail) {
      const folder = folderInfo.folder || DriveApp.getFolderById(folderInfo.id);
      try {
        folder.addViewer(gmail);
        shared.push(staffName + "：" + gmail);
        if (folderShareStatusCol >= 0) {
          updates.push({
            rowNumber: rowNumber,
            column: folderShareStatusCol + 1,
            value: "共有済：" + gmail
          });
        }
      } catch (error) {
        conflicts.push(staffName + "：共有失敗 " + error.message);
        if (folderShareStatusCol >= 0) {
          updates.push({
            rowNumber: rowNumber,
            column: folderShareStatusCol + 1,
            value: "共有失敗：" + error.message
          });
        }
      }
    }
  });

  applyCellUpdates_(sheet, updates);
  const folderIdUpdateCount = updates.filter(update => update.column === staffCols.payrollFolderId + 1).length;

  return {
    success: true,
    message:
      "スタッフフォルダIDの確認が完了しました。\n" +
      "既存フォルダIDを反映：" + folderIdUpdateCount + "件\n" +
      "既存フォルダ確認（スタッフ一覧）：" + foundActive.length + "件\n" +
      "既存フォルダ確認（休止中）：" + foundInactive.length + "件\n" +
      "新規作成：" + created.length + "件\n" +
      "Gmail共有：" + shared.length + "件\n" +
      "未発見：" + missing.length + "件" + formatResultPreviewLines_(missing) + "\n" +
      "確認が必要：" + (skipped.length + conflicts.length) + "件" + formatResultPreviewLines_(skipped.concat(conflicts))
  };
}

function listStaffFoldersForMatching_() {
  return listStaffFoldersInParent_(STAFF_FOLDER_PARENT_FOLDER_ID, "スタッフ一覧")
    .concat(listStaffFoldersInParent_(INACTIVE_STAFF_FOLDER_ID, "休止中スタッフ"));
}

function findStaffFolderById_(folderInfos, folderId) {
  const targetId = String(folderId || "").trim();
  if (!targetId) return null;
  for (let i = 0; i < folderInfos.length; i++) {
    if (String(folderInfos[i].id || "").trim() === targetId) return folderInfos[i];
  }
  return null;
}

function listStaffFoldersInParent_(parentFolderId, location) {
  const parentFolder = DriveApp.getFolderById(parentFolderId);
  const folders = parentFolder.getFolders();
  const results = [];

  while (folders.hasNext()) {
    const folder = folders.next();
    results.push({
      id: folder.getId(),
      name: folder.getName(),
      location: location,
      folder: folder
    });
  }

  return results;
}

function findStaffFolderMatch_(folderInfos, staffFolderName, staffName) {
  const expectedKey = normalizeName_(staffFolderName);
  const staffKey = normalizeName_(staffName);
  const exactMatches = folderInfos.filter(info => normalizeName_(info.name) === expectedKey);

  if (exactMatches.length === 1) {
    return {
      folderInfo: exactMatches[0],
      conflict: false,
      names: []
    };
  }

  if (exactMatches.length > 1) {
    return {
      folderInfo: null,
      conflict: true,
      names: exactMatches.map(info => info.location + "/" + info.name)
    };
  }

  const nameMatches = folderInfos.filter(info => {
    const folderKey = normalizeName_(info.name);
    return staffKey && folderKey.indexOf(staffKey) === 0;
  });

  if (nameMatches.length === 1) {
    return {
      folderInfo: nameMatches[0],
      conflict: false,
      names: []
    };
  }

  return {
    folderInfo: null,
    conflict: nameMatches.length > 1,
    names: nameMatches.map(info => info.location + "/" + info.name)
  };
}

function buildStaffFolderNameFromRow_(row, headerMap, fallbackStaffName) {
  const familyName = getRowValueByHeaders_(row, headerMap, ["姓（漢字）", "姓(漢字)", "姓"], -1);
  const givenName = getRowValueByHeaders_(row, headerMap, ["名（漢字）", "名(漢字)", "名"], -1);
  const qualification = getRowValueByHeaders_(row, headerMap, ["資格", "職種"], -1);
  const name = familyName && givenName ? familyName + " " + givenName : fallbackStaffName;
  return [name, qualification].filter(value => String(value || "").trim()).join(" ");
}

function getRowValueByHeaders_(row, headerMap, headerNames, fallbackIndex) {
  const columnIndex = getColumnIndex_(headerMap, headerNames, fallbackIndex);
  if (columnIndex < 0 || columnIndex >= row.length) return "";
  return String(row[columnIndex] || "").trim();
}

function getPreferredGmailAddressFromStaffRow_(row, headerMap) {
  const emailText = getRowValueByHeaders_(row, headerMap, ["メールアドレス（Gmail）", "メールアドレス(Gmail)", "メールアドレス", "Gmail"], -1);
  const emails = String(emailText || "").split(/[\s,;、，]+/);

  for (let i = 0; i < emails.length; i++) {
    const email = emails[i].trim();
    if (isGmailAddress_(email)) return email;
  }

  return "";
}

function isGmailAddress_(email) {
  return /^[^@\s]+@gmail\.com$/i.test(String(email || "").trim());
}

function formatResultPreviewLines_(items) {
  if (!items || items.length === 0) return "";
  return "\n- " + items.slice(0, 10).join("\n- ");
}

function updateStaffBankInfoFromQuestionnaire_(sheet, rowNumber, headerMap, staffCols, sourceRow, sourceHeaderMap) {
  const row = sheet.getRange(rowNumber, 1, 1, sheet.getLastColumn()).getValues()[0];
  const updates = [];
  const conflicts = [];

  addBankCellUpdateIfEmpty_(updates, conflicts, row, rowNumber, getColumnIndex_(headerMap, ["銀行名"], -1), getQuestionnaireValue_(sourceRow, sourceHeaderMap, [
    "銀行名",
    "金融機関名",
    "振込先銀行",
    "振込先金融機関"
  ], -1), "銀行名");
  addBankCellUpdateIfEmpty_(updates, conflicts, row, rowNumber, staffCols.bankCode, getQuestionnaireBankCode_(sourceRow, sourceHeaderMap), "銀行コード");
  addBankCellUpdateIfEmpty_(updates, conflicts, row, rowNumber, getColumnIndex_(headerMap, ["支店名"], -1), getQuestionnaireValue_(sourceRow, sourceHeaderMap, [
    "支店名",
    "店舗名",
    "振込先支店"
  ], -1), "支店名");
  addBankCellUpdateIfEmpty_(updates, conflicts, row, rowNumber, staffCols.branchCode, formatQuestionnaireCode_(sourceRow, sourceHeaderMap, [
    "支店番号",
    "支店コード",
    "店舗番号"
  ], 3), "支店番号");
  addBankCellUpdateIfEmpty_(updates, conflicts, row, rowNumber, staffCols.accountType, normalizeAccountType_(getQuestionnaireValue_(sourceRow, sourceHeaderMap, [
    "預金種目",
    "口座種別"
  ], -1)), "預金種目");
  addBankCellUpdateIfEmpty_(updates, conflicts, row, rowNumber, staffCols.accountNumber, formatQuestionnaireCode_(sourceRow, sourceHeaderMap, [
    "口座番号"
  ], 7), "口座番号");
  const receiverName = getQuestionnaireValue_(sourceRow, sourceHeaderMap, [
    "受取人名",
    "口座名義",
    "口座名義カナ",
    "口座名義（カナ）",
    "口座名義(カナ)"
  ], -1) || buildReceiverNameKanaFromStaffMasterRow_(row, headerMap);
  addBankCellUpdateIfEmpty_(updates, conflicts, row, rowNumber, staffCols.receiverName, normalizeReceiverNameKana_(receiverName), "受取人名");

  applyCellUpdates_(sheet, updates);
  updates.forEach(update => {
    row[update.column - 1] = update.value;
  });

  const statusCol = getColumnIndex_(headerMap, [STAFF_BANK_REGISTRATION_STATUS_HEADER], -1);
  let statusUpdated = false;
  if (statusCol >= 0) {
    const nextStatus = getStaffBankRegistrationStatusFromRow_(row, staffCols, conflicts.length > 0);
    const currentStatus = String(row[statusCol] || "").trim();
    if (currentStatus !== nextStatus) {
      sheet.getRange(rowNumber, statusCol + 1).setValue(nextStatus);
      statusUpdated = true;
    }
  }

  return {
    updatedCount: updates.length,
    statusUpdated: statusUpdated,
    conflicts: conflicts
  };
}

function addBankCellUpdateIfEmpty_(updates, conflicts, row, rowNumber, zeroBasedColumn, value, label) {
  const nextValue = String(value || "").trim();
  if (!nextValue || zeroBasedColumn < 0) return;

  const currentValue = String(row[zeroBasedColumn] || "").trim();
  if (!currentValue) {
    updates.push({
      rowNumber: rowNumber,
      column: zeroBasedColumn + 1,
      value: nextValue
    });
    return;
  }

  if (currentValue !== nextValue) {
    conflicts.push(label);
  }
}

function normalizeAccountType_(value) {
  const text = String(value || "").trim();
  if (!text) return "";
  if (text === "1" || text.indexOf("普通") >= 0) return "1";
  if (text === "2" || text.indexOf("当座") >= 0) return "2";
  if (text === "4" || text.indexOf("貯蓄") >= 0) return "4";
  return text;
}

function buildReceiverNameKanaFromQuestionnaire_(row, headerMap) {
  const familyKana = getQuestionnaireValue_(row, headerMap, [
    "姓フリガナ",
    "姓（フリガナ）",
    "姓(フリガナ)",
    "セイ",
    "苗字フリガナ",
    "名字フリガナ"
  ], -1);
  const givenKana = getQuestionnaireValue_(row, headerMap, [
    "名フリガナ",
    "名（フリガナ）",
    "名(フリガナ)",
    "メイ",
    "名前フリガナ"
  ], -1);

  return normalizeReceiverNameKana_([familyKana, givenKana].filter(Boolean).join(" "));
}

function buildReceiverNameKanaFromStaffMasterRow_(row, headerMap) {
  const familyCol = getColumnIndex_(headerMap, ["姓フリガナ"], -1);
  const givenCol = getColumnIndex_(headerMap, ["名フリガナ"], -1);
  const familyKana = familyCol >= 0 ? String(row[familyCol] || "").trim() : "";
  const givenKana = givenCol >= 0 ? String(row[givenCol] || "").trim() : "";

  return normalizeReceiverNameKana_([familyKana, givenKana].filter(Boolean).join(" "));
}

function normalizeReceiverNameKana_(value) {
  return toHalfWidthKana_(String(value || ""))
    .replace(/[　\s]+/g, " ")
    .trim();
}

function toHalfWidthKana_(value) {
  const kanaMap = {
    "ガ": "ｶﾞ", "ギ": "ｷﾞ", "グ": "ｸﾞ", "ゲ": "ｹﾞ", "ゴ": "ｺﾞ",
    "ザ": "ｻﾞ", "ジ": "ｼﾞ", "ズ": "ｽﾞ", "ゼ": "ｾﾞ", "ゾ": "ｿﾞ",
    "ダ": "ﾀﾞ", "ヂ": "ﾁﾞ", "ヅ": "ﾂﾞ", "デ": "ﾃﾞ", "ド": "ﾄﾞ",
    "バ": "ﾊﾞ", "ビ": "ﾋﾞ", "ブ": "ﾌﾞ", "ベ": "ﾍﾞ", "ボ": "ﾎﾞ",
    "パ": "ﾊﾟ", "ピ": "ﾋﾟ", "プ": "ﾌﾟ", "ペ": "ﾍﾟ", "ポ": "ﾎﾟ",
    "ヴ": "ｳﾞ",
    "ア": "ｱ", "イ": "ｲ", "ウ": "ｳ", "エ": "ｴ", "オ": "ｵ",
    "カ": "ｶ", "キ": "ｷ", "ク": "ｸ", "ケ": "ｹ", "コ": "ｺ",
    "サ": "ｻ", "シ": "ｼ", "ス": "ｽ", "セ": "ｾ", "ソ": "ｿ",
    "タ": "ﾀ", "チ": "ﾁ", "ツ": "ﾂ", "テ": "ﾃ", "ト": "ﾄ",
    "ナ": "ﾅ", "ニ": "ﾆ", "ヌ": "ﾇ", "ネ": "ﾈ", "ノ": "ﾉ",
    "ハ": "ﾊ", "ヒ": "ﾋ", "フ": "ﾌ", "ヘ": "ﾍ", "ホ": "ﾎ",
    "マ": "ﾏ", "ミ": "ﾐ", "ム": "ﾑ", "メ": "ﾒ", "モ": "ﾓ",
    "ヤ": "ﾔ", "ユ": "ﾕ", "ヨ": "ﾖ",
    "ラ": "ﾗ", "リ": "ﾘ", "ル": "ﾙ", "レ": "ﾚ", "ロ": "ﾛ",
    "ワ": "ﾜ", "ヲ": "ｦ", "ン": "ﾝ",
    "ァ": "ｧ", "ィ": "ｨ", "ゥ": "ｩ", "ェ": "ｪ", "ォ": "ｫ",
    "ッ": "ｯ", "ャ": "ｬ", "ュ": "ｭ", "ョ": "ｮ",
    "ー": "ｰ", "。": "｡", "「": "｢", "」": "｣", "、": "､", "・": "･",
    "゛": "ﾞ", "゜": "ﾟ"
  };

  return String(value || "")
    .replace(/[ぁ-ん]/g, char => String.fromCharCode(char.charCodeAt(0) + 0x60))
    .replace(/[\u30A1-\u30FA\u30FC\u3001\u3002\u300C\u300D\u30FB]/g, char => kanaMap[char] || char)
    .replace(/[Ａ-Ｚａ-ｚ０-９]/g, char => String.fromCharCode(char.charCodeAt(0) - 0xFEE0));
}

function formatQuestionnaireCode_(row, headerMap, headerNames, length) {
  const value = getQuestionnaireValue_(row, headerMap, headerNames, -1);
  if (!value) return "";
  return formatCode_(value, length);
}

function getStaffBankRegistrationStatusFromRow_(row, staffCols, hasConflict) {
  if (hasConflict) return "要確認";

  const bankFields = [
    String(row[staffCols.bankCode] || "").trim(),
    String(row[staffCols.branchCode] || "").trim(),
    String(row[staffCols.accountNumber] || "").trim(),
    String(row[staffCols.receiverName] || "").trim()
  ];
  const filledCount = bankFields.filter(Boolean).length;

  if (filledCount === bankFields.length) return "登録済";
  if (filledCount > 0) return "要確認";
  return "未登録";
}

function ensureStaffMasterHeaders_(sheet) {
  const headers = [
    "スタッフ名",
    "LINE表示名",
    "LINEユーザーID",
    "LIFF用LINEユーザーID",
    "カレンダーID",
    "銀行コード",
    "支店番号",
    "預金種目",
    "口座番号",
    "受取人名",
    STAFF_FOLDER_ID_HEADER,
    "住所",
    STAFF_BANK_REGISTRATION_STATUS_HEADER
  ];

  if (sheet.getLastRow() < 1) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    return;
  }

  const current = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), headers.length)).getValues()[0];

  applyCellUpdates_(sheet, headers
    .map((header, index) => ({ rowNumber: 1, column: index + 1, value: header }))
    .filter(update => !current[update.column - 1]));
}

function ensureStaffMasterProfileColumns_(sheet) {
  [
    "姓",
    "名",
    "姓フリガナ",
    "名フリガナ",
    "電話番号",
    "メールアドレス",
    STAFF_GMAIL_STATUS_HEADER,
    STAFF_FOLDER_SHARE_STATUS_HEADER,
    "資格",
    "資格取得年",
    "関連資格",
    "最終学歴",
    "職歴",
    "その他(希望等)",
    "生年月日"
  ].forEach(header => ensureHeaderColumn_(sheet, header));
}

function setStaffQuestionnaireValuesToRow_(row, headerMap, sourceRow, sourceHeaderMap) {
  setRowValueByHeaders_(row, headerMap, ["姓"], getQuestionnaireFamilyName_(sourceRow, sourceHeaderMap), -1);
  setRowValueByHeaders_(row, headerMap, ["名"], getQuestionnaireGivenName_(sourceRow, sourceHeaderMap), -1);
  setRowValueByHeaders_(row, headerMap, ["姓フリガナ"], getQuestionnaireValue_(sourceRow, sourceHeaderMap, [
    "姓フリガナ",
    "セイ",
    "苗字フリガナ",
    "名字フリガナ"
  ], -1), -1);
  setRowValueByHeaders_(row, headerMap, ["名フリガナ"], getQuestionnaireValue_(sourceRow, sourceHeaderMap, [
    "名フリガナ",
    "メイ",
    "名前フリガナ"
  ], -1), -1);
  setRowValueByHeaders_(row, headerMap, ["受取人名"], buildReceiverNameKanaFromQuestionnaire_(sourceRow, sourceHeaderMap), STAFF_COL_RECEIVER_NAME);
  setRowValueByHeaders_(row, headerMap, ["住所"], getQuestionnaireValue_(sourceRow, sourceHeaderMap, [
    "住所",
    "現住所",
    "ご住所"
  ], 4), STAFF_COL_ADDRESS);
  setRowValueByHeaders_(row, headerMap, ["電話番号"], getQuestionnaireValue_(sourceRow, sourceHeaderMap, [
    "電話番号",
    "電話",
    "連絡先"
  ], 2), -1);
  const email = getQuestionnaireEmail_(sourceRow, sourceHeaderMap);
  setRowValueByHeaders_(row, headerMap, ["メールアドレス"], email, -1);
  setRowValueByHeaders_(row, headerMap, [STAFF_GMAIL_STATUS_HEADER], getGmailStatus_(email), -1);
  setRowValueByHeaders_(row, headerMap, ["資格"], getQuestionnaireValue_(sourceRow, sourceHeaderMap, ["資格"], 5), -1);
  setRowValueByHeaders_(row, headerMap, ["資格取得年"], getQuestionnaireValue_(sourceRow, sourceHeaderMap, [
    "資格取得年",
    "取得年"
  ], 6), -1);
  setRowValueByHeaders_(row, headerMap, ["関連資格"], getQuestionnaireValue_(sourceRow, sourceHeaderMap, [
    "関連資格",
    "保有資格"
  ], 7), -1);
  setRowValueByHeaders_(row, headerMap, ["最終学歴"], getQuestionnaireValue_(sourceRow, sourceHeaderMap, ["最終学歴"], 8), -1);
  setRowValueByHeaders_(row, headerMap, ["職歴"], getQuestionnaireValue_(sourceRow, sourceHeaderMap, ["職歴"], 9), -1);
  setRowValueByHeaders_(row, headerMap, ["その他(希望等)", "その他", "希望"], getQuestionnaireValue_(sourceRow, sourceHeaderMap, [
    "その他(希望等)",
    "その他",
    "希望"
  ], 10), -1);
  setRowValueByHeaders_(row, headerMap, ["生年月日"], getQuestionnaireValue_(sourceRow, sourceHeaderMap, ["生年月日"], 11), -1);
}

function updateExistingStaffFromQuestionnaire_(sheet, rowNumber, headerMap, staffCols, sourceRow, sourceHeaderMap, lineMatch) {
  const row = sheet.getRange(rowNumber, 1, 1, sheet.getLastColumn()).getValues()[0];
  const updates = [];
  const conflicts = [];
  const profileUpdates = [];

  addQuestionnaireCellUpdateIfEmpty_(profileUpdates, row, rowNumber, headerMap, ["姓"], getQuestionnaireFamilyName_(sourceRow, sourceHeaderMap));
  addQuestionnaireCellUpdateIfEmpty_(profileUpdates, row, rowNumber, headerMap, ["名"], getQuestionnaireGivenName_(sourceRow, sourceHeaderMap));
  addQuestionnaireCellUpdateIfEmpty_(profileUpdates, row, rowNumber, headerMap, ["姓フリガナ"], getQuestionnaireValue_(sourceRow, sourceHeaderMap, [
    "姓フリガナ",
    "セイ",
    "苗字フリガナ",
    "名字フリガナ"
  ], -1));
  addQuestionnaireCellUpdateIfEmpty_(profileUpdates, row, rowNumber, headerMap, ["名フリガナ"], getQuestionnaireValue_(sourceRow, sourceHeaderMap, [
    "名フリガナ",
    "メイ",
    "名前フリガナ"
  ], -1));
  addQuestionnaireCellUpdateIfEmpty_(profileUpdates, row, rowNumber, headerMap, ["受取人名"], buildReceiverNameKanaFromQuestionnaire_(sourceRow, sourceHeaderMap));
  addQuestionnaireCellUpdateIfEmpty_(profileUpdates, row, rowNumber, headerMap, ["住所"], getQuestionnaireValue_(sourceRow, sourceHeaderMap, [
    "住所",
    "現住所",
    "ご住所"
  ], 4));
  addQuestionnaireCellUpdateIfEmpty_(profileUpdates, row, rowNumber, headerMap, ["電話番号"], getQuestionnaireValue_(sourceRow, sourceHeaderMap, [
    "電話番号",
    "電話",
    "連絡先"
  ], 2));
  const email = getQuestionnaireEmail_(sourceRow, sourceHeaderMap);
  addQuestionnaireCellUpdateIfEmpty_(profileUpdates, row, rowNumber, headerMap, ["メールアドレス"], email);
  addQuestionnaireCellUpdateIfEmpty_(profileUpdates, row, rowNumber, headerMap, [STAFF_GMAIL_STATUS_HEADER], getGmailStatus_(email));
  addQuestionnaireCellUpdateIfEmpty_(profileUpdates, row, rowNumber, headerMap, ["資格"], getQuestionnaireValue_(sourceRow, sourceHeaderMap, ["資格"], 5));
  addQuestionnaireCellUpdateIfEmpty_(profileUpdates, row, rowNumber, headerMap, ["資格取得年"], getQuestionnaireValue_(sourceRow, sourceHeaderMap, [
    "資格取得年",
    "取得年"
  ], 6));
  addQuestionnaireCellUpdateIfEmpty_(profileUpdates, row, rowNumber, headerMap, ["関連資格"], getQuestionnaireValue_(sourceRow, sourceHeaderMap, [
    "関連資格",
    "保有資格"
  ], 7));
  addQuestionnaireCellUpdateIfEmpty_(profileUpdates, row, rowNumber, headerMap, ["最終学歴"], getQuestionnaireValue_(sourceRow, sourceHeaderMap, ["最終学歴"], 8));
  addQuestionnaireCellUpdateIfEmpty_(profileUpdates, row, rowNumber, headerMap, ["職歴"], getQuestionnaireValue_(sourceRow, sourceHeaderMap, ["職歴"], 9));
  addQuestionnaireCellUpdateIfEmpty_(profileUpdates, row, rowNumber, headerMap, ["その他(希望等)", "その他", "希望"], getQuestionnaireValue_(sourceRow, sourceHeaderMap, [
    "その他(希望等)",
    "その他",
    "希望"
  ], 10));
  addQuestionnaireCellUpdateIfEmpty_(profileUpdates, row, rowNumber, headerMap, ["生年月日"], getQuestionnaireValue_(sourceRow, sourceHeaderMap, ["生年月日"], 11));

  if (lineMatch) {
    addCellUpdateIfEmpty_(updates, conflicts, row, rowNumber, staffCols.lineDisplayName, lineMatch.displayName, "LINE表示名");
    addCellUpdateIfEmpty_(updates, conflicts, row, rowNumber, staffCols.lineUserId, lineMatch.messagingLineUserId, "LINEユーザーID");
    addCellUpdateIfEmpty_(updates, conflicts, row, rowNumber, staffCols.liffLineUserId, lineMatch.liffLineUserId, "LIFF用LINEユーザーID");
    addStaffLineLinkPendingUpdate_(sheet, staffCols, updates, rowNumber);
  }

  applyCellUpdates_(sheet, profileUpdates.concat(updates));

  return {
    updated: profileUpdates.length + updates.length > 0,
    profileUpdatedCount: profileUpdates.length,
    lineUpdated: updates.length > 0
  };
}

function getQuestionnaireStaffName_(row, headerMap) {
  const fullName = getQuestionnaireValue_(row, headerMap, [
    "スタッフ名",
    "氏名",
    "お名前",
    "名前",
    "フルネーム"
  ], -1);
  if (fullName) return fullName;

  const familyName = getQuestionnaireValue_(row, headerMap, [
    "姓",
    "姓（漢字）",
    "姓(漢字)",
    "苗字",
    "名字"
  ], -1);
  const givenName = getQuestionnaireValue_(row, headerMap, [
    "名",
    "名（漢字）",
    "名(漢字)",
    "名前（名）",
    "お名前（名）"
  ], -1);

  const splitName = (familyName + givenName).trim();
  if (splitName) return splitName;

  return getQuestionnaireValue_(row, headerMap, [], 1);
}

function getQuestionnaireFamilyName_(row, headerMap) {
  const familyName = getQuestionnaireValue_(row, headerMap, [
    "姓",
    "姓（漢字）",
    "姓(漢字)",
    "苗字",
    "名字"
  ], -1);
  const givenName = getQuestionnaireGivenNameRaw_(row, headerMap);

  return familyName && givenName ? familyName : "";
}

function getQuestionnaireGivenName_(row, headerMap) {
  const familyName = getQuestionnaireValue_(row, headerMap, [
    "姓",
    "姓（漢字）",
    "姓(漢字)",
    "苗字",
    "名字"
  ], -1);
  const givenName = getQuestionnaireGivenNameRaw_(row, headerMap);

  return familyName && givenName ? givenName : "";
}

function getQuestionnaireGivenNameRaw_(row, headerMap) {
  return getQuestionnaireValue_(row, headerMap, [
    "名",
    "名（漢字）",
    "名(漢字)",
    "名前（名）",
    "お名前（名）"
  ], -1);
}

function getQuestionnaireEmail_(row, headerMap) {
  return getQuestionnaireValue_(row, headerMap, [
    "Gmailアドレス",
    "Googleアカウント",
    "Googleアカウント（Gmail）",
    "メールアドレス（Gmail）",
    "メールアドレス(Gmail)",
    "メールアドレス",
    "メール",
    "Email"
  ], 3);
}

function getGmailStatus_(email) {
  const text = String(email || "").trim().toLowerCase();
  if (!text) return "";
  return /(^|[\s,;])[^@\s,;]+@gmail\.com($|[\s,;])/.test(text)
    ? "Gmail確認済"
    : "要確認";
}

function addQuestionnaireCellUpdateIfEmpty_(updates, row, rowNumber, headerMap, headerNames, value) {
  const nextValue = String(value || "").trim();
  if (!nextValue) return;

  const column = getColumnIndex_(headerMap, headerNames, -1);
  if (column < 0) return;

  const currentValue = String(row[column] || "").trim();
  if (currentValue) return;

  updates.push({
    rowNumber: rowNumber,
    column: column + 1,
    value: nextValue
  });
}

function getExistingStaffRowMap_(sheet, staffNameCol) {
  const map = {};
  if (!sheet || sheet.getLastRow() < 2) return map;

  const values = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();

  values.forEach((row, index) => {
    const staffName = String(row[staffNameCol] || "").trim();
    if (staffName) {
      map[normalizeName_(staffName)] = {
        rowNumber: index + 2,
        name: staffName
      };
    }
  });

  return map;
}

function getExistingStaffNameMap_(sheet, staffNameCol) {
  const map = {};
  if (!sheet || sheet.getLastRow() < 2) return map;

  const values = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();

  values.forEach(row => {
    const staffName = String(row[staffNameCol] || "").trim();
    if (staffName) map[normalizeName_(staffName)] = true;
  });

  return map;
}

function createBlankStaffMasterRow_(sheet) {
  const length = Math.max(sheet.getLastColumn(), STAFF_COL_ADDRESS + 2);
  return new Array(length).fill("");
}

function updateStaffBankRegistrationStatus_(ss) {
  const sheet = ss.getSheetByName(STAFF_SHEET_NAME);
  if (!sheet || sheet.getLastRow() < 2) return { updatedCount: 0 };

  ensureStaffMasterHeaders_(sheet);

  const cols = getStaffMasterColumnMap_(sheet);
  const statusCol = cols.bankRegistrationStatus >= 0
    ? cols.bankRegistrationStatus
    : ensureHeaderColumn_(sheet, STAFF_BANK_REGISTRATION_STATUS_HEADER);
  const values = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
  const statuses = [];
  let updatedCount = 0;

  values.forEach(row => {
    const staffName = String(row[cols.name] || "").trim();
    const currentStatus = String(row[statusCol] || "").trim();
    const bankFields = [
      String(row[cols.bankCode] || "").trim(),
      String(row[cols.branchCode] || "").trim(),
      String(row[cols.accountNumber] || "").trim(),
      String(row[cols.receiverName] || "").trim()
    ];
    const filledCount = bankFields.filter(Boolean).length;
    const nextStatus = !staffName
      ? ""
      : filledCount === bankFields.length
        ? "登録済"
        : filledCount > 0
          ? "要確認"
          : "未登録";

    statuses.push([nextStatus]);
    if (currentStatus !== nextStatus) updatedCount++;
  });

  if (statuses.length > 0) {
    sheet.getRange(2, statusCol + 1, statuses.length, 1).setValues(statuses);
  }

  return { updatedCount: updatedCount };
}

function getQuestionnaireValue_(row, headerMap, headerNames, fallbackIndex) {
  const col = getColumnIndex_(headerMap, headerNames, fallbackIndex);
  if (col < 0 || col >= row.length) return "";

  return String(row[col] || "").trim();
}

function getQuestionnaireBankCode_(row, headerMap) {
  const explicitBankCode = getQuestionnaireValue_(row, headerMap, [
    "銀行コード",
    "金融機関コード"
  ], -1);

  if (explicitBankCode) {
    return formatCode_(explicitBankCode, 4);
  }

  const bankName = getQuestionnaireValue_(row, headerMap, [
    "銀行名",
    "金融機関名",
    "振込先銀行",
    "振込先金融機関"
  ], 12);

  return getBankCodeByName_(bankName);
}

function getBankCodeByName_(bankName) {
  const normalized = normalizeName_(bankName);
  const map = {
    "ゆうちょ銀行": "9900",
    "三菱UFJ銀行": "0005",
    "三井住友銀行": "0009",
    "みずほ銀行": "0001",
    "りそな銀行": "0010",
    "楽天銀行": "0036",
    "PayPay銀行": "0033",
    "住信SBIネット銀行": "0038",
    "碧海信用金庫": "1560"
  };

  return map[normalized] || "";
}

/**
 * スプレッドシート起動時処理（独自カスタムメニューの設置）
 */
function onOpen() {
  const ui = SpreadsheetApp.getUi();
  // 普段使うものだけを直接並べ、残りは2つのサブメニューに入れる。
  ui.createMenu("📌 自費リハ管理")
    .addItem("🎫 回数券を計算し直す（CSV取込なし）", "recalculateCouponManagement")
    .addItem("🎫 回数券を更新", "runCouponAll")
    .addSeparator()
    .addItem("🔍 給与チェックをやり直す（前月分）", "recheckPayroll")
    .addItem("✅ 給与：確認済み→明細作成・フォルダへ", "approvePayrollAndCreateFiles")
    .addSeparator()
    .addItem("📅 予定・実績照合を更新", "updateScheduleVisitComparison")
    .addItem("利用者・家族のLINEを確認・紐づけ", "openUserLinkDialog")
    .addItem("⚡ LIFF表示用マスタを更新", "updateLiffDisplayMaster")
    .addSeparator()
    .addSubMenu(ui.createMenu("困ったとき・個別の処理")
      .addItem("💰 給与集計だけ更新", "runPayrollSummaryOnly")
      .addItem("📄 給与明細PDF・振込CSVを作成（前月分）", "runPayrollFilesAfterReview")
      .addItem("📁 給与明細PDFをスタッフフォルダへ移動", "movePayrollPdfsToStaffFolders")
      .addSeparator()
      .addItem("📝 利用者アンケートを利用者マスタへ取込", "importUserQuestionnaireToUserMaster")
      .addItem("🏦 口座登録フォームをスタッフマスタへ取込", "importStaffBankQuestionnaireToStaffMaster")
      .addItem("🔤 カナから口座名義を補完", "fillStaffReceiverNamesFromKana")
      .addSeparator()
      .addItem("🧑 LINEユーザー一覧を更新", "updateLineUserDirectoryLinks")
      .addItem("🔗 LINEユーザー一覧をマスタへ反映", "applyLineUserDirectoryToMasters")
      .addSeparator()
      .addItem("📁 既存スタッフフォルダIDを確認・反映", "syncExistingStaffFolderIds")
      .addItem("📁 新規スタッフフォルダを作成・共有", "createAndShareStaffFolders")
      .addSeparator()
      .addItem("✅ データ整備を一括実行", "runDataSetupAll"))
    .addSubMenu(ui.createMenu("初期設定（普段は使わない）")
      .addItem("⚙️ 毎月の給与自動処理を設定", "setupPayrollAutoTrigger")
      .addItem("⚙️ スタッフ登録フォーム自動処理を設定", "setupStaffQuestionnaireAutoImportTrigger")
      .addItem("⚙️ 利用者登録フォーム自動処理を設定", "setupUserQuestionnaireAutoImportTrigger")
      .addItem("⚙️ 口座登録フォーム自動処理を設定", "setupStaffBankFormTrigger")
      .addSeparator()
      .addItem("🔔 同意フォームのLINE通知を設定", "setupConsentFormNoticeTrigger")
      .addItem("🔔 LINE通知先のグループを選ぶ", "setupNoticeGroup")
      .addItem("🏦 入金の自動取り込みを設定", "setupBankDepositImport")
      .addItem("🏦 入金のお知らせを切り替え（お試し／本番）", "toggleBankDepositNotice")
      .addSeparator()
      .addItem("🆔 マスタID列を整える", "setupMasterIdColumns")
      .addItem("📘 重要事項説明マスタを整える", "setupImportantInfoMasterSheet")
      .addItem("料金・報酬区分の列を整える", "setupPricingPolicyColumns")
      .addItem("担当継続1年の昇給設定を作成", "setupAnnualRaiseSheet"))
    .addToUi();
}

function onOpenLegacyMenuReference_() {
  // 非表示にした旧メニュー項目の参照用。必要になれば onOpen に戻せます。
  return [
    "setupUserMasterLineColumns",
    "setupUserStatusColumn",
    "setupAdminMaster",
    "addTestUserForAllStaff",
    "runPayrollAll",
    "createWageLedger",
    "updateDistanceAndTravelCosts",
    "movePayrollPdfsToStaffFolders",
    "importStaffQuestionnaireToStaffMaster"
  ];
}
