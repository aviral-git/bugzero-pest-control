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

/** Run this once by hand. It asks for the permissions, makes the tab and sends you a sample email. */
function setup() {
  tab_();
  sendMail_({
    box: "info",
    subject: "Booking request: Cockroaches",
    phone: "0000000000", // not a real number, in case someone taps Call now
    email: "",
    message:
      "Hi BugZero, I want to book a visit.\n\nPest: cockroaches\nHow bad: A few\nPlace: Home, Panaji\nWhen: Today\n" +
      "More: This is only a sample, to show that the script can send email.\nName: Sample\n\n--\n" +
      "CONSENT RECORD (keep this email)\nSample only, nobody agreed to anything.",
  });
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
      sendMail_({ box: d.box, subject: subject, phone: phone, email: email, message: message });
      sheet.getRange(row, HEAD.length).setValue("yes");
    } catch (err) {
      console.error(err);
    }
  } finally {
    lock.releaseLock();
  }
  return answer_("");
}

function sendMail_(q) {
  const mail = {
    to: Session.getEffectiveUser().getEmail(),
    subject: subject_(q),
    body: q.message, // for mail apps that show plain text only
    htmlBody: design_(q),
    inlineImages: {
      logo: Utilities.newBlob(Utilities.base64Decode(LOGO), "image/png", "bugzero.png"),
      whatsapp: Utilities.newBlob(Utilities.base64Decode(WHATSAPP), "image/png", "whatsapp.png"),
    },
    name: "BugZero website",
  };
  if (q.email) mail.replyTo = q.email; // so that Reply goes to the visitor
  MailApp.sendEmail(mail);
}

/** "Booking request: Asha Naik, Baga - Cockroaches, Rats". Without a name, the phone number stands in for it. */
function subject_(q) {
  const rows = parts_(q.message).rows;
  const answer = (label) => (rows.filter((r) => r[0] === label)[0] || ["", ""])[1].replace(/\s+/g, " ");
  const at = q.subject.indexOf(": ");
  const kind = at > 0 ? q.subject.slice(0, at) : "Message";
  const about = at > 0 ? q.subject.slice(at + 2) : q.subject;
  const who = answer("Name").slice(0, 40) || number_(q.phone);
  // the place reads "Villa, Baga"; two kinds of place have a comma of their own
  const area = answer("Place").replace(/^(Airbnb, homestay|School, college)/, "").split(", ").slice(1).join(", ").slice(0, 40);
  return kind + ": " + who + (area ? ", " + area : "") + " - " + about;
}

function number_(phone) {
  return phone.slice(0, 5) + " " + phone.slice(5);
}

/* ---- The look of the email ---- */

// the words the website puts before each answer, see MESSAGE in frontend/src/lib/enquiry.js
const LABELS = [
  "Pest", "What I noticed", "Size", "How bad", "Place", "When", "Please note", "More", "Name", "About",
  "Work", "I live in", "Two-wheeler licence", "Own two-wheeler", "Languages", "Experience",
];
const TEAM = { info: "General", sales: "Sales", billing: "Billing", hr: "Jobs" };

/** Splits the message into [label, answer] pairs, and the consent record that follows the "--" line. */
function parts_(message) {
  const cut = message.indexOf("\n--\n");
  const main = cut < 0 ? message : message.slice(0, cut);
  const record = message.indexOf("CONSENT RECORD");
  const rows = [];
  main.split("\n").forEach(function (line) {
    if (/^Hi BugZero[.,]/.test(line) || /^I can send a photo\. Please suggest/.test(line)) return;
    const at = line.indexOf(": ");
    const last = rows[rows.length - 1];
    if (at > 0 && LABELS.indexOf(line.slice(0, at)) >= 0) rows.push([line.slice(0, at), line.slice(at + 2)]);
    else if (last && last[0] !== "About") last[1] += "\n" + line;
    else if (line.trim()) rows.push(["Message", line]);
  });
  return {
    rows: rows.map((r) => [r[0], r[1].trim()]).filter((r) => r[1] && r[1] !== "-"),
    consent: record < 0 ? "" : message.slice(record),
  };
}

/** Everything a visitor typed must pass through here before it goes into the email. */
function safe_(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/\n/g, "<br>");
}

