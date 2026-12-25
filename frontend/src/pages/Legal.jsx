import { Link } from "react-router";
import SiteField from "../components/SiteField.jsx";

export const meta = {
  title: "Legal information and grievance officer | BugZero",
  description:
    "Company details, licence, grievance officer and policies for BugZero pest control in Goa. How to make a complaint and who answers it.",
};

export default function Legal() {
  return (
    <>
      <div className="w dochead">
        <h1>Legal information</h1>
        <p>Who runs BugZero, and how to raise a problem.</p>
        <p className="m">Last updated: 24 December 2026</p>
      </div>
      <div className="w doc">
        <nav className="toc" aria-label="On this page">
          <b>On this page</b>
          <Link to="#company">Business details</Link>
          <Link to="#licence">Pest control licence</Link>
          <Link to="#grievance">Grievance officer</Link>
          <Link to="#policies">Our policies</Link>
          <Link to="#content">About this website</Link>
        </nav>
        <div className="prose">
          <section id="company">
            <h2>Business details</h2>
            <table className="rules">
              <tbody>
                <tr>
                  <th>Brand</th>
                  <td>BugZero</td>
                </tr>
                <tr>
                  <th>Legal name</th>
                  <td>BugZero is a brand of Proaktive Pest Control.</td>
                </tr>
                <tr>
                  <th>Brand owner</th>
                  <td>
                    The BugZero name, logo, mascot and website content belong to Proaktive Pest Control.
                  </td>
                </tr>
                <tr>
                  <th>Registered address</th>
                  <td>
                    <SiteField name="address" fallback="To be announced" />
                  </td>
                </tr>
                <tr>
                  <th>Phone</th>
                  <td>
                    <SiteField name="phone" fallback="To be added before launch" />
                  </td>
                </tr>
                <tr>
                  <th>Email</th>
                  <td>
                    <SiteField name="email" fallback="info@pestcontrolgoa.in" />
                  </td>
                </tr>
                <tr>
                  <th>Billing</th>
                  <td>
                    <SiteField name="emailBilling" fallback="billing@pestcontrolgoa.in" />
                  </td>
                </tr>
                <tr>
                  <th>GSTIN</th>
                  <td>On your bill</td>
                </tr>
                <tr>
                  <th>Website</th>
                  <td>pestcontrolgoa.in</td>
                </tr>
              </tbody>
            </table>
          </section>
          <section id="licence">
            <h2>Pest control licence</h2>
            <p>
              {"Licence number, held by Proaktive Pest Control: "}
              <SiteField name="licence" fallback="DOA-GOA/I.ACT-68/PCO/FORM III/25-26/00210" />
            </p>
            <p>
              Our work is governed by the Insecticides Act, 1968 and the rules made under it. In Goa, the
              licensing authority is the Directorate of Agriculture, Government of Goa.
            </p>
            <p>
              We use insecticides registered with the Central Insecticides Board and Registration Committee.
              Ask our technician to show you the label.
            </p>
          </section>
          <section id="grievance">
            <h2>Grievance officer</h2>
            <table className="rules">
              <tbody>
                <tr>
                  <th>Name</th>
                  <td>
                    <SiteField name="grievanceName" fallback="Abhishek Rane" />
                  </td>
                </tr>
                <tr>
                  <th>Position</th>
                  <td>Grievance officer</td>
                </tr>
                <tr>
                  <th>Phone</th>
                  <td>
                    <SiteField name="phone" fallback="To be added before launch" />
                  </td>
                </tr>
                <tr>
                  <th>Email</th>
                  <td>
                    <SiteField name="email" fallback="info@pestcontrolgoa.in" />
                  </td>
                </tr>
              </tbody>
            </table>
            <p>
              Tell us your name, booking date, address and what went wrong. We acknowledge complaints within
              48 hours and aim to settle them within one month.
            </p>
            <p>
              {"You can also call the National Consumer Helpline on "}
              <a href="tel:1915">1915</a>.
            </p>
          </section>
          <section id="policies">
            <h2>Our policies</h2>
            <ul>
              <li>
                <Link to="/terms.html">Terms and conditions</Link>
              </li>
              <li>
                <Link to="/refunds.html">Refunds, cancellations and warranty</Link>
              </li>
              <li>
                <Link to="/privacy.html">Privacy policy</Link>
              </li>
              <li>
                <Link to="/safety.html">Safety and insecticides</Link>
              </li>
            </ul>
          </section>
          <section id="content">
            <h2>About this website</h2>
            <p>
              Pest advice on this website is general information. It does not replace an inspection, a label
              or a doctor. Pictures and the sample visit records are illustrations.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
