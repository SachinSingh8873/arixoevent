/**
 * Google Apps Script for Arixo Event (arixoevent.in)
 * --------------------------------------------------
 * 1. Open your Google Sheet -> Extensions -> Apps Script
 * 2. Paste this entire file and click Save.
 * 3. Click Deploy -> New deployment -> Type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy the Web App URL and set it as GOOGLE_SHEET_WEBHOOK_URL in .env.local
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Auto-create header row if the sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Timestamp (IST)",
        "Reference ID",
        "Form Type",
        "Mode",
        "City",
        "Category / Topic",
        "Full Name",
        "Company",
        "Email",
        "Phone / WhatsApp",
        "Message"
      ]);
      sheet.getRange(1, 1, 1, 11).setFontWeight("bold");
    }

    var data = JSON.parse(e.postData.contents || "{}");
    var istTime = Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyy-MM-dd HH:mm:ss");

    sheet.appendRow([
      istTime,
      data.referenceId || "",
      data.kind || "",
      data.mode || "",
      data.city || "",
      data.category || data.topic || "",
      data.fullName || "",
      data.company || "",
      data.email || "",
      data.phone || "",
      data.message || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, referenceId: data.referenceId || "" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
