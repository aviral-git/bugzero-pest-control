import consent from "../config/consent.json";
import { FORM_URL, SITE } from "../config/site.js";
import { pestNames } from "./picksStore.js";

const t = (s) => (s || "").trim();
const chosen = (s) => t(s).replace("Please choose", "-") || "-";

/* The phone box takes 10 digits. Browsers often fill in +91 or a 0 first, so those are taken off, not counted. */
export function tenDigits(typed) {
  if (/^\s*\+9?$/.test(typed)) return typed.trim(); // +91 is still being typed
  const digits = typed.replace(/^\s*\+\s*91/, "").replace(/\D/g, "");
  return digits.replace(/^(0|91)(?=\d{10}$)/, "").slice(0, 10);
}

/* the message each form writes for the visitor */
export const MESSAGE = {
  book: (v, picks, clues) => {
    const unsure = picks.includes("unsure");
    const seen = pestNames(picks.filter((p) => p !== "unsure")).map((x) => x.toLowerCase());
    const pests = seen.length
      ? seen.join(", ").replace(/, ([^,]*)$/, " and $1") +
        (unsure ? ", and something I am not sure about" : "")
      : "I am not sure what it is";
    const noticed =
      unsure && clues.length ? `\nWhat I noticed: ${clues.map((c) => c.toLowerCase()).join(", ")}` : "";
    const size = !t(v.size) || /^Choose/.test(v.size) ? "" : `\nSize: ${v.size}`;
    return (
      `Hi BugZero, I want to book a visit.\n\nPest: ${pests}${noticed}${size}\nHow bad: ${v.much}` +
      `\nPlace: ${v.place}${t(v.area) ? `, ${t(v.area)}` : ""}\nWhen: ${v.when}` +
      `${t(v.care) ? `\nPlease note: ${t(v.care)}` : ""}${t(v.more) ? `\nMore: ${t(v.more)}` : ""}` +
      `${t(v.name) ? `\nName: ${t(v.name)}` : ""}\n\nI can send a photo. Please suggest a plan and a quote for my place.`
    );
  },
  career: (v) =>
    `Hi BugZero, I want to work with you.\n\nName: ${t(v.name) || "-"}\nWork: ${v.role}\nI live in: ${t(v.town) || "-"}` +
    `\nTwo-wheeler licence: ${chosen(v.licence)}\nOwn two-wheeler: ${chosen(v.bike)}` +
    `\nLanguages: ${t(v.lang) || "-"}\nExperience: ${t(v.exp) || "-"}`,
  contact: (v) =>
    `Hi BugZero.\n\nAbout: ${v.topic}\n${t(v.more) || "-"}${t(v.name) ? `\n\nName: ${t(v.name)}` : ""}`,
};

/* businesses and short stays: no warranty, and the sales mailbox */
export const isBusiness = (place) =>
  /Restaurant|kitchen|Airbnb|Hotel|Villa|Office|School|Hospital|office|Building/.test(place);

const TOPIC_BOX = {
  "A regular plan for my business": "sales",
  "A site inspection for my business": "sales",
  "A bill or a record": "billing",
};
export const ROUTE = {
  book: (v, picks) => ({
    box: isBusiness(v.place) ? "sales" : "info",
    subject: `Booking request: ${pestNames(picks).join(", ") || "pest control"}`,
  }),
  career: (v) => ({ box: "hr", subject: `Job application: ${v.role}` }),
  contact: (v) => ({ box: TOPIC_BOX[v.topic] || "info", subject: v.topic }),
};
export const BOX_EMAIL = {
  info: SITE.email,
  sales: SITE.emailSales,
  billing: SITE.emailBilling,
  hr: SITE.emailHr,
};

export const consentNote = (kind, offers) =>
  `\n\nConsent given: "${consent.words[kind]}" (notice ${consent.version})` +
  (kind === "career" ? "" : `\nOffers and reminders: ${offers ? "yes" : "no"}`);

const LINK = /https?:\/\/|www\.|\[url|<a\s/gi;
const when = (date) =>
  `${new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "medium", timeZone: "Asia/Kolkata" }).format(date)} IST`;

/* what the mailbox receives: the message, then the proof of consent */
export const mailText = ({ kind, message, phone, email, offers }, date = new Date()) =>
  `${message.slice(0, 4000)}

--
Phone: ${phone}
Email: ${email || "not given"}

CONSENT RECORD (keep this email)
Agreed: yes, box ticked by the sender
Words: ${consent.words[kind]}
Notice version: ${consent.version}
Date and time on the sender's device: ${when(date)}
Offers and reminders: ${offers ? "yes, separate box ticked" : "no"}
Sent from the website form.`;

/* google/enquiries.gs saves the enquiry in our Google Sheet and mails it to us */
export async function sendEnquiry(fields, url = FORM_URL) {
  const { box, subject, message, phone, email, website, offers } = fields;
  if (website) return; // hidden box filled in: a robot, told nothing
  if ((message.match(LINK) || []).length > 2) throw Error("links");
  if (!url) throw Error("setup");
  /* sent as plain text, because Google scripts cannot answer the browser's extra check for JSON */
  const r = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ box, subject, message: mailText(fields), phone, email, offers }),
  });
  const j = await r.json();
  if (!r.ok || !j.ok) throw Error(j.why || "mail");
}

export const sendError = (why) =>
  why === "busy"
    ? "Too many enquiries were sent just now. Please try again later, or use Email."
    : why === "links"
      ? "Please take out the web links and send again."
      : "The enquiry was not sent. Press Email to send the same message from your own app.";
