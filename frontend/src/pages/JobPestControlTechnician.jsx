import EnquiryForm from "../components/EnquiryForm.jsx";
import { Link } from "react-router";
import SiteField from "../components/SiteField.jsx";

export const meta = {
  title: "Pest control technician job in Goa | BugZero",
  description:
    "Pest control technician job in Goa with BugZero. 3 openings: 2 in North Goa, 1 in South Goa. Valid two-wheeler driving licence needed.",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "JobPosting",
      title: "Pest control technician",
      description:
        "<p>Find the pest, treat it with care, and leave people feeling looked after.</p><p><strong>What you will do</strong></p><ul><li>Inspect homes, kitchens, hotels and shops, and find where the pests live and get in</li><li>Carry out spray, gel bait, fogging, termite and rat work, the way the label and our instructions say</li><li>Use the mask, gloves and other safety gear that each job needs</li><li>Explain the treatment to the customer, and when they can go back in</li><li>Write a short record of what you found and what you used</li><li>Look after your equipment and stock, and keep insecticides locked away</li></ul><p><strong>You need</strong></p><ul><li>A valid two-wheeler driving licence. This is mandatory.</li><li>Aged 18 or older</li><li>Willing to work extended shifts, including some nights and weekends</li><li>Able to read a product label and write a simple report</li></ul><p><strong>It helps if you have</strong></p><ul><li>Your own two-wheeler is preferred</li><li>Knowledge of regional languages, such as Konkani, Marathi or Hindi</li><li>Experience in pest control. New to the trade? You can apply too.</li><li>10th pass or above</li></ul>",
      identifier: { "@type": "PropertyValue", name: "BugZero", value: "job-pest-control-technician" },
      datePosted: "2026-12-24",
      employmentType: "FULL_TIME",
      totalJobOpenings: 3,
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
            addressLocality: "North Goa",
            addressRegion: "Goa",
            addressCountry: "IN",
          },
        },
        {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            addressLocality: "South Goa",
            addressRegion: "Goa",
            addressCountry: "IN",
          },
        },
      ],
    },
  ],
};

export default function JobPestControlTechnician() {
  return (
    <>
      <div className="w">
        <p className="crumb">
          <Link to="/careers.html">Careers</Link>
          {" / Pest control technician"}
        </p>
      </div>
      <div className="w">
        <section className="ph pest">
          <div className="pt">
            <h1>Pest control technician</h1>
            <p>Find the pest, treat it with care, and leave people feeling looked after.</p>
            <div className="bt">
              <Link to="#apply" className="btn">
                Apply now
              </Link>
            </div>
          </div>
          <div className="pbig b">
            <img
              className="cast c-spray"
              src="/man-spray.webp"
              alt="Technician with a backpack sprayer"
              width="466"
              height="1342"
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
              <dd>3</dd>
            </div>
            <div>
              <dt>Where</dt>
              <dd>2 in North Goa, 1 in South Goa. You travel to customers.</dd>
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
            <li>Inspect homes, kitchens, hotels and shops, and find where the pests live and get in</li>
            <li>
              Carry out spray, gel bait, fogging, termite and rat work, the way the label and our instructions
              say
            </li>
            <li>Use the mask, gloves and other safety gear that each job needs</li>
            <li>Explain the treatment to the customer, and when they can go back in</li>
            <li>Write a short record of what you found and what you used</li>
            <li>Look after your equipment and stock, and keep insecticides locked away</li>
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
              <li>Willing to work extended shifts, including some nights and weekends</li>
              <li>Able to read a product label and write a simple report</li>
            </ul>
          </div>
          <div>
            <h2>It helps if you have</h2>
            <ul className="ticks">
              <li>Your own two-wheeler is preferred</li>
              <li>Knowledge of regional languages, such as Konkani, Marathi or Hindi</li>
              <li>Experience in pest control. New to the trade? You can apply too.</li>
              <li>10th pass or above</li>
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
        <EnquiryForm kind="career" />
      </section>
    </>
  );
}
