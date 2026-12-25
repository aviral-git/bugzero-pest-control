import EnquiryForm from "../components/EnquiryForm.jsx";
import { Link } from "react-router";
import SiteField from "../components/SiteField.jsx";

export const meta = {
  title: "Pest control jobs in Goa: technician, supervisor | BugZero",
  description:
    "BugZero is hiring 3 pest control technicians (2 in North Goa, 1 in South Goa) and 1 supervisor. Two-wheeler licence needed. Apply online.",
};

export default function Careers() {
  return (
    <>
      <div className="w">
        <section className="ph">
          <div className="pt">
            <h1>Do work that people thank you for</h1>
            <p>We are hiring in Goa: 3 pest control technicians and 1 supervisor, all full time.</p>
            <div className="bt">
              <Link to="#jobs" className="btn">
                See the open jobs
              </Link>
              <Link to="#apply" className="btn ghost">
                Apply now
              </Link>
            </div>
          </div>
          <div className="pbig b">
            <img
              className="cast c-run"
              src="/man-run.webp"
              alt="BugZero technician walking to a job with a tool case"
              width="710"
              height="1100"
            />
          </div>
        </section>
      </div>
      <section className="sec" id="jobs">
        <div className="w">
          <h2>Open jobs</h2>
          <ul className="jobs">
            <li>
              <div>
                <h3>
                  <Link to="/job-pest-control-technician.html">Pest control technician</Link>
                </h3>
                <p>Find the pest, treat it with care, and leave people feeling looked after.</p>
              </div>
              <dl>
                <div>
                  <dt>Openings</dt>
                  <dd>3</dd>
                </div>
                <div>
                  <dt>Where</dt>
                  <dd>2 in North Goa, 1 in South Goa</dd>
                </div>
                <div>
                  <dt>Type</dt>
                  <dd>Full time</dd>
                </div>
              </dl>
              <Link
                to="/job-pest-control-technician.html"
                className="btn"
                aria-label="Read about the pest control technician job"
              >
                Read and apply
              </Link>
            </li>
            <li>
              <div>
                <h3>
                  <Link to="/job-pest-control-supervisor.html">Pest control supervisor</Link>
                </h3>
                <p>Lead the technicians, check the work, and keep regular customers happy.</p>
              </div>
              <dl>
                <div>
                  <dt>Openings</dt>
                  <dd>1</dd>
                </div>
                <div>
                  <dt>Where</dt>
                  <dd>Goa</dd>
                </div>
                <div>
                  <dt>Type</dt>
                  <dd>Full time</dd>
                </div>
              </dl>
              <Link
                to="/job-pest-control-supervisor.html"
                className="btn"
                aria-label="Read about the pest control supervisor job"
              >
                Read and apply
              </Link>
            </li>
          </ul>
        </div>
      </section>
      <section className="sec grey">
        <div className="w two2">
          <div>
            <h2>You need</h2>
            <ul className="ticks">
              <li>A valid two-wheeler driving licence</li>
              <li>To be 18 or older</li>
              <li>To be willing to work extended shifts</li>
            </ul>
          </div>
          <div>
            <h2>It helps if you have</h2>
            <ul className="ticks">
              <li>Your own two-wheeler</li>
              <li>Regional languages, such as Konkani or Marathi</li>
              <li>Experience in pest control, housekeeping or hotels</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="w split">
          <div>
            <h2>Our promise to applicants</h2>
          </div>
          <ul className="ticks">
            <li>We never charge a fee to apply, interview or join.</li>
            <li>We reply only from the contact details on this website.</li>
            <li>We tell you the pay and the working hours before you join.</li>
          </ul>
        </div>
      </section>
      <section className="sec grey" id="apply">
        <div className="w">
          <h2>Apply</h2>
          <p className="lede">
            {"Fill this in, or email your CV to "}
            <SiteField name="emailHr" fallback="hr@pestcontrolgoa.in" />.
          </p>
        </div>
        <EnquiryForm kind="career" />
      </section>
    </>
  );
}
