export default function PestIcon({ id }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <use href={`#b-${id}`} x="8" y="8" width="84" height="84" />
    </svg>
  );
}
