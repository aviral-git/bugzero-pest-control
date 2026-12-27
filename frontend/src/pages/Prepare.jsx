import { Link } from "react-router";
import SelfCheck from "../components/SelfCheck.jsx";
import WhatsAppLink from "../components/WhatsAppLink.jsx";

export const meta = {
  title: "Prepare for your pest control visit | BugZero Goa",
  description:
    "What to put away, cover and move before a pest control visit, what to do after the treatment, and what to know before wood is treated.",
};

export default function Prepare() {
  return (
    <>
      <div className="w">
        <section className="ph">
          <div className="pt">
            <h1>Get ready for your visit</h1>
            <p>Remove what you can. Cover what you cannot move. Store food and personal items away.</p>
            <div className="bt">
              <Link to="#prepcheck" className="btn">
                Check you are ready
              </Link>
              <a href="/BugZero-customer-guide.pdf" className="btn ghost">
                Download the full guide
              </a>
            </div>
          </div>
          <div className="pbig b">
            <img
              className="cast c-present"
              src="/man-present.webp"
              alt="BugZero technician showing the way"
              width="663"
              height="1100"
            />
          </div>
        </section>
      </div>
      <section className="sec">
        <div className="w">
          <SelfCheck
            id="prepcheck"
            bookTo="/book.html"
            items={[
              "Food, plates and utensils are put away or covered",
              "Kitchen counters and the dining table are clear",
              "Medicines, toothbrushes and cosmetics are put away",
              "We can reach the skirting, corners and under the sinks",
              "Electronics and delicate things are moved or covered",
              "Pet food, bowls and toys are put away, and pets have somewhere else to stay",
              "You have told us about babies, older people, pregnancy, breastfeeding, breathing trouble and fish tanks",
              "You know which surfaces are newly painted, polished or delicate",
            ]}
            results={[
              {
                from: 1,
                level: "low",
                title: "Good start",
                body: "Keep going. If something is hard to move, leave it and show the technician.",
              },
              {
                from: 5,
                level: "mid",
                title: "Nearly there",
                body: "Finish the food and medicines first. Those matter most.",
              },
              {
                from: 8,
                level: "high",
                title: "You are ready",
                body: "Please make sure an adult is at home to let us in and show us where you saw the pests.",
              },
            ]}
            start={["Tick what applies", "Your result shows here. Nothing is sent or saved."]}
          >
            <h2>Ready for the visit?</h2>
            <p className="lede">Tick each point as you finish it.</p>
          </SelfCheck>
          <p className="m after">
            Coming for bed bugs? Leave the bedding where it is and ask us first, because we need to see the
            bed.
          </p>
        </div>
      </section>
      <section className="sec grey" id="people">
        <div className="w two2">
          <div>
            <h2>Children, older people and pets</h2>
            <ul className="ticks">
              <li>Keep everyone, pets included, out until the technician says they can go back in.</li>
              <li>Take caged birds out before we start.</li>
              <li>
                Ask us how to move or cover a fish tank. Do not switch off the air pump unless we ask you to.
              </li>
            </ul>
          </div>
          <div id="after">
            <h2>After the treatment</h2>
            <ul className="ticks">
              <li>Let treated surfaces dry, and air the rooms the way we advise.</li>
              <li>Clean counters, tables and anything that touches food before you use it.</li>
              <li>Do not wash or mop other treated areas unless we tell you to.</li>
              <li>Do not wipe away gel bait, or use other insecticides on treated areas.</li>
              <li>Do not let children or pets touch, lick or chew treated surfaces.</li>
            </ul>
          </div>
        </div>
        <p className="w m after">
          How long to stay out depends on the product, its label and your place. The instructions the
          technician gives you always come first.
        </p>
      </section>
      <section className="sec" id="wood">
        <div className="w two2">
          <div>
            <h2>Before we treat wood</h2>
            <p>
              {
                "For wood borers, we spray the wood, inject it, or do both. Termites that live inside wood can need the same care. "
              }
              <b>This can stain, mark or discolour the wood, or change its polish, paint or finish.</b>
            </p>
            <p>
              {
                "We do not repair, repaint or repolish wood, and we are not responsible for changes to the finish that come from the treatment. This does not take away your rights under the law. "
              }
              <Link to="/terms.html#wood">Read the full terms</Link>
            </p>
          </div>
          <div>
            <h2>Please tell us first</h2>
            <ul className="ticks">
              <li>If the wood is delicate, valuable or newly finished</li>
              <li>About earlier treatments, repairs or damage</li>
            </ul>
            <p>
              We note your agreement before we start. A small test patch cannot promise that the rest will
              leave no mark.
            </p>
          </div>
        </div>
      </section>
      <section className="w">
        <div className="cta">
          <div className="peek">
            <img
              src="/man-call.webp"
              alt="BugZero technician on the phone"
              width="384"
              height="1100"
              loading="lazy"
            />
          </div>
          <div>
            <h2>See a bug? Say BugZero.</h2>
            <p>Send a photo and your area. We tell you what it is and what we suggest.</p>
          </div>
          <div className="three">
            <Link to="/contact.html#write" className="btn dark">
              Send an enquiry
            </Link>
            <WhatsAppLink className="btn white" />
            <Link to="/contact.html#write" className="btn white">
              Email
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
