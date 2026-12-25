/* On a slow connection people start typing before React is ready, and React would then empty the form.
   entry-client.jsx saves what is already typed, and the form takes it over. The consent box is left out on
   purpose: it has to be ticked on the working form. */
let early = null;

export function saveEarlyInput() {
  const fields = {}, pests = [];
  document.querySelectorAll(".bk form [name]").forEach((e) => {
    if (e.tagName === "SELECT" ? e.selectedIndex > 0 : e.value !== e.defaultValue) fields[e.name] = e.value;
  });
  document.querySelectorAll("#chips input:checked").forEach((e) => pests.push(e.id.slice(2)));
  early = { fields, pests };
}

export function takeEarlyInput() {
  const taken = early ?? { fields: {}, pests: [] };
  early = null;
  return taken;
}
