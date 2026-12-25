import consent from "../config/consent.json";
import { SITE } from "../config/site.js";
import { pestNames } from "./picksStore.js";
import { takeTicket } from "./spamCheck.js";

const t = (s) => (s || "").trim();
const chosen = (s) => t(s).replace("Please choose", "-") || "-";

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

export async function sendEnquiry(fields) {
  const attempt = async () => {
    const { ticket, answer } = await takeTicket();
    const r = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...fields, consent: true, version: consent.version, ticket, answer }),
    });
    return r.json();
  };
  let j = await attempt();
  if (!j.ok && j.why === "check") j = await attempt(); // the server restarted since the ticket was made
  if (!j.ok) throw Error(j.why);
}

export const sendError = (why) =>
  why === "busy"
    ? "You have sent several enquiries already. Please wait 10 minutes, or use Email."
    : why === "links"
      ? "Please take out the web links and send again."
      : "The enquiry was not sent. Press Email to send the same message from your own app.";
