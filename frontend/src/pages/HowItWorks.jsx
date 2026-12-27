import { Link } from "react-router";
import TreatmentFilm from "../components/film/TreatmentFilm.jsx";
import WhatsAppLink from "../components/WhatsAppLink.jsx";

export const meta = {
  title: "How a BugZero visit works | Pest control in Goa",
  description:
    "From your first photo to the aftercare: how a BugZero pest control visit works, how to prepare, and what results to expect.",
};

export default function HowItWorks() {
  return (
    <>
      <div className="w">
        <section className="ph">
          <div className="pt">
            <h1>Know what happens before we knock</h1>
            <p>Four steps, one clear plan and no surprises.</p>
            <div className="bt">
              <Link to="/book.html" className="btn">
                Book now
              </Link>
            </div>
          </div>
          <div className="pimg">
            <img src="/scene-flat.svg" alt="Cutaway of an apartment block" width="900" height="690" />
          </div>
        </section>
      </div>
      <section className="sec">
        <div className="w">
          <h2>The visit</h2>
          <ol className="steps withman">
            <li>
              <img
                className="si"
                src="/man-call.webp"
                alt="Technician on the phone"
                width="384"
                height="1100"
                loading="lazy"
              />
              <h3>Send a photo</h3>
              <p className="m">The pest, droppings or damage. It tells us what to bring.</p>
            </li>
            <li>
              <img
                className="si"
                src="/man-look.webp"
                alt="Technician kneeling with a torch"
                width="750"
                height="1080"
                loading="lazy"
              />
              <h3>We inspect</h3>
              <p className="m">You get a plan and a quote made for your place before any work starts.</p>
            </li>
            <li>
              <img
                className="si"
                src="/man-spray.webp"
                alt="Technician with a sprayer, mask and goggles"
                width="466"
                height="1342"
                loading="lazy"
              />
              <h3>We treat</h3>
              <p className="m">Baits, traps or treatment go where the pest is.</p>
            </li>
            <li>
              <img
                className="si"
                src="/man-thumb.webp"
                alt="Technician giving a thumbs up"
                width="370"
                height="1100"
                loading="lazy"
              />
              <h3>We tell you what is next</h3>
              <p className="m">
                When you can go back in, what to clean, and what to change to keep pests away.
              </p>
            </li>
          </ol>
          <div className="prep">
            <div>
              <h3>Before we arrive</h3>
              <ul>
                <li>Put away or cover food, utensils and personal items.</li>
                <li>Clear the way to skirting, corners and under sinks.</li>
                <li>
                  Tell us about babies, older people, pregnancy, breastfeeding, breathing trouble, pets and
                  fish tanks.
                </li>
              </ul>
            </div>
            <div>
              <h3>After we leave</h3>
              <ul>
                <li>Keep people and pets out until the time we give you.</li>
                <li>Clean surfaces that touch food before you use them.</li>
                <li>Do not wash other treated areas or wipe away gel unless we say so.</li>
              </ul>
            </div>
          </div>
          <p className="more">
            <Link to="/prepare.html" className="btn ghost2">
              See the full list for each room
            </Link>
          </p>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: "0" }}>
        <div className="w">
          <h2>Watch each treatment</h2>
          <TreatmentFilm
            film="cockroach"
            label="Choose a treatment"
            choices={[
              ["cockroach", "Cockroaches"],
              ["ant", "Ants"],
              ["termite", "Termites, finished building"],
              ["termitenew", "Termites, new building"],
              ["rat", "Rats and mice"],
              ["bedbug", "Bed bugs"],
              ["mosquito", "Mosquitoes"],
              ["fly", "Flies"],
              ["spider", "Spiders and lizards"],
            ]}
          />
        </div>
      </section>
      <div className="greyw">
        <section className="sec" id="control">
          <div className="w split">
            <div>
              <h2>Control, not extermination</h2>
              <p className="lede">
                Nobody can promise that a pest will never return. Here is what we do promise to work on.
              </p>
            </div>
            <dl className="trio">
              <div>
                <dt>Bring it down</dt>
                <dd>We reduce the infestation you have now.</dd>
              </div>
              <div>
                <dt>Close the way in</dt>
                <dd>We show you the gaps, water and food that let pests settle.</dd>
              </div>
              <div>
                <dt>Keep it down</dt>
                <dd>
                  For heavy cases we may advise a paid re-service. Businesses can choose a regular plan.
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </div>
      <section className="sec">
        <div className="w two2">
          <div>
            <h2>What shapes your quote</h2>
            <ul className="ticks">
              <li>Which pest it is</li>
              <li>The size and type of place</li>
              <li>How far it has spread</li>
              <li>How many visits it needs</li>
              <li>The time of the visit. Visits between 8 pm and 8 am carry a night service fee.</li>
            </ul>
          </div>
          <div>
            <h2>What can slow results</h2>
            <ul className="ticks">
              <li>Gaps, leaks and open bins that stay as they are</li>
              <li>Pests coming in from next door</li>
              <li>Wiping away bait or spraying over it</li>
              <li>Rooms we could not get into</li>
            </ul>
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
