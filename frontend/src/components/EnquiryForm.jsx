import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router";
import consent from "../config/consent.json";
import { ALL_PESTS, CLUES } from "../config/pests.js";
import { SITE } from "../config/site.js";
import {
  BOX_EMAIL,
  consentNote,
  isBusiness,
  MESSAGE,
  ROUTE,
  sendEnquiry,
  sendError,
  tenDigits,
} from "../lib/enquiry.js";
import { takeEarlyInput } from "../lib/earlyInput.js";
import { addPick, clearChoices, getChoices, setPlace, togglePick, useChoices } from "../lib/picksStore.js";
import { locate } from "../lib/towns.js";
import PestIcon from "./PestIcon.jsx";

const PLACES = [
  "Apartment",
  "House",
  "Restaurant or cafe",
  "Cloud kitchen",
  "Commercial kitchen or canteen",
  "Airbnb, homestay or daily rental",
  "Hotel or guest house",
  "Villa",
  "Office or shop",
  "School, college or hostel",
  "Hospital or clinic",
  "Government office",
  "Building site",
  "Other",
];
const SIZES = [
  "Choose if you know",
  "1 RK or studio",
  "1 BHK",
  "2 BHK",
  "3 BHK",
  "4 BHK or bigger",
  "House or villa, ground floor",
  "House or villa, two floors or more",
  "Shop, office or kitchen",
  "Other",
];
const HOW_BAD = ["Not sure", "A few", "Many, or for a long time"];
const WHEN = ["As soon as possible", "Today", "Tomorrow", "This week", "This month"];
const TOPICS = [
  "A question before booking",
  "A site inspection for my business",
  "A regular plan for my business",
  "A change to my booking",
  "A bill or a record",
  "A complaint",
  "Something else",
];
const ROLES = [
  "Pest control technician, North Goa",
  "Pest control technician, South Goa",
  "Pest control supervisor",
  "Something else",
];
const YES_NO = ["Please choose", "Yes", "No"];

/* ?place=... in links to the booking page */
const PLACE_CODES = {
  food: "Restaurant or cafe",
  cloud: "Cloud kitchen",
  stay: "Airbnb, homestay or daily rental",
  hotel: "Hotel or guest house",
  home: "House",
  villa: "Villa",
  office: "Office or shop",
};

const START = {
  book: {
    place: PLACES[0],
    area: "",
    size: SIZES[0],
    much: HOW_BAD[0],
    when: WHEN[0],
    name: "",
    care: "",
    more: "",
  },
  contact: { name: "", topic: TOPICS[0], more: "" },
  career: { name: "", role: ROLES[0], town: "", licence: YES_NO[0], bike: YES_NO[0], lang: "", exp: "" },
};

function Field({ form, name, label, options, rows, children, ...rest }) {
  const props = {
    id: `f-${name}`,
    name,
    ref: (el) => {
      form.inputs.current[name] = el;
    },
    value: form.values[name],
    onChange: (e) => form.set(name, e.target.value),
    "aria-invalid": form.invalid === name || undefined,
    ...rest,
  };
  const control = options ? (
    <select {...props}>
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  ) : rows ? (
    <textarea rows={rows} {...props} />
  ) : (
    <input type="text" {...props} />
  );
  return (
    <div className="f">
      <label htmlFor={props.id}>{label}</label>
      {children ? children(control) : control}
    </div>
  );
}

