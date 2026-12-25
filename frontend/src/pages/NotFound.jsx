import { Link } from "react-router";

export const meta = {
  title: "Page not found | BugZero",
  description: "This page does not exist.",
  noindex: true,
};

export default function NotFound() {
  return (
    <>
      <div className="w dochead" style={{ minHeight: "50vh" }}>
        <img
          className="cast c-torch"
          src="/man-torch.webp"
          alt="Technician with a torch"
          width="481"
          height="1314"
        />
        <h1>This page got away</h1>
        <p>We could not find that page. Try one of these.</p>
        <p className="bt">
          <Link to="/" className="btn">
            Home
          </Link>{" "}
          <Link to="/services.html" className="btn ghost2">
            Services
          </Link>
        </p>
      </div>
    </>
  );
}
