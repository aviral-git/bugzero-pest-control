import EnquiryForm from "../components/EnquiryForm.jsx";
import { Link } from "react-router";

export const meta = {
  title: "Book pest control in Goa, 24/7 | BugZero",
  description:
    "Book a pest control visit in Goa. Choose the pest, place and time, and send it on WhatsApp or by email. We reply with a plan made for your place.",
};

export default function Book() {
  return (
    <>
      <div className="w dochead">
        <h1>Book pest control in Goa</h1>
        <p>
          Fill this in and your message writes itself. Send it straight to us, on WhatsApp or by email. Tell
          us about your place and the problem, and we will tailor the plan and the quote to you.
        </p>
      </div>
      <section className="book">
        <EnquiryForm kind="book" />
      </section>
      <section className="sec">
        <div className="w">
          <div className="biz">
            <div>
              <h3>What happens next</h3>
              <p className="m">
                We reply with questions, a tailored quote and a time. Nothing is booked until you agree.
              </p>
            </div>
            <div>
              <h3>Free to cancel</h3>
              <p className="m">
                {"Up to 4 hours before your visit. "}
                <Link to="/refunds.html">Read the policy</Link>
              </p>
            </div>
            <div>
              <h3>Get the place ready</h3>
              <p className="m">
                {"Put food away and clear the places we need to reach. "}
                <Link to="/prepare.html">How to prepare</Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
