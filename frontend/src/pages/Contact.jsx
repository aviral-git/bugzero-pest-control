import EnquiryForm from "../components/EnquiryForm.jsx";
import { Link } from "react-router";
import SiteField from "../components/SiteField.jsx";

export const meta = {
  title: "Contact BugZero | 24/7 pest control in Goa",
  description:
    "Contact BugZero for pest control in Goa. Calls and visits, 24 hours a day, 7 days a week. Send photos on WhatsApp or by email.",
};

export default function Contact() {
  return (
    <>
      <div className="w">
        <section className="ph">
          <div className="pt">
            <h1>Talk to us, day or night</h1>
            <p>Calls and visits 24 hours a day, 7 days a week.</p>
            <div className="bt">
              <Link to="#write" className="btn">
                Send an enquiry
              </Link>
            </div>
          </div>
          <div className="pbig b">
            <img
              className="cast c-wave"
              src="/man-wave.webp"
              alt="BugZero technician waving hello"
              width="413"
              height="1100"
            />
          </div>
        </section>
      </div>
      <section className="sec">
        <div className="w">
          <h2 className="sr">Contact details</h2>
          <div className="ways">
            <div>
              <h3>WhatsApp</h3>
              <p className="big">
                <SiteField name="whatsapp" fallback="Number coming soon" />
              </p>
              <p className="m">Fastest. Send a photo of what you saw.</p>
            </div>
            <div>
              <h3>Phone</h3>
              <p className="big">
                <SiteField name="phone" fallback="Number coming soon" />
              </p>
              <p className="m">For urgent visits, at any hour.</p>
            </div>
            <div>
              <h3>Email</h3>
              <p className="big">
                <SiteField name="email" fallback="info@pestcontrolgoa.in" />
              </p>
              <p className="m">For questions and new bookings.</p>
            </div>
            <div>
              <h3>Office</h3>
              <p className="big">
                <SiteField name="address" fallback="To be announced" />
              </p>
              <p className="m">Please call before you visit.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec grey" id="write">
        <div className="w">
          <h2>Send an enquiry</h2>
          <p className="lede">It goes straight to our inbox. No app needed.</p>
        </div>
        <EnquiryForm kind="contact" />
      </section>
      <section className="sec">
        <div className="w split">
          <div>
            <h2>Email the right team</h2>
            <p className="lede">It gets you an answer sooner.</p>
          </div>
          <dl className="trio mails">
            <div>
              <dt>Questions and home bookings</dt>
              <dd>
                <SiteField name="email" fallback="info@pestcontrolgoa.in" />
              </dd>
            </div>
            <div>
              <dt>Restaurants, hotels and other businesses</dt>
              <dd>
                <SiteField name="emailSales" fallback="sales@pestcontrolgoa.in" />
              </dd>
            </div>
            <div>
              <dt>Bills, payments and refunds</dt>
              <dd>
                <SiteField name="emailBilling" fallback="billing@pestcontrolgoa.in" />
              </dd>
            </div>
            <div>
              <dt>Jobs</dt>
              <dd>
                <SiteField name="emailHr" fallback="hr@pestcontrolgoa.in" />
              </dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="sec grey">
        <div className="w">
          <h2>What do you need?</h2>
          <div className="biz">
            <div>
              <h3>A new visit</h3>
              <p className="m">Tell us the pest, the place and the time.</p>
              <p>
                <Link to="/book.html">Book now</Link>
              </p>
            </div>
            <div>
              <h3>Change or cancel</h3>
              <p className="m">Free up to 4 hours before your visit.</p>
              <p>
                <Link to="/refunds.html">See the policy</Link>
              </p>
            </div>
            <div>
              <h3>A complaint</h3>
              <p className="m">Tell our grievance officer. We acknowledge within 48 hours.</p>
              <p>
                <Link to="/legal.html#grievance">How to complain</Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
