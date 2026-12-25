import { createContext, use, useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { SITE } from "../../config/site.js";
import { fresh, reply } from "./brain.js";

/* Ask BugZero. Answers come from knowledge.js, inside the browser. Nothing typed here is sent anywhere
   unless the AI option is on (SITE.ai) and the visitor agrees to it in the chat. */
const KEY = "bzchat";
const FACE = {
  urgent: "care",
  complaint: "care",
  stillsee: "care",
  none: "think",
  pestmenu: "think",
  planner: "think",
  thanks: "laugh",
  hello: "laugh",
};
const HELLO = {
  m: ["Namaste! I am the BugZero assistant. Tell me what you are seeing, or pick a question."],
  c: [
    { t: "Help me find my pest", go: "pestmenu" },
    { t: "How do I get a quote?", go: "price" },
    { t: "Which plan fits me?", go: "planner" },
    { t: "Is it safe for children?", go: "kids" },
    { t: "Book a visit", go: "@book" },
  ],
  id: "hello",
};
const ASK_FIRST = {
  m: [
    "I do not have that one ready. Shall I ask our AI helper? It sends this question to an AI service outside our website. Please leave out names, numbers and health details.",
  ],
  c: [
    { t: "Yes, ask it", go: "ai:yes" },
    { t: "No, talk to a person", go: "human" },
  ],
  kind: "none",
};
const NO_AI = {
  m: ["I am sorry, I could not reach it. Our team can help. [Send us a message](contact.html#write)."],
  c: [{ t: "Talk to a person", go: "human" }],
  kind: "none",
};
const phone = () => matchMedia("(max-width:700px)").matches;
const pageLink = (h) => "/" + h.replace(/^index\.html/, "");

/* only bold, line breaks and links to our own pages, never raw HTML */
function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    let m = part.match(/^\*\*(.+)\*\*$/);
    if (m) {
      return /^[\d ]{3,}$/.test(m[1]) ? (
        <a key={i} href={`tel:${m[1].replace(/ /g, "")}`}>
          {m[1]}
        </a>
      ) : (
        <b key={i}>{m[1]}</b>
      );
    }
    m = part.match(/^\[(.+)\]\((.+)\)$/);
    if (m && /^[\w-]+\.html([?#][\w=&%.-]*)?$/.test(m[2])) {
      return (
        <Link key={i} to={pageLink(m[2])}>
          {m[1]}
        </Link>
      );
    }
    return part.split("\n").flatMap((line, j) => (j ? [<br key={`${i}-${j}`} />, line] : [line]));
  });
}

const ChatContext = createContext(null);
export const useChat = () => use(ChatContext);