function BookingFields({ form, clues, setClues }) {
  const { picks } = useChoices();
  const [search] = useSearchParams();
  const [townNote, setTownNote] = useState("");
  const [locating, setLocating] = useState(false);

  /* fill in what the link, the game or the chat already told us */
  useEffect(() => {
    const pest = search.get("pest");
    if (ALL_PESTS.some((p) => p.id === pest)) addPick(pest);
    const place = PLACE_CODES[search.get("place")] || getChoices().place;
    if (PLACES.includes(place)) form.set("place", place);
    if (search.get("area")) form.set("area", search.get("area").slice(0, 60));
    if (search.get("plan")) {
      form.set("when", "This month");
      form.set("more", (now) => now || "I would like a quote for a yearly plan (AMC).");
    }
  }, [search]);

  useEffect(() => {
    if (form.sent) setTownNote("");
  }, [form.sent]);

  const findTown = async () => {
    setLocating(true);
    setTownNote("Tap Allow if your browser asks.");
    const { town, say } = await locate();
    if (town) form.set("area", town);
    setTownNote(say);
    setLocating(false);
  };

  const { place, much } = form.values;
  const heavy = /Many/.test(much);
  return (
    <>
      <fieldset>
        <legend>What did you see?</legend>
        <div className="chips" id="chips">
          {ALL_PESTS.map((p) => (
            <div key={p.id}>
              <input
                type="checkbox"
                id={`c-${p.id}`}
                checked={picks.includes(p.id)}
                onChange={() => togglePick(p.id)}
              />
              <label htmlFor={`c-${p.id}`}>
                <PestIcon id={p.id} />
                {p.n}
              </label>
            </div>
          ))}
        </div>
      </fieldset>
      <fieldset id="clues" hidden={!picks.includes("unsure")}>
        <legend>No problem. What did you notice?</legend>
        <p className="m">Tick anything that fits, or skip this. A photo on WhatsApp helps us most.</p>
        <div className="chips" id="cluebox">
          {CLUES.map((c, i) => (
            <div key={c}>
              <input
                type="checkbox"
                id={`k-${i}`}
                checked={clues.includes(c)}
                onChange={(e) =>
                  setClues(CLUES.filter((x) => (x === c ? e.target.checked : clues.includes(x))))
                }
              />
              <label htmlFor={`k-${i}`}>{c}</label>
            </div>
          ))}
        </div>
      </fieldset>
      <div className="two">
        <Field
          form={form}
          name="place"
          label="Type of place"
          options={PLACES}
          onChange={(e) => {
            form.set("place", e.target.value);
            setPlace(e.target.value);
          }}
        />
        <Field
          form={form}
          name="area"
          label="Your area"
          placeholder="Town or village"
          autoComplete="address-level2"
          onChange={(e) => {
            form.set("area", e.target.value);
            setTownNote("");
          }}
        >
          {(input) => (
            <>
              <div className="locw">
                {input}
                <button type="button" className="loc" id="loc" disabled={locating} onClick={findTown}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M12 21s-7-6-7-11.5a7 7 0 0 1 14 0C19 15 12 21 12 21z" />
                    <circle cx="12" cy="9.5" r="2.5" />
                  </svg>
                  Locate me
                </button>
              </div>
              <p className="locn" id="locn" role="status">
                {townNote}
              </p>
            </>
          )}
        </Field>
      </div>
      <div className="two">
        <Field form={form} name="size" label="Size of the place" options={SIZES} />
        <Field form={form} name="much" label="How bad is it?" options={HOW_BAD} />
      </div>
      <div className="two">
        <Field form={form} name="when" label="When?" options={WHEN} />
        <Field form={form} name="name" label="Your name" />
      </div>
      <p className="hint" id="hint" hidden={!heavy && !isBusiness(place)}>
        {heavy
          ? "For a heavy infestation we may advise one re-service about 20 days later. It is charged, and there is no warranty for heavy infestations."
          : "Commercial places and short stays do not have a warranty. A regular plan works better."}{" "}
        <Link to="/refunds.html#warranty">Why?</Link>
      </p>
      <div>
        <Field
          form={form}
          name="care"
          label="Children, pregnancy, asthma or pets?"
          placeholder="For example, one cat"
        />
      </div>
      <Field
        form={form}
        name="more"
        label="Anything else? (optional)"
        rows={3}
        placeholder="Where you saw it, floor, parking"
      />
    </>
  );
}

const ContactFields = ({ form }) => (
  <>
    <Field form={form} name="name" label="Your name" />
    <Field form={form} name="topic" label="What is it about?" options={TOPICS} />
    <Field form={form} name="more" label="Your message" rows={3} placeholder="Write it here" />
  </>
);

