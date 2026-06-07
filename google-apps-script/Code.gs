const SHEET_NAME = "Reviews";

function doPost(event) {
  const payload = JSON.parse(event.parameter.payload || "{}");
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const now = new Date();
  const sourceLanguage = payload.source_language || "en";
  const originalReview = payload.review_text || "";
  const reviewEn =
    sourceLanguage === "en" ? originalReview : LanguageApp.translate(originalReview, sourceLanguage, "en");
  const reviewHu =
    sourceLanguage === "hu" ? originalReview : LanguageApp.translate(originalReview, sourceLanguage, "hu");

  sheet.appendRow([
    payload.id || Utilities.getUuid(),
    now,
    sourceLanguage,
    "approved",
    payload.guest_name || "",
    payload.visit_type || "",
    payload.score || "",
    originalReview,
    reviewEn,
    reviewHu,
    payload.gif_url || "",
  ]);

  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(event) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const rows = sheet.getDataRange().getValues();
  const headers = rows.shift();
  const items = rows
    .map((row) =>
      headers.reduce((item, header, index) => {
        item[header] = row[index];
        return item;
      }, {}),
    )
    .filter((item) => item.status === "approved")
    .reverse();
  const body = JSON.stringify({ reviews: items });
  const callback = event.parameter.callback;

  if (callback && /^[A-Za-z_$][0-9A-Za-z_$]*$/.test(callback)) {
    return ContentService.createTextOutput(`${callback}(${body})`)
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }

  return ContentService.createTextOutput(body)
    .setMimeType(ContentService.MimeType.JSON);
}
