import { useEffect, useRef, useState } from "react";
import FILMS from "./films.js";

const POSTER = 2.7; // the moment shown before anyone presses play
let stopOther = null; // only one film plays at a time

/* A drawn film of a treatment. films.js works out every picture from the time alone. */
export default function TreatmentFilm({ film: first, label, choices }) {
  const [id, setId] = useState(first);
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const [ended, setEnded] = useState(false);
  const svg = useRef(null),
    art = useRef(null),
    steps = useRef(null);
  const time = useRef(POSTER),
    begun = useRef(false);
  const film = FILMS.F[id];
  const end = FILMS.dur(film);

  const draw = () => {
    const frame = FILMS.frame(film, time.current);
    svg.current.setAttribute("viewBox", frame.view);
    art.current.innerHTML = frame.art;
    setStep(frame.k);
    [...steps.current.children].forEach((b, i) =>
      b.style.setProperty("--p", Math.max(0, Math.min(1, time.current / FILMS.STEP - i))),
    );
  };

  useEffect(() => {
    FILMS.put(); // the technician's drawing parts, added to the page once
    draw();
  }, [id]);

  useEffect(() => {
    if (!running) return;
    const stop = () => setRunning(false);
    stopOther?.();
    stopOther = stop;
    let last = performance.now(),
      raf;
    const tick = (now) => {
      time.current += Math.min(0.05, Math.max(0, now - last) / 1000);
      last = now;
      const over = time.current >= end;
      if (over) time.current = end - 0.01;
      draw();
      if (over) {
        setEnded(true);
        setRunning(false);
      } else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      if (stopOther === stop) stopOther = null;
    };
  }, [running, id]);

  const playFrom = (t) => {
    time.current = t;
    begun.current = true;
    setEnded(false);
    setRunning(true);
  };
  const toggle = () => {
    if (running) return setRunning(false);
    playFrom(time.current >= end - 0.05 || !begun.current ? 0 : time.current);
  };
  const choose = (next) => {
    setId(next);
    playFrom(0);
  };

  return (
    <>
      {choices && (
        <div className="fpick" role="group" aria-label={label}>
          {choices.map(([key, name]) => (
            <button key={key} type="button" aria-pressed={key === id} onClick={() => choose(key)}>
              {name}
            </button>
          ))}
        </div>
      )}
      <div className={`film${running ? " on" : ""}${ended ? " ended" : ""}`}>
        <div className="stage">
          <svg ref={svg} role="img" aria-label={`Animation: ${film.title}`} onClick={toggle}>
            <rect x="-2000" y="-2000" width="6000" height="6000" fill="#EDF0F1" />
            <g className="bg">
              {film.scene && (
                <image href={`/scene-${film.scene}.svg`} x="0" y="24" width="900" height="690" />
              )}
            </g>
            <g className="art" ref={art} />
          </svg>
          <button
            type="button"
            className="play"
            aria-label={running ? "Pause the animation" : "Play the animation"}
            onClick={toggle}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5L19 12 8 19Z" fill="currentColor" />
            </svg>
          </button>
        </div>
        <div className="fcap">
          <div className="fz">
            <img className="face" src="/man-face.webp" alt="" width="240" height="240" />
            <span>Your BugZero technician explains</span>
          </div>
          <div className="ftext" aria-live="polite">
            <h3>{film.steps[step]?.[0]}</h3>
            <p>{film.steps[step]?.[1]}</p>
          </div>
          <div className="fsteps" role="group" aria-label="Steps" ref={steps}>
            {film.steps.map(([title], i) => (
              <button
                key={title}
                type="button"
                aria-current={i === step ? "step" : "false"}
                onClick={() => playFrom(i * FILMS.STEP + 0.01)}
              >
                <span>{i + 1}</span>
                {title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