const CareerFields = ({ form, defaultRole }) => (
  <>
    <Field form={form} name="name" label="Your name" />
    <div className="two">
      <Field
        form={form}
        name="role"
        label="Which job?"
        options={defaultRole ? [defaultRole, ...ROLES.filter((r) => r !== defaultRole)] : ROLES}
      />
      <Field form={form} name="town" label="Where you live" placeholder="For example, Mapusa" />
    </div>
    <div className="two">
      <Field form={form} name="licence" label="Valid two-wheeler licence?" options={YES_NO} />
      <Field form={form} name="bike" label="Your own two-wheeler?" options={YES_NO} />
    </div>
    <Field
      form={form}
      name="lang"
      label="Languages you speak"
      placeholder="For example, Konkani, Hindi, English"
    />
    <Field
      form={form}
      name="exp"
      label="Your experience"
      rows={3}
      placeholder="Past jobs and years. New to this work? Say so."
    />
  </>
);

/* The booking, contact and job forms. All three write one message and send it the same way. */
export default function EnquiryForm({ kind, defaultRole }) {
  const { picks } = useChoices();
  const empty = () => ({
    ...START[kind],
    ...(defaultRole && { role: defaultRole }),
    phone: "",
    email: "",
    website: "", // hidden from people: only robots fill it in
  });
  const [values, setValues] = useState(empty);
  const [clues, setClues] = useState([]);
  const [agreed, setAgreed] = useState(false); // never ticked for the visitor
  const [offers, setOffers] = useState(false);
  const [invalid, setInvalid] = useState("");
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState("idle");
  const inputs = useRef({});

  const set = (name, value) => {
    setValues((v) => ({ ...v, [name]: typeof value === "function" ? value(v[name]) : value }));
    setInvalid((now) => (now === name ? "" : now));
  };
  const form = { values, set, invalid, inputs, sent: sending === "sent" };

  useEffect(() => {
    const early = takeEarlyInput();
    if (early.fields.phone) early.fields.phone = tenDigits(early.fields.phone);
    setValues((v) => ({ ...v, ...early.fields }));
    early.pests.forEach(addPick);
  }, []);

  useEffect(() => {
    document.body.classList.add("hasform");
    /* coming back with the browser's Back button must not bring the ticks back */
    const untick = () => {
      setAgreed(false);
      setOffers(false);
    };
    addEventListener("pageshow", untick);
    return () => {
      document.body.classList.remove("hasform");
      removeEventListener("pageshow", untick);
    };
  }, []);

  useEffect(() => {
    if (sending !== "sent") return;
    const t = setTimeout(() => setSending("idle"), 8000);
    return () => clearTimeout(t);
  }, [sending]);

  const message = MESSAGE[kind](values, picks, clues);
  const { box, subject } = ROUTE[kind](values, picks);
  const phone = values.phone.trim(),
    email = values.email.trim();
  const phoneReady = phone.replace(/\D/g, "").length === 10;
  const whole = `${message}${phone ? `\nPhone: ${phone}` : ""}${consentNote(kind, offers)}`;

  const fail = (text, field) => {
    setStatus({ text });
    if (field) {
      setInvalid(field);
      inputs.current[field].focus();
    }
    return false;
  };
  const checkConsent = () => agreed || fail("Please tick the first box to agree before you send.", "ok");

  async function send() {
    if (sending !== "idle") return;
    if (!phoneReady)
      return fail("Add a phone number with 10 digits, so that we can reply.", "phone");
    if (email && !inputs.current.email.checkValidity())
      return fail("Check the email address, or leave it empty.", "email");
    if (kind === "contact" && !values.more.trim()) return fail("Write a short message first.", "more");
    if (!checkConsent()) return;
    setSending("sending");
    try {
      await sendEnquiry({ kind, box, subject, message, phone, email, website: values.website, offers });
      setStatus({ good: true, text: `Enquiry sent. We will reply on ${"*".repeat(6)}${phone.slice(-4)}.` });
      setSending("sent");
      /* start again with an empty form */
      setValues(empty());
      setClues([]);
      setInvalid("");
      setAgreed(false);
      setOffers(false);
      if (kind === "book") clearChoices();
    } catch (e) {
      fail(sendError(e.message));
      setSending("idle");
    }
  }
  /* the short link cannot carry the message, so it is copied for the visitor to paste */
  async function whatsapp() {
    if (!checkConsent()) return;
    let copied = true;
    try {
      await navigator.clipboard.writeText(whole);
    } catch {
      copied = false;
    }
    setStatus({
      plain: true,
      text: copied
        ? "Your message is copied. Paste it in the WhatsApp chat and press send."
        : "WhatsApp is open. Tell us there what you need, or use Send enquiry.",
    });
    if (!window.open(SITE.whatsapp, "_blank")) location.href = SITE.whatsapp;
  }
  const mail = (e) => {
    e.preventDefault();
    if (!checkConsent()) return;
    const body = encodeURIComponent(whole.replace(/\n/g, "\r\n"));
    location.href = `mailto:${BOX_EMAIL[box]}?subject=${encodeURIComponent(subject)}&body=${body}`;
  };

  const Fields = { book: BookingFields, contact: ContactFields, career: CareerFields }[kind];
  return (
    <div className="w bk">
      <div>
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
        >
          <Fields form={form} clues={clues} setClues={setClues} defaultRole={defaultRole} />
          <div className="two">
            <Field
              form={form}
              name="phone"
              label="Phone or WhatsApp number"
              type="tel"
              autoComplete="tel"
              placeholder="10 digits, so that we can reply"
              onChange={(e) => form.set("phone", tenDigits(e.target.value))}
            />
            <Field form={form} name="email" label="Email (optional)" type="email" autoComplete="email" />
          </div>
          <div className="hp" aria-hidden="true">
            <label htmlFor="f-website">Leave this empty</label>
            <input
              id="f-website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={values.website}
              onChange={(e) => set("website", e.target.value)}
            />
          </div>
        </form>
      </div>
      <div className="msg">
        <h2 className="h3">Send it to us</h2>
        <details className="see">
          <summary>See the message we will get</summary>
          <p className="out">{message}</p>
        </details>
        <div className="agree">
          <div className="ck">
            <input
              ref={(el) => {
                inputs.current.ok = el;
              }}
              type="checkbox"
              id="f-ok"
              autoComplete="off"
              required
              aria-describedby="ok-n"
              aria-invalid={invalid === "ok" || undefined}
              checked={agreed}
              onChange={(e) => {
                setAgreed(e.target.checked);
                setInvalid("");
                setStatus(null);
              }}
            />
            <label htmlFor="f-ok">{consent.words[kind]}</label>
          </div>
          {kind !== "career" && (
            <div className="ck">
              <input
                type="checkbox"
                id="f-offers"
                autoComplete="off"
                checked={offers}
                onChange={(e) => setOffers(e.target.checked)}
              />
              <label htmlFor="f-offers">
                Optional: send me offers and pest reminders by phone, WhatsApp, SMS or email.
              </label>
            </div>
          )}
          <p className="note" id="ok-n">
            You can withdraw your consent at any time by writing to{" "}
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.{" "}
            <Link to="/privacy.html#consent">Read the full consent notice</Link>
          </p>
        </div>
        <div className="sendrow">
          <button
            className="btn enq"
            type="button"
            disabled={!phoneReady || !agreed || sending !== "idle"}
            onClick={send}
          >
            {{ idle: "Send enquiry", sending: "Sending", sent: "Sent" }[sending]}
          </button>
          <div className="alt">
            <button className="btn ghost2 send" type="button" onClick={whatsapp}>
              WhatsApp
            </button>
            <a className="btn ghost2 mail" href={`mailto:${BOX_EMAIL[box]}`} onClick={mail}>
              Email
            </a>
          </div>
        </div>
        <p
          className={`note stat${!status || status.plain ? "" : status.good ? " good" : " bad"}`}
          role="status"
        >
          {status?.good && <img className="face" src="/face-laugh.webp" alt="" width="120" height="120" />}
          {status?.text}
        </p>
        <p className="note to">Goes to {BOX_EMAIL[box]}</p>
        <p className="note">
          Send enquiry reaches our inbox through Google. WhatsApp and Email open your own app
          first.
        </p>
      </div>
    </div>
  );
}
