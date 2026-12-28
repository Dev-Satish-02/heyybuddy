// Heyy Buddy waitlist: Google Apps Script web app.
// Appends one row per signup to the "Buddy Waitlist" sheet, tab "Signups".
// Deploy: see apps-script/README.md. No keys live on the website.

var SHEET_ID = '1s2E7lkRV5NHfJq2zQtWHMvITZGxEOB6IQnkk_CnT_lI';
var TAB = 'Signups';
var EXTRA = ['Interests', 'Glasses', 'First ask'];

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function clean_(v, max) {
  v = String(v == null ? '' : v).replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);
  // keep spreadsheet formulas from running
  if (/^[=+\-@]/.test(v)) v = "'" + v;
  return v;
}

function doPost(e) {
  try {
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // Honeypot: real people leave this empty. Pretend success, save nothing.
    if (d.website) return out_({ ok: true });

    var email = clean_(d.email, 200);
    var name = clean_(d.name, 120);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return out_({ ok: false, error: 'email' });
    if (!name) return out_({ ok: false, error: 'name' });

    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      var sh = SpreadsheetApp.openById(SHEET_ID).getSheetByName(TAB);
      // Add the three extra header cells once, after the existing six.
      if (sh.getRange(1, 7).getValue() === '') sh.getRange(1, 7, 1, 3).setValues([EXTRA]);
      sh.appendRow([
        new Date(),
        email,
        name,
        clean_(d.page, 200),
        clean_(d.referrer, 300),
        clean_(d.ua, 300),
        clean_(d['for'], 100),
        d.glasses ? 'yes' : 'no',
        clean_(d.first, 500)
      ]);
    } finally {
      lock.releaseLock();
    }
    return out_({ ok: true });
  } catch (err) {
    return out_({ ok: false, error: 'server' });
  }
}

function doGet() {
  return out_({ ok: true, service: 'heyybuddy waitlist' });
}
