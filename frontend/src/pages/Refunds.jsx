import { Link } from "react-router";
import SiteField from "../components/SiteField.jsx";

export const meta = {
  title: "Refund, cancellation and warranty policy | BugZero",
  description:
    "BugZero cancellation, refund and warranty policy. Free cancellation up to 4 hours before a visit, and what we put right if you are not happy.",
};

export default function Refunds() {
  return (
    <>
      <div className="w dochead">
        <h1>Refunds, cancellations and warranty</h1>
        <p>
          The short version: cancel free up to 4 hours before. After a visit, we put fair complaints right
          with one more service instead of a refund.
        </p>
        <p className="m">Last updated: 24 December 2026</p>
      </div>
      <div className="w doc">
        <nav className="toc" aria-label="On this page">
          <b>On this page</b>
          <Link to="#cancel">Changing or cancelling a visit</Link>
          <Link to="#wecancel">If we cancel</Link>
          <Link to="#refunds">When you get a refund</Link>
          <Link to="#reservice">Re-service</Link>
          <Link to="#happy">If you are not happy: we work to put it right</Link>
          <Link to="#norefund">When we do not refund</Link>
          <Link to="#warranty">Warranty</Link>
          <Link to="#plans">Ending a yearly plan (AMC)</Link>
          <Link to="#rights">Your legal rights</Link>
        </nav>
        <div className="prose">
          <section id="cancel">
            <h2>Changing or cancelling a visit</h2>
            <p>
              <b>Free up to 4 hours before.</b>
              {
                " You can cancel or move a visit free of charge until 4 hours before the start time we confirmed."
              }
            </p>
            <p>
              <b>Less than 4 hours before.</b>
              {
                " A cancellation charge may apply. We tell you the amount in your quote or booking message before you confirm."
              }
            </p>
            <p>
              <b>Urgent visits.</b>
              {
                " If you book a visit that starts in less than 4 hours, your booking message says what applies if you cancel."
              }
            </p>
            <p>
              <b>If we cannot get in.</b>
              {
                " If our technician arrives and nobody can let them in, or the place is not ready for treatment, a visit charge may apply."
              }
            </p>
            <p>
              To cancel, use the same WhatsApp chat or phone number you booked with. The time we receive your
              message is the time that counts.
            </p>
          </section>
          <section id="wecancel">
            <h2>If we cancel</h2>
            <p>
              If we cannot make a visit, we offer you a new time or a full refund of what you paid for that
              visit.
            </p>
          </section>
          <section id="refunds">
            <h2>When you get a refund</h2>
            <ul>
              <li>You cancelled a visit in time and had already paid.</li>
              <li>We cancelled and you do not want a new time.</li>
              <li>You were charged twice or charged the wrong amount.</li>
            </ul>
            <p>
              We start the refund within 7 working days of agreeing it, to the same account or card you paid
              from. Your bank may take a few more days. We refund cash payments by bank transfer or UPI.
            </p>
            <p>
              {"Questions about a refund or a bill: "}
              <SiteField name="emailBilling" fallback="billing@pestcontrolgoa.in" />
            </p>
          </section>
          <section id="reservice">
            <h2>Re-service</h2>
            <p>
              General pest control is one visit, and a second visit is not part of the quote. If the
              infestation is heavy, we may advise one re-service about 20 days later. It is charged
              separately, and we send you a quote before you agree.
            </p>
            <p>
              Bed bugs can need 1 to 3 services, with the second about 18 days after the first. Each service
              after the first is charged.
            </p>
          </section>
          <section id="happy">
            <h2>If you are not happy: we work to put it right</h2>
            <p>
              {"If you are not happy with a visit, tell us "}
              <b>within 7 days</b>
              {
                " and send photos. The sooner you tell us, the better we can see what went wrong. We look into every complaint."
              }
            </p>
            <p>
              <b>One rectification service.</b>
              {
                " If the complaint is fair, or we missed part of the work, we come back and work on it again once, at no extra charge. We give you the next available date in our calendar."
              }
            </p>
            <p>
              <b>What it covers.</b>
              {
                " The same pest, in the same rooms or areas, as the service you paid for. It is a repeat of the work, not a refund, a warranty or a new service."
              }
            </p>
            <p>
              <b>What it does not cover.</b>
            </p>
            <ul>
              <li>A new pest, or a new area</li>
              <li>A place where our advice on cleaning, leaks, gaps or waste was not followed</li>
              <li>Baits, traps or treated areas that were cleaned, moved or sprayed over</li>
              <li>
                A second visit that we had already advised, such as the re-service for a heavy infestation or
                a further bed bug service. That visit is charged.
              </li>
            </ul>
          </section>
          <section id="norefund">
            <h2>When we do not refund</h2>
            <p>
              {
                "Once a visit is done as agreed, the amount paid for it is not returned. It has already gone into the insecticides, travel, technicians’ salaries and office expenses for your job. Instead of a refund, we offer the "
              }
              <Link to="#happy">rectification service</Link>
              {" when the complaint is fair."}
            </p>
            <p>
              Pests seen again later are not a reason for a refund. Pest control reduces and manages pests. It
              does not remove them for ever.
            </p>
          </section>
          <section id="warranty">
            <h2>Warranty</h2>
            <p>
              <b>What we do.</b>
              {
                " We provide pest control, not extermination. We work to reduce the infestation you have and to help keep pests from troubling you in future."
              }
            </p>
            <p>
              <b>No warranty applies to:</b>
            </p>
            <ul>
              <li>heavy infestations, which our technician will point out at the inspection</li>
              <li>
                commercial places, including restaurants, cafes, cloud kitchens, commercial kitchens,
                canteens, hotels, shops, offices, schools, hospitals and clinics
              </li>
              <li>short stays, including Airbnb homes, homestays, holiday villas and daily rentals</li>
            </ul>
            <p>
              <b>Other homes.</b>
              {
                " A warranty applies only if it is written on your quote. The quote says which pest and rooms it covers and until when. If the quote does not mention a warranty, there is none."
              }
            </p>
            <p>
              <b>Yearly plans.</b>
              {
                " A plan gives you regular care, not a warranty. If a covered pest troubles you between services, the "
              }
              <Link to="/terms.html#plans">plan terms</Link>
              {" say what we do."}
            </p>
          </section>
          <section id="plans">
            <h2>Ending a yearly plan (AMC)</h2>
            <p>
              The amount for a yearly plan is already discounted, because it is set for all four services
              together.
            </p>
            <ul>
              <li>
                <b>After two services are done.</b>
                {
                  " If you cancel the plan for any reason, the amount paid is not refundable. You are welcome to keep the plan and use your remaining services on the agreed dates."
                }
              </li>
              <li>
                <b>Before two services are done.</b>
                {
                  " We charge the services already done at our normal single-visit rate, not the discounted plan rate, and refund the balance."
                }
              </li>
              <li>
                <b>If we end the plan</b>, or cannot do the remaining services, we refund the services we have
                not done.
              </li>
            </ul>
            <p>
              {"To cancel, write to "}
              <SiteField name="emailBilling" fallback="billing@pestcontrolgoa.in" />
              {
                " with your name and booking details. We show you this rule in your plan document before you pay."
              }
            </p>
          </section>
          <section id="rights">
            <h2>Your legal rights</h2>
            <p>
              {
                "Every rule on this page applies as far as the law allows. Nothing here takes away your rights under the Consumer Protection Act, 2019, including when a service was not done or was done badly. If you are unhappy, "
              }
              <Link to="/legal.html#grievance">contact our grievance officer</Link>.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
