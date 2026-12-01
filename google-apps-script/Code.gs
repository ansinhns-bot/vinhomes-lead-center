/** Google Apps Script: nhận lead do Supabase Edge Function gửi và ghi vào Sheet. */
const SHEET_NAME = 'Leads';
function doPost(e) {
  try {
    const data = JSON.parse((e.postData && e.postData.contents) || '{}');
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) sheet.appendRow(['Thời gian','Lead ID','Họ tên','Điện thoại','Dự án','Ngân sách','Mục đích','Nhu cầu','Nguồn','Medium','Campaign','Landing page','Referrer']);
    sheet.appendRow([data.created_at || new Date().toISOString(), data.id || '', data.name || '', data.phone || '', data.project || '', data.budget || '', data.purpose || '', data.message || '', data.source || '', data.medium || '', data.campaign || '', data.landing_page || '', data.referrer || '']);
    return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    console.error(err);
    return ContentService.createTextOutput(JSON.stringify({ok:false})).setMimeType(ContentService.MimeType.JSON);
  }
}
