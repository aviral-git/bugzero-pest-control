import EnquiryForm from "../components/EnquiryForm.jsx";
import { Link } from "react-router";
import SiteField from "../components/SiteField.jsx";

export const meta = {
  title: "Pest control supervisor job in Goa | BugZero",
  description:
    "Pest control supervisor job in Goa with BugZero. 1 opening: Goa. Valid two-wheeler driving licence needed.",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "JobPosting",
      title: "Pest control supervisor",
      description:
        "<p>Lead the technicians, check the work, and keep regular customers happy.</p><p><strong>What you will do</strong></p><ul><li>Plan the day: which technician goes where, with what</li><li>Visit sites to check the quality of the work, and step in on termite and other large jobs</li><li>Coach technicians on treatment, safety and how to speak with customers</li><li>Check that the team has the right safety gear and uses it</li><li>Track insecticide stock, equipment and visit records</li><li>Inspect business sites, answer complaints and follow up until they are settled</li></ul><p><strong>You need</strong></p><ul><li>A valid two-wheeler driving licence. This is mandatory.</li><li>Aged 18 or older</li><li>Experience in pest control or in leading a field service team</li><li>Willing to work extended shifts, including some nights and weekends</li><li>10th pass or above, and able to read and write clear reports</li></ul><p><strong>It helps if you have</strong></p><ul><li>Your own two-wheeler is preferred</li><li>Knowledge of regional languages, such as Konkani, Marathi or Hindi</li><li>12th pass or a science degree</li><li>Comfortable with a smartphone, maps and simple spreadsheets</li></ul>",
      identifier: { "@type": "PropertyValue", name: "BugZero", value: "job-pest-control-supervisor" },
      datePosted: "2026-12-24",
      employmentType: "FULL_TIME",
      totalJobOpenings: 1,
      hiringOrganization: {
        "@type": "Organization",
        name: "BugZero",
        sameAs: "https://pestcontrolgoa.in/",
        logo: "https://pestcontrolgoa.in/touch-icon.png",
      },
      jobLocation: [
        {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Goa",
            addressRegion: "Goa",
            addressCountry: "IN",
          },
        },
      ],
    },
  ],
};

export default function JobPestControlSupervisor() {
  return (
    <>
      <div className="w">
        <p className="crumb">
          <Link to="/careers.html">Careers</Link>
          {" / Pest control supervisor"}
        </p>
      </div>
      <div className="w">
        <section className="ph pest">
          <div className="pt">
            <h1>Pest control supervisor</h1>
            <p>Lead the technicians, check the work, and keep regular customers happy.</p>
            <div className="bt">
              <Link to="#apply" className="btn">
                Apply now
              </Link>
            </div>
          </div>
          <div className="pbig b">
            <img
              className="cast c-advisor"
              src="/man-advisor.webp"
              alt="Supervisor in an orange vest with a tablet"
              width="504"
              height="1338"
            />
          </div>
        </section>
      </div>
      <section className="sec">
        <div className="w split">
          <div>
            <h2>The job in short</h2>
          </div>
          <dl className="trio">
            <div>
              <dt>Openings</dt>
              <dd>1</dd>
            </div>
            <div>
              <dt>Where</dt>
              <dd>Goa. You travel to customers.</dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>
                Full time, in shifts, with extended shifts and some night work. We serve customers 24/7.
              </dd>
            </div>
            <div>
              <dt>Salary</dt>
              <dd>Based on your experience and the interview rounds.</dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="sec grey">
        <div className="w">
          <h2>What you will do</h2>
          <ul className="ticks two">
            <li>Plan the day: which technician goes where, with what</li>
            <li>Visit sites to check the quality of the work, and step in on termite and other large jobs</li>
            <li>Coach technicians on treatment, safety and how to speak with customers</li>
            <li>Check that the team has the right safety gear and uses it</li>
            <li>Track insecticide stock, equipment and visit records</li>
            <li>Inspect business sites, answer complaints and follow up until they are settled</li>
          </ul>
        </div>
      </section>
      <section className="sec">
        <div className="w two2">
          <div>
            <h2>You need</h2>
            <ul className="ticks">
              <li>A valid two-wheeler driving licence. This is mandatory.</li>
              <li>Aged 18 or older</li>
              <li>Experience in pest control or in leading a field service team</li>
              <li>Willing to work extended shifts, including some nights and weekends</li>
              <li>10th pass or above, and able to read and write clear reports</li>
            </ul>
          </div>
          <div>
            <h2>It helps if you have</h2>
            <ul className="ticks">
              <li>Your own two-wheeler is preferred</li>
              <li>Knowledge of regional languages, such as Konkani, Marathi or Hindi</li>
              <li>12th pass or a science degree</li>
              <li>Comfortable with a smartphone, maps and simple spreadsheets</li>
            </ul>
          </div>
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
        <EnquiryForm kind="career" defaultRole="Pest control supervisor" />
      </section>
    </>
  );
}
