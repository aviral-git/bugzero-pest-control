import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { fresh, reply } from "../components/chat/brain.js";
import { BOX_EMAIL, consentNote, MESSAGE, ROUTE } from "./enquiry.js";
import { sha256Head } from "./spamCheck.js";
import { nearestTown } from "./towns.js";

describe("spam check", () => {
  it("agrees with a real SHA-256, whatever the length", () => {
    for (let n = 0; n < 200; n++) {
      const s = "1766650000.ab:".repeat(5).slice(0, n % 70) + n;
      expect(sha256Head(s)).toBe(createHash("sha256").update(s).digest().readUInt32BE(0));
    }
  });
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
