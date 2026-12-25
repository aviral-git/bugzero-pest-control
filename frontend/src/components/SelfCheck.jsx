import { useState } from "react";
import { Link } from "react-router";

/* A short checklist. The result is worked out here: nothing is sent or saved. */
export default function SelfCheck({ id, items, results, start, bookTo, children }) {
  const [ticked, setTicked] = useState(() => items.map(() => false));
  const n = ticked.filter(Boolean).length;
  const level = results.filter((r) => n >= r.from).length - 1;
  const result = results[level];
  const face = (id === "bedcheck" ? ["think", "surprise", "focus"] : ["think", "wink", "laugh"])[level];
  return (
    <div className="check" id={id} style={{ "--n": n / items.length }}>
      <div>
        {children}
        <ul>
          {items.map((item, i) => (
            <li key={item}>
              <input
                type="checkbox"
                id={`${id}-${i}`}
                checked={ticked[i]}
                onChange={(e) => setTicked(ticked.map((v, k) => (k === i ? e.target.checked : v)))}
              />
              <label htmlFor={`${id}-${i}`}>{item}</label>
            </li>
          ))}
        </ul>
      </div>
      <div className={`cres ${result?.level ?? ""}`.trim()} role="status">
        {result ? (
          <>
            <img className="face" src={`/face-${face}.webp`} alt="" width="240" height="240" />
            <span className="cn">
              {n} of {items.length}
            </span>
            <h3>{result.title}</h3>
            <p>{result.body}</p>
            <Link className="btn" to={bookTo}>
              Book a visit
            </Link>
          </>
        ) : (
          <>
            <h3>{start[0]}</h3>
            <p>{start[1]}</p>
          </>
        )}
      </div>
    </div>
  );
}