/** Mail apps ignore style sheets, so the styles sit on each element and tables hold the layout. */
function design_(q) {
  const FONT = "font-family:Figtree,'Segoe UI',Arial,sans-serif;";
  const p = parts_(q.message);
  const at = q.subject.indexOf(": ");
  const kind = at > 0 ? q.subject.slice(0, at) : "Website message";
  const title = at > 0 ? q.subject.slice(at + 2) : q.subject;
  const number = number_(q.phone);
  const name = (p.rows.filter((r) => r[0] === "Name")[0] || [])[1];
  const button = (href, words, back, edge) =>
    '<td bgcolor="' + back + '" style="border-radius:8px;background:' + back + '"><a href="' + href + '" style="display:inline-block;padding:9px 18px;' + FONT +
    "font-size:14px;line-height:20px;font-weight:600;color:#143B68;text-decoration:none;border:1px solid " + edge + ';border-radius:8px">' + words + "</a></td>";
  const fact = (label, value, size) =>
    '<div style="' + FONT + 'font-size:13px;line-height:18px;color:#545454">' + label + '</div><div style="padding:2px 0 16px;' + FONT + "font-size:" + size +
    'px;line-height:28px;font-weight:700;color:#143B68;word-break:break-word">' + value + "</div>";
  const row = (label, answer) =>
    '<tr><td valign="top" width="34%" style="padding:12px 12px 12px 0;border-top:1px solid #EDF0F1;' + FONT +
    'font-size:14px;line-height:21px;color:#545454">' + safe_(label) + '</td><td valign="top" style="padding:12px 0;border-top:1px solid #EDF0F1;' + FONT +
    'font-size:15px;line-height:21px;color:#143B68;word-break:break-word">' + answer + "</td></tr>";
  const rows = p.rows.filter((r) => r[0] !== "Name").map((r) => row(r[0], safe_(r[1])));
  if (q.email)
    rows.push(row("Email", '<a href="mailto:' + safe_(encodeURIComponent(q.email).replace("%40", "@")) + '" style="color:#3066A4">' + safe_(q.email) + "</a>"));

  return (
    '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<meta name="color-scheme" content="light"></head><body style="margin:0;padding:0;background:#EDF0F1">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#EDF0F1"><tr><td align="center" style="padding:24px 12px">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#FFFFFF" style="max-width:600px;background:#FFFFFF;border-radius:14px;overflow:hidden;text-align:left">' +
    // logo
    '<tr><td style="padding:20px 24px 16px;border-bottom:3px solid #F79E1B"><img src="cid:logo" width="150" height="35" alt="BugZero 24/7" style="display:block;border:0;' +
    FONT + 'font-size:24px;font-weight:800;color:#143B68"></td></tr>' +
    // what it is about
    '<tr><td style="padding:28px 24px 0"><div style="' + FONT + 'font-size:13px;line-height:18px;font-weight:600;color:#3066A4">' + safe_(kind) +
    '</div><h1 style="margin:4px 0 0;' + FONT + 'font-size:22px;line-height:29px;font-weight:700;color:#143B68">' + safe_(title) + "</h1></td></tr>" +
    // who to call
    '<tr><td style="padding:20px 24px 24px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #DDE3E6;border-radius:12px"><tr><td style="padding:20px">' +
    (name ? fact("Name", safe_(name), 22) : "") +
    fact("Phone number", '<a href="tel:+91' + q.phone + '" style="color:#143B68;text-decoration:none">' + number + "</a>", 20) +
    '<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>' + button("tel:+91" + q.phone, "Call now", "#F79E1B", "#F79E1B") +
    '<td width="10" style="font-size:0">&nbsp;</td>' + button("https://wa.me/91" + q.phone, '<img src="cid:whatsapp" width="18" height="18" alt="" style="border:0;vertical-align:-4px;margin-right:7px">WhatsApp', "#FFFFFF", "#C5CFD6") + "</tr></table></td></tr></table></td></tr>" +
    // the answers
    '<tr><td style="padding:0 24px 20px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">' + rows.join("") + "</table></td></tr>" +
    // proof of consent
    (p.consent
      ? '<tr><td bgcolor="#EDF0F1" style="padding:16px 24px;background:#F6F8F8;border-top:1px solid #DDE3E6;' + FONT + 'font-size:12px;line-height:18px;color:#545454">' + safe_(p.consent) + "</td></tr>"
      : "") +
    "</table>" +
    '<div style="padding:16px 12px 0;' + FONT + 'font-size:12px;line-height:18px;color:#545454">' + TEAM[q.box] + " enquiry from the BugZero website. A copy is in your Google Sheet." +
    (q.email ? " Press Reply to write to the visitor." : "") + "</div></td></tr></table></body></html>"
  );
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

// the BugZero logo as a small picture, because mail apps cannot show the SVG of the website
const LOGO =
  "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" +
  "RK5CYII=";

// the WhatsApp picture from the website's own button
const WHATSAPP =
  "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";
