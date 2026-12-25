import { PESTS } from "../config/pests.js";
import { togglePick, useChoices } from "../lib/picksStore.js";
import PestIcon from "./PestIcon.jsx";

/* "What did you see?" on the home page */
export default function PestPicker({ pests }) {
  const { picks } = useChoices();
  const button = (id, name, className) => (
    <button
      key={id}
      type="button"
      className={className}
      aria-pressed={picks.includes(id)}
      onClick={() => togglePick(id)}
    >
      <PestIcon id={id} />
      {name}
    </button>
  );
  return (
    <div className="six" id="six" role="group" aria-labelledby="pq">
      {pests.map((id) => button(id, PESTS.find((p) => p.id === id).n))}
      {button("unsure", "Not sure what it is", "ns")}
    </div>
  );
}
