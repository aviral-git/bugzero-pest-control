import { memo, useEffect } from "react";
import { useNavigate } from "react-router";
import { mountGame } from "./engine.js";
import HouseScene from "./HouseScene.jsx";

const line = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.9",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

/* engine.js changes these elements itself, so React must not draw them again */
const Board = memo(() => (
  <div id="game" className="wait" suppressHydrationWarning>
    <div className="ghead">
      <b>Bug Hunt</b>
      <span>5 levels to clear</span>
    </div>
    <div className="bar">
      <div className="places" id="places" role="group" aria-label="Choose a place" />
      <button
        type="button"
        className="ib"
        id="torch"
        aria-pressed="false"
        aria-label="Torch: switch the lights off and search"
        title="Lights off"
      >
        <svg {...line}>
          <path d="M8 3H16V7L14 11V21H10V11L8 7Z" />
          <path d="M8 7H16M12 14V15" />
        </svg>
      </button>
      <button type="button" className="ib" id="snd" aria-pressed="true" aria-label="Sound" title="Sound">
        <svg {...line}>
          <path d="M4 9V15H8L13 19V5L8 9Z" />
          <g className="on">
            <path d="M16.500 9Q18 12 16.500 15M19 6.500Q22 12 19 17.500" />
          </g>
          <path className="off" d="M17 9.500L22 14.500M22 9.500L17 14.500" />
        </svg>
      </button>
    </div>
    <div className="top">
      <span id="n" aria-hidden="true" data-l="to go">
        6
      </span>
      <div id="say" aria-live="polite" />
      <div className="gclock">
        <b id="clock">0 s</b>
        <span>your time</span>
      </div>
    </div>
    <div className="gstage">
      <HouseScene />
      <div id="lvl" aria-hidden="true" />
      <div id="gcard">
        <div>
          <img src="/face-surprise.webp" alt="" width="320" height="320" />
          <h2 id="gh">Six freeloaders moved in. None of them pay rent.</h2>
          <p id="gp">
            <b>Tap every bug to spray it.</b> Five levels, and each one is harder.
          </p>
          <button type="button" className="btn">
            Play Bug Hunt
          </button>
        </div>
      </div>
    </div>
  </div>
));

export default function BugHunt({ onPlace }) {
  const navigate = useNavigate();
  useEffect(() => mountGame({ onPlace, navigate }), []);
  return <Board />;
}