export function ChatProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState([]);
  const [chips, setChips] = useState([]);
  const [face, setFace] = useState("wink");
  const [waiting, setWaiting] = useState(false);
  const brain = useRef(null); // what the assistant remembers in this chat
  const entries = useRef([]);
  const turn = useRef(0); // a newer answer cancels an older one
  const button = useRef(null),
    input = useRef(null),
    close = useRef(null),
    list = useRef(null),
    last = useRef(null);
  const { key } = useLocation();

  const push = (entry) => {
    entries.current = [...entries.current, entry].slice(-40);
    setLog(entries.current);
  };
  const save = () => {
    try {
      sessionStorage.setItem(KEY, JSON.stringify({ v: 1, st: brain.current, log: entries.current }));
    } catch {
      /* storage blocked: the chat lasts until the page closes */
    }
  };

  useEffect(() => {
    brain.current = fresh();
    try {
      const saved = JSON.parse(sessionStorage.getItem(KEY) || "null");
      if (saved?.v === 1 && saved.log.length) {
        brain.current = saved.st;
        entries.current = saved.log;
        setLog(saved.log);
        setChips(saved.log.at(-1).c || []);
      }
    } catch {
      /* nothing saved */
    }
  }, []);

  function show(r, wait) {
    const id = ++turn.current;
    setChips([]);
    const put = () => {
      if (id !== turn.current) return;
      setWaiting(false);
      push({ t: r.m, href: r.href, c: r.c });
      setChips(r.c || []);
      setFace(FACE[r.kind] || FACE[r.id] || "wink");
      save();
    };
    if (!wait || matchMedia("(prefers-reduced-motion:reduce)").matches) return put();
    setWaiting(true);
    setTimeout(put, wait);
  }

  async function askServer(question, otherwise) {
    const history = entries.current
      .filter((e) => !e.href)
      .slice(-7, -1)
      .map((e) => ({
        role: e.me ? "user" : "assistant",
        content: Array.isArray(e.t) ? e.t.join("\n") : e.t,
      }));
    show({ m: ["Let me look into that."], c: [], kind: "none" }, 0);
    const id = turn.current;
    let answer = otherwise;
    try {
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ q: question, history, agreed: true }),
      });
      const j = await r.json();
      if (j.ok && j.text) {
        answer = {
          m: [j.text],
          c: [
            { t: "Book a visit", go: "@book" },
            { t: "Talk to a person", go: "human" },
          ],
          kind: "topic",
        };
      }
    } catch {
      /* the fallback answer is shown */
    }
    if (id === turn.current) show(answer, 0);
  }

  function ask(text, go) {
    const question = String(text).trim();
    if (!question) return;
    push({ me: 1, t: question });
    const st = brain.current;
    if (go === "ai:yes") {
      st.aiok = true;
      return askServer(st.aiq || "", NO_AI);
    }
    const r = reply(question, st, go);
    if (r.kind === "none" && !go && SITE.ai) {
      if (st.aiok) return askServer(question, r);
      st.aiq = question;
      st.miss = 0;
      return show(ASK_FIRST, 300);
    }
    show(r, go ? 250 : 450);
  }

  function restart() {
    brain.current = fresh();
    entries.current = [];
    setLog([]);
    show(HELLO, 0);
  }

  function openChat() {
    if (!entries.current.length) restart();
    setOpen(true);
  }
  function closeChat() {
    setOpen(false);
    button.current.focus();
  }

  useEffect(() => {
    document.body.classList.toggle("botopen", open);
    if (open) (phone() ? close : input).current.focus();
  }, [open]);

  /* on a phone the chat covers the page, so following a link closes it */
  useEffect(() => {
    if (phone()) setOpen(false);
  }, [key]);

  useEffect(() => {
    const box = list.current,
      row = last.current;
    if (!open || !box) return;
    if (waiting || log.at(-1)?.me) box.scrollTop = box.scrollHeight;
    else if (row) box.scrollTop = Math.max(0, row.offsetTop - box.offsetTop - 12);
  }, [log, waiting, open]);

  const latest = useRef(null);
  latest.current = (text, go) => {
    openChat();
    ask(text, go);
  };
  const api = useMemo(() => ({ ask: (text, go) => latest.current(text, go) }), []);

  const submit = (e) => {
    e.preventDefault();
    const text = input.current.value;
    input.current.value = "";
    ask(text);
  };

  return (
    <ChatContext value={api}>
      {children}
      <button
        ref={button}
        type="button"
        id="botbtn"
        className="botbtn"
        aria-expanded={open}
        aria-controls="bot"
        onClick={() => (open ? closeChat() : openChat())}
      >
        <img src="/face-wink.webp" alt="" width="44" height="44" />
        <span>Ask BugZero</span>
      </button>
      <section
        id="bot"
        className="bot"
        role="dialog"
        aria-label="Ask BugZero, automated assistant"
        hidden={!open}
        onKeyDown={(e) => e.key === "Escape" && closeChat()}
      >
        <div className="bh">
          <img src={`/face-${face}.webp`} alt="" width="44" height="44" />
          <div>
            <b>Ask BugZero</b>
            <span>Automated assistant</span>
          </div>
          <button
            type="button"
            onClick={() => {
              restart();
              input.current.focus();
            }}
          >
            Start again
          </button>
          <button ref={close} type="button" className="bx" aria-label="Close the chat" onClick={closeChat}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="bl" ref={list} role="log" aria-live="polite" tabIndex={0} aria-label="Conversation">
          {log.map((e, i) => (
            <div key={i} className={e.me ? "me" : "it"} ref={i === log.length - 1 ? last : undefined}>
              {(Array.isArray(e.t) ? e.t : [e.t]).map((t, j) => (
                <p key={j}>{e.me ? t : <Rich text={t} />}</p>
              ))}
              {e.href && (
                <Link className="btn" to={pageLink(e.href.h)}>
                  {e.href.t}
                </Link>
              )}
            </div>
          ))}
          {waiting && (
            <div className="it dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
          )}
        </div>
        <div className="bc">
          {chips.map((c) => (
            <button key={c.t} type="button" onClick={() => ask(c.t, c.go)}>
              {c.t}
            </button>
          ))}
        </div>
        <form className="bf" onSubmit={submit}>
          <label className="sr" htmlFor="botq">
            Your question
          </label>
          <input
            ref={input}
            id="botq"
            type="text"
            maxLength={300}
            autoComplete="off"
            placeholder="Type your question"
          />
          <button type="submit">Send</button>
        </form>
        <p className="bn">
          Please do not type phone numbers or health details here. In an emergency call 112.
        </p>
      </section>
    </ChatContext>
  );
}
