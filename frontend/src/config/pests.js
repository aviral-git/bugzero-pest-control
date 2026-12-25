export const PESTS = [
  {
    id: "cockroach",
    n: "Cockroaches",
    fix: "Gel bait in the cracks where they hide, then the drain and gaps around the pipes.",
  },
  { id: "ant", n: "Ants", fix: "We follow the trail and bait it, so the workers carry it home to the nest." },
  { id: "termite", n: "Termites", fix: "Treatment into the soil, floor joints and wood where they travel." },
  { id: "rat", n: "Rats", fix: "Traps and secured bait stations, then we show you which gaps to seal." },
  {
    id: "bedbug",
    n: "Bed bugs",
    fix: "Mattress seams, bed frame and skirting, with a second visit planned.",
  },
  {
    id: "mosquito",
    n: "Mosquitoes",
    fix: "We find the standing water first, then treat it and the places they rest.",
  },
  {
    id: "fly",
    n: "Flies",
    fix: "We find what they breed in, get it cleaned out, then treat where they land.",
  },
  {
    id: "spider",
    n: "Spiders and lizards",
    fix: "We clear the webs, treat the cracks and cut off their food.",
  },
];

/* everything a visitor can tick on the booking form */
export const ALL_PESTS = [
  ...PESTS,
  { id: "silverfish", n: "Silverfish" },
  { id: "borer", n: "Wood borers" },
  { id: "unsure", n: "Not sure" },
];

export const CLUES = [
  "Bites or itching",
  "Droppings",
  "Small holes or powder in wood",
  "Mud lines on a wall",
  "Scratching sounds at night",
  "Webs or shed skins",
  "Damaged food, paper or clothes",
  "An odd smell",
];
