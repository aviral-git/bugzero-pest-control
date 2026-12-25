/**
 * BugZero enquiries. Saves each website enquiry in this Google Sheet, then emails it to the owner of the script.
 * This is a copy to keep with the website. The live one is in the Sheet, under Extensions > Apps Script.
 * How to set it up: see "Set up the enquiry form" in README.md
 *
 * @OnlyCurrentDoc
 */
const TAB = "Enquiries";
const HEAD = ["Received", "Status", "Mailbox", "Subject", "Phone", "Email", "Offers", "Message", "Emailed"];
const PER_HOUR = 60; // more than this in one hour is spam

/** Run this once by hand. It asks for the permissions, makes the tab and sends you a test email. */
function setup() {
  tab_();
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(), "[Website] Test", "The BugZero enquiry script can send email.");
}

function doPost(e) {
  let d;
  try {
    d = JSON.parse(e.postData.contents);
  } catch (err) {
    return answer_("bad");
  }
  if (!d || typeof d !== "object") return answer_("bad");
  if (d.website) return answer_(""); // hidden box filled in: a robot, told nothing
  const phone = text_(d.phone, 20),
    email = text_(d.email, 120),
    subject = text_(d.subject, 150).replace(/\s+/g, " "),
    message = text_(d.message, 6000);
  if (!/^\d{10}$/.test(phone) || !subject || !message) return answer_("bad");
  if (email && !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) return answer_("bad");
  if (["info", "sales", "billing", "hr"].indexOf(d.box) < 0) return answer_("bad");
  if ((message.match(/https?:\/\/|www\.|\[url|<a\s/gi) || []).length > 2) return answer_("links");

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) return answer_("busy");
  let sheet, row;
  try {
    const cache = CacheService.getScriptCache();
    const slot = "n" + Math.floor(Date.now() / 3600000);
    const count = Number(cache.get(slot) || 0);
    if (count >= PER_HOUR) return answer_("busy");
    cache.put(slot, String(count + 1), 3700);

    sheet = tab_();
    row = sheet.getLastRow() + 1;
    if (row > sheet.getMaxRows()) sheet.insertRowAfter(sheet.getMaxRows());
    // the ' makes Google Sheets treat what visitors type as plain text, never as a formula
    const cells = ["New", d.box, subject, phone, email, d.offers === true ? "yes" : "no", message, "no"];
    sheet.getRange(row, 1, 1, HEAD.length).setValues([[new Date()].concat(cells.map((c) => "'" + c))]);
    SpreadsheetApp.flush();

    // The enquiry is safe in the Sheet now. If the email fails, "Emailed" stays "no".
    try {
      const mail = { to: Session.getEffectiveUser().getEmail(), subject: "[Website] " + subject, body: message, name: "BugZero website" };
      if (email) mail.replyTo = email; // so that Reply goes to the visitor
      MailApp.sendEmail(mail);
      sheet.getRange(row, HEAD.length).setValue("yes");
    } catch (err) {
      console.error(err);
    }
  } finally {
    lock.releaseLock();
  }
  return answer_("");
}

function text_(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function tab_() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(TAB);
  if (!sheet) {
    sheet = book.insertSheet(TAB);
    sheet.appendRow(HEAD);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function answer_(why) {
  return ContentService.createTextOutput(JSON.stringify({ ok: !why, why: why })).setMimeType(ContentService.MimeType.JSON);
}
