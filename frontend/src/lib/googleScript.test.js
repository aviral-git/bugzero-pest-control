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
