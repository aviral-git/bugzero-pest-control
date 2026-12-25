import { useState } from "react";

export default function CopyButton({ target, children }) {
  const [note, setNote] = useState("");
  const copy = async () => {
    const source = document.getElementById(target);
    try {
      await navigator.clipboard.writeText(source.textContent);
      setNote("Copied.");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(source);
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      setNote("Selected. Now copy it from your keyboard or menu.");
    }
  };
  return (
    <>
      <button type="button" className="btn ghost2" onClick={copy}>
        {children}
      </button>
      <p className="m copied" role="status">
        {note}
      </p>
    </>
  );
}
