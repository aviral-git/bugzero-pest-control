import { afterEach, describe, expect, it, vi } from "vitest";
import { fresh, reply } from "../components/chat/brain.js";
import { BOX_EMAIL, consentNote, mailText, MESSAGE, ROUTE, sendEnquiry, tenDigits } from "./enquiry.js";
import { whatsappChat } from "../config/site.js";
import { nearestTown } from "./towns.js";

describe("sending", () => {
  const url = "https://script.google.com/macros/s/x/exec";
  const fields = { kind: "book", box: "sales", subject: "Booking", message: "Hello", phone: "9800000000", email: "a@b.in", website: "", offers: true };
  const answer = (json) => vi.stubGlobal("fetch", vi.fn(async () => ({ ok: true, status: 200, json: async () => json })));
  afterEach(() => vi.unstubAllGlobals());

  it("sends the enquiry with its consent record", async () => {
    answer({ ok: true });
    await sendEnquiry(fields, url);
    const [to, { body }] = fetch.mock.calls[0];
    expect(to).toBe(url);
    expect(JSON.parse(body)).toMatchObject({ box: "sales", subject: "Booking", phone: "9800000000", offers: true });
    expect(JSON.parse(body).message).toContain("CONSENT RECORD");
  });
  it("sends nothing for robots, link spam or a missing address", async () => {
    answer({ ok: true });
    await sendEnquiry({ ...fields, website: "x" }, url);
    await expect(sendEnquiry({ ...fields, message: "http://a http://b http://c" }, url)).rejects.toThrow("links");
    await expect(sendEnquiry(fields, "")).rejects.toThrow("setup");
    expect(fetch).not.toHaveBeenCalled();
  });
  it("never reports a refused enquiry as sent", async () => {
    answer({ ok: false, why: "bad" });
    await expect(sendEnquiry(fields, url)).rejects.toThrow("bad");
    answer({ ok: false, why: "busy" });
    await expect(sendEnquiry(fields, url)).rejects.toThrow("busy");
  });
  it("keeps the proof of consent, in Indian time", () => {
    const text = mailText(fields, new Date("2026-12-25T20:00:00Z"));
    expect(text).toContain("Words: I am 18 or older.");
    expect(text).toMatch(/26 Dec 2026, 01:30:00 IST/);
    expect(text).toContain("Offers and reminders: yes");
  });
});

it("opens WhatsApp with the message typed in", () => {
  const url = new URL(whatsappChat("Hi & hello\nPest: ants"));
  expect(url.origin + url.pathname).toMatch(/^https:\/\/wa\.me\/91\d{10}$/);
  expect(url.searchParams.get("text")).toBe("Hi & hello\nPest: ants");
});

describe("phone box", () => {
  const type = (keys) => [...keys].reduce((now, key) => tenDigits(now + key), "");
  it("stops at 10 digits", () => expect(type("98000 00000123")).toBe("9800000000"));
  it("takes off +91 and 0, typed or pasted", () => {
    for (const s of ["+91 98000 00000", "+919800000000", "09800000000"]) {
      expect(type(s)).toBe("9800000000");
      expect(tenDigits(s)).toBe("9800000000");
    }
    expect(tenDigits("919800000000")).toBe("9800000000");
  });
  it("keeps a number that begins with 91", () => expect(type("9198000000")).toBe("9198000000"));
  it("drops letters", () => expect(type("98a0-0")).toBe("9800"));
});

describe("booking message", () => {
  const v = { place: "Villa", area: "Baga", size: "Choose if you know", much: "A few", when: "Today", care: "", more: "", name: "Asha" };
  it("lists what the visitor chose", () => {
    expect(MESSAGE.book(v, ["rat", "cockroach", "unsure"], ["Droppings"])).toBe(
      "Hi BugZero, I want to book a visit.\n\nPest: cockroaches and rats, and something I am not sure about\n" +
        "What I noticed: droppings\nHow bad: A few\nPlace: Villa, Baga\nWhen: Today\nName: Asha\n\n" +
        "I can send a photo. Please suggest a plan and a quote for my place.",
    );
  });
  it("goes to the right mailbox", () => {
    expect(ROUTE.book(v, ["ant"])).toEqual({ box: "sales", subject: "Booking request: Ants" });
    expect(ROUTE.book({ ...v, place: "House" }, [])).toEqual({ box: "info", subject: "Booking request: pest control" });
    expect(ROUTE.contact({ topic: "A bill or a record" }).box).toBe("billing");
    expect(BOX_EMAIL[ROUTE.career({ role: "x" }).box]).toBe("hr@pestcontrolgoa.in");
  });
  it("only records an answer about offers where the form asks", () => {
    expect(consentNote("contact", true)).toContain("Offers and reminders: yes");
    expect(consentNote("career", false)).not.toContain("Offers");
  });
});

it("finds the nearest town", () => expect(nearestTown(15.49, 73.83).town).toBe("Panaji"));

describe("chat assistant", () => {
  const ask = (text, st = fresh()) => reply(text, st);
  it("puts emergencies first", () => expect(ask("my son swallowed the gel bait").kind).toBe("urgent"));
  it("knows pests in Hindi", () => expect(ask("khatmal in my bed").id).toBe("bedbug"));
  it("does not guess", () => expect(ask("who is the president").kind).toBe("none"));
  it("takes a booking", () => {
    const st = fresh();
    reply("", st, "@book");
    reply("ants", st);
    reply("", st, "place:home");
    expect(reply("Porvorim", st).href.h).toBe("book.html?pest=ant&place=home&area=Porvorim");
  });
});
