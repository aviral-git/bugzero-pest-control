import { useSyncExternalStore } from "react";
import { ALL_PESTS } from "../config/pests.js";

/* What the visitor has chosen. Kept in this browser tab only, while they move between pages. */
const KEY = "bz";
const EMPTY = { picks: [], place: "" };
let state = EMPTY;
const listeners = new Set();

if (typeof window !== "undefined") {
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) || "{}");
    const picks = (saved.picks || []).filter((id) => ALL_PESTS.some((p) => p.id === id));
    state = { picks, place: saved.place || "" };
  } catch {
    /* storage blocked: start empty */
  }
}

function update(next) {
  state = { ...state, ...next };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage blocked: keep it in memory */
  }
  listeners.forEach((f) => f());
}

export const getChoices = () => state;
export const setPlace = (place) => update({ place });
export const clearChoices = () => update(EMPTY);
export const addPick = (id) => {
  if (!state.picks.includes(id)) update({ picks: [...state.picks, id] });
};
export const togglePick = (id) =>
  update({ picks: state.picks.includes(id) ? state.picks.filter((p) => p !== id) : [...state.picks, id] });

const subscribe = (f) => {
  listeners.add(f);
  return () => listeners.delete(f);
};
export const useChoices = () => useSyncExternalStore(subscribe, getChoices, () => EMPTY);
export const pestNames = (picks) => ALL_PESTS.filter((p) => picks.includes(p.id)).map((p) => p.n);
