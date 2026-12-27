import fs from "node:fs";
import { beforeEach, expect, it, vi } from "vitest";

/* runs google/enquiries.gs with stand-ins for the Google services */
const code = fs.readFileSync(new URL("../../../google/enquiries.gs", import.meta.url), "utf8");
let rows, sendEmail, post;
const good = { box: "info", subject: "Hello", message: "Ants", phone: "9800000000", email: "a@b.in", offers: true };

beforeEach(() => {
  rows = [];
  sendEmail = vi.fn();
  const cache = new Map();
  const sheet = {
    appendRow: (r) => rows.push(r),
    setFrozenRows() {},
    getLastRow: () => rows.length,
    getMaxRows: () => 1000,
    getRange: (row, col) => ({
      setValues: ([r]) => (rows[row - 1] = r),
      setValue: (v) => (rows[row - 1][col - 1] = v),
    }),
  };
  const book = { getSheetByName: () => (rows.length ? sheet : null), insertSheet: () => sheet };
  const google = {
    SpreadsheetApp: { getActiveSpreadsheet: () => book, flush() {} },
    MailApp: { sendEmail },
    Session: { getEffectiveUser: () => ({ getEmail: () => "owner@example.com" }) },
    LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock() {} }) },
    CacheService: { getScriptCache: () => ({ get: (k) => cache.get(k) ?? null, put: (k, v) => cache.set(k, v) }) },
    ContentService: { MimeType: {}, createTextOutput: (t) => ({ setMimeType: () => JSON.parse(t) }) },
    Utilities: { base64Decode: (s) => Buffer.from(s, "base64"), newBlob: (bytes, type) => ({ bytes, type }) },
    console: { error() {} },
  };
  const doPost = new Function(...Object.keys(google), `${code}; return doPost;`)(...Object.values(google));
  post = (d) => doPost({ postData: { contents: typeof d === "string" ? d : JSON.stringify(d) } });
});

it("saves and emails an enquiry", () => {
  expect(post(good).ok).toBe(true);
  expect(rows[1].slice(1)).toEqual(["'New", "'info", "'Hello", "'9800000000", "'a@b.in", "'yes", "'Ants", "yes"]);
  expect(sendEmail.mock.calls[0][0]).toMatchObject({ to: "owner@example.com", replyTo: "a@b.in" });
});
it("keeps the enquiry when the email fails", () => {
  sendEmail.mockImplementation(() => {
    throw Error("quota");
  });
  expect(post(good).ok).toBe(true);
  expect(rows[1].at(-1)).toBe("'no");
});
it("designs the email, with a button to call", () => {
  const message = "Hi BugZero, I want to book a visit.\n\nPest: ants\nPlace: Villa, Baga\nMore: Line one\nline two\nName: Asha\n\n" +
    "I can send a photo. Please suggest a plan and a quote for my place.\n\n--\nPhone: 9800000000\n\nCONSENT RECORD (keep this email)\nAgreed: yes";
  post({ ...good, subject: "Booking request: Ants", message });
  const { htmlBody, body, inlineImages } = sendEmail.mock.calls[0][0];
  expect(body).toBe(message);
  for (const s of ['href="tel:+919800000000"', "98000 00000", "Villa, Baga", "Line one<br>line two", ">Name</div>", ">Asha</div>", "Agreed: yes", "a@b.in"])
    expect(htmlBody).toContain(s);
  expect(htmlBody).not.toMatch(/I can send a photo|undefined/);
  for (const id of ["logo", "whatsapp"]) {
    expect(htmlBody).toContain(`src="cid:${id}"`);
    expect(inlineImages[id].bytes.subarray(1, 4).toString()).toBe("PNG");
  }
});
it("says in the subject who wrote, from where and about what", () => {
  const subject = (s, message) => {
    post({ ...good, subject: s, message });
    return sendEmail.mock.calls.at(-1)[0].subject;
  };
  expect(subject("Booking request: Cockroaches, Rats", "Pest: x\nPlace: Villa, Baga\nName: Asha Naik")).toBe(
    "Booking request: Asha Naik, Baga - Cockroaches, Rats",
  );
  expect(subject("Booking request: Ants", "Pest: ants\nPlace: Airbnb, homestay or daily rental, Calangute")).toBe(
    "Booking request: 98000 00000, Calangute - Ants",
  );
  expect(subject("Booking request: Ants", "Place: School, college or hostel\nName: Asha")).toBe("Booking request: Asha - Ants");
  expect(subject("Job application: Technician", "Name: Ravi\nWork: Technician")).toBe("Job application: Ravi - Technician");
  expect(subject("A bill or a record", "About: A bill or a record\nHello\n\nName: Asha")).toBe("Message: Asha - A bill or a record");
});
it("shows what visitors type as plain words, never as code", () => {
  post({ ...good, subject: "<img src=x>", email: "a\"'&b@c.in", message: "About: x\n<script>alert(1)</script>\nName: <b>x</b>" });
  const { htmlBody } = sendEmail.mock.calls[0][0];
  expect(htmlBody).not.toMatch(/<script|<b>x|<img src=x/);
  expect(htmlBody).toContain("&lt;script&gt;alert(1)&lt;/script&gt;");
});
it("never stores a formula", () => {
  post({ ...good, subject: '=IMPORTXML("http://x")' });
  expect(rows[1][3]).toMatch(/^'=/);
});
it("refuses bad data and saves nothing", () => {
  for (const d of ["nonsense", "null", { ...good, phone: "12" }, { ...good, box: "x" }, { ...good, email: "a@b.in,c@d.in" }])
    expect(post(d).why).toBe("bad");
  post({ ...good, website: "robot" });
  expect(rows).toEqual([]);
});
it("stops a flood", () => {
  for (let i = 0; i < 60; i++) post(good);
  expect(post(good).why).toBe("busy");
  expect(rows).toHaveLength(61);
});
