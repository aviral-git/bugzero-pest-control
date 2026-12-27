import { Link } from "react-router";
import SiteField from "../components/SiteField.jsx";

export const meta = {
  title: "Privacy policy | BugZero",
  description:
    "How BugZero collects, uses and protects your personal data, and the choices you have. Written to follow India’s data protection law.",
};

export default function Privacy() {
  return (
    <>
      <div className="w dochead">
        <h1>Privacy policy</h1>
        <p>We ask for what we need to do the job, and no more. This policy says what that is.</p>
        <p className="m">Last updated: 27 December 2026</p>
      </div>
      <div className="w doc">
        <nav className="toc" aria-label="On this page">
          <b>On this page</b>
          <Link to="#site">This website</Link>
          <Link to="#what">What we collect and why</Link>
          <Link to="#chat">The chat assistant</Link>
          <Link to="#consent">Consent notice</Link>
          <Link to="#share">Who we share it with</Link>
          <Link to="#keep">How long we keep it</Link>
          <Link to="#safe">How we protect it</Link>
          <Link to="#rights">Your rights</Link>
          <Link to="#children">Children</Link>
          <Link to="#contact">Contact about privacy</Link>
          <Link to="#changes">Changes</Link>
        </nav>
        <div className="prose">
          <section id="site">
            <h2>This website</h2>
            <p>
              When you press Send enquiry, Google services email your message to us and save it in a private
              Google Sheet. We keep it as described under <Link to="#keep">How long we keep it</Link>. Google
              may store it outside India, and may keep technical logs such as your internet address.
            </p>
            <p>
              If you tap Locate me on the booking form, your browser asks for your permission. The page then
              works out the nearest town on your own device and fills in its name. Your exact location is not
              sent to us or saved.
            </p>
            <p>
              {
                " If you choose WhatsApp or Email instead, the message is written on your own device and goes only when you send it."
              }
            </p>
            <p>
              This website uses Google Analytics to count visits and see which pages people use. It sets cookies
              in your browser. Google receives the pages you open, what you click, your type of device and
              browser, and your rough location, and may store this outside India. We do not send it what you type
              in our forms, and we do not use it for advertising. You can block or clear these cookies in your
              browser settings, and the website still works.
            </p>
            <p>
              The website also stores your choices in the form and your sound setting in your own browser. You can
              clear them in your browser settings. The company that hosts this website may keep normal technical
              logs, such as your IP address.
            </p>
          </section>
          <section id="what">
            <h2>What we collect and why</h2>
            <table className="rules">
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Why we need it</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Name, phone number, email</td>
                  <td>To reply, book, bill and follow up</td>
                </tr>
                <tr>
                  <td>Address and type of place</td>
                  <td>To give a quote and reach you</td>
                </tr>
                <tr>
                  <td>Photos and what you saw</td>
                  <td>To identify the pest and plan the visit</td>
                </tr>
                <tr>
                  <td>Children, pregnancy, breastfeeding, asthma, allergies or pets, if you tell us</td>
                  <td>To plan a safer treatment. We use it for nothing else.</td>
                </tr>
                <tr>
                  <td>Visit records, bills and payments</td>
                  <td>To serve you, answer complaints and meet tax and other laws</td>
                </tr>
                <tr>
                  <td>Job applications</td>
                  <td>To decide on and contact you about work</td>
                </tr>
              </tbody>
            </table>
          </section>
          <section id="chat">
            <h2>The chat assistant</h2>
            <p>
              Ask BugZero is an automated assistant. It answers in your browser from a list of answers on this
              website. What you type is not sent to us. It stays in that browser tab and clears when you close
              the tab.
            </p>
          </section>
          <section id="consent">
            <h2>Consent notice</h2>
            <p>
              This is the notice you agree to when you tick the box on our forms. The box is never ticked for
              you, and nothing is sent until you tick it.
            </p>
            <table className="rules">
              <tbody>
                <tr>
                  <th>Who asks</th>
                  <td>
                    {"BugZero, the business named on our "}
                    <Link to="/legal.html">legal page</Link>
                  </td>
                </tr>
                <tr>
                  <th>What we collect</th>
                  <td>
                    Your name, phone number, email, area, type of place, pest details, photos you send, and
                    anything you tell us about health, children or pets at the place. For jobs: your name,
                    contact details, where you live, your experience, languages, and whether you have a
                    driving licence and a two-wheeler.
                  </td>
                </tr>
                <tr>
                  <th>Why</th>
                  <td>
                    To answer you, give a quote, plan a safe visit, do the work, send the bill and handle
                    complaints. For jobs: to consider you for work.
                  </td>
                </tr>
                <tr>
                  <th>How we contact you</th>
                  <td>Phone, WhatsApp, SMS and email, about your enquiry only</td>
                </tr>
                <tr>
                  <th>Offers</th>
                  <td>Only if you tick the second box. You can say no and still book.</td>
                </tr>
                <tr>
                  <th>To withdraw</th>
                  <td>
                    {"Write to "}
                    <a href="mailto:info@pestcontrolgoa.in">info@pestcontrolgoa.in</a>
                    {" or reply STOP to any message. It is as easy as giving consent, and it is free."}
                  </td>
                </tr>
                <tr>
                  <th>To complain</th>
                  <td>
                    {"Tell our "}
                    <Link to="/legal.html#grievance">grievance officer</Link>
                    {" first. You can also complain to the Data Protection Board of India."}
                  </td>
                </tr>
              </tbody>
            </table>
            <p>
              <b>What we record.</b>
              {
                " Each enquiry carries the words you agreed to, the notice version, and the date and time. We keep this as proof of your choice."
              }
            </p>
            <p>
              <b>If you withdraw.</b>
              {
                " We stop using your data unless the law makes us keep some of it, such as a bill. We may then be unable to finish your booking."
              }
            </p>
            <p>
              <b>If you call, or write to us directly.</b>
              {
                " We use what you give us only to answer you. We ask for your consent before we use it for anything else."
              }
            </p>
            <p>
              <b>For someone else.</b>
              {" Send another person’s details only if they have agreed."}
            </p>
          </section>
          <section id="share">
            <h2>Who we share it with</h2>
            <ul>
              <li>Our technicians and office team who handle your job.</li>
              <li>
                Service providers we use for website forms, messages, payments, accounts and hosting. Google
                handles our website forms and counts visits. WhatsApp has its own privacy policy.
              </li>
              <li>Government bodies, when the law requires it.</li>
            </ul>
            <p>We do not sell your data.</p>
          </section>
          <section id="keep">
            <h2>How long we keep it</h2>
            <p>
              We keep booking, visit, billing and consent records for up to 10 years, for your service, for
              complaints and for the law. We delete other messages and unsuccessful job applications when we
              no longer need them.
            </p>
          </section>
          <section id="safe">
            <h2>How we protect it</h2>
            <p>
              Only people who need your data for their work can see it. If a breach affects your data, we will
              tell you and the authorities as the law requires.
            </p>
          </section>
          <section id="rights">
            <h2>Your rights</h2>
            <p>
              You can ask us to show you the data we hold, correct it, delete it, or explain how we use it.
              You can also name someone to act for you if you die or cannot act.
            </p>
            <p>If we do not settle a complaint, you can complain to the Data Protection Board of India.</p>
          </section>
          <section id="children">
            <h2>Children</h2>
            <p>
              Our services are for people aged 18 or older. You confirm this when you tick the consent box.
              Please do not send us a child’s name or other personal data. It is enough to tell us that a
              child lives at the place.
            </p>
          </section>
          <section id="contact">
            <h2>Contact about privacy</h2>
            <p>
              {"Grievance officer: "}
              <SiteField name="grievanceName" fallback="Abhishek Rane" />
              <br />
              {"Email: "}
              <SiteField name="email" fallback="info@pestcontrolgoa.in" />
              <br />
              {"Phone: "}
              <SiteField name="grievancePhone" fallback="To be added before launch" />
              <br />
              {"Address: "}
              <SiteField name="address" fallback="To be announced" />
            </p>
          </section>
          <section id="changes">
            <h2>Changes</h2>
            <p>We will post any change here and update the date at the top.</p>
          </section>
        </div>
      </div>
    </>
  );
}
