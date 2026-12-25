import { Link } from "react-router";
import SiteField from "../components/SiteField.jsx";

export const meta = {
  title: "Terms and conditions | BugZero",
  description:
    "Terms for BugZero pest control services in Goa: bookings, quotes, visits, yearly plans, warranty, complaints, heat and wood treatment.",
};

export default function Terms() {
  return (
    <>
      <div className="w dochead">
        <h1>Terms and conditions</h1>
        <p>
          {
            "These terms apply when you use this website or book a BugZero service. Please read them with our "
          }
          <Link to="/refunds.html">refund policy</Link>
          {" and "}
          <Link to="/privacy.html">privacy policy</Link>.
        </p>
        <p className="m">Last updated: 24 December 2026</p>
      </div>
      <div className="w doc">
        <nav className="toc" aria-label="On this page">
          <b>On this page</b>
          <Link to="#who">Who we are</Link>
          <Link to="#booking">Bookings</Link>
          <Link to="#price">Quotes and payment</Link>
          <Link to="#cancel">Changes and cancellations</Link>
          <Link to="#you">What we need from you</Link>
          <Link to="#treatment">Treatments and safety</Link>
          <Link to="#visits">How many visits</Link>
          <Link to="#plans">Yearly plans (AMC)</Link>
          <Link to="#results">What to expect from pest control</Link>
          <Link to="#warranty">Warranty</Link>
          <Link to="#happy">Complaints and rectification</Link>
          <Link to="#food">Food businesses</Link>
          <Link to="#rodents">Rodent control</Link>
          <Link to="#heat">Heat treatment for bed bugs</Link>
          <Link to="#wood">Treatment on wood</Link>
          <Link to="#damage">Damage and responsibility</Link>
          <Link to="#photos">Photos and records</Link>
          <Link to="#site">Using this website</Link>
          <Link to="#beyond">Events we cannot control</Link>
          <Link to="#law">Law and disputes</Link>
          <Link to="#changes">Changes to these terms</Link>
        </nav>
        <div className="prose">
          <section id="who">
            <h2>Who we are</h2>
            <p>
              {"“BugZero”, “we” and “us” mean the business named on our "}
              <Link to="/legal.html">legal page</Link>. “You” means the person or business that books or
              receives the service.
            </p>
          </section>
          <section id="booking">
            <h2>Bookings</h2>
            <p>
              A message, call or form is a request. A booking is made only when we confirm the time and the
              quote and you agree. You must be 18 or older, and allowed to give us access to the place.
            </p>
            <p>We may refuse or stop a job if it would be unsafe or unlawful.</p>
          </section>
          <section id="price">
            <h2>Quotes and payment</h2>
            <p>
              We give you a quote before work starts. It is based on what you tell us and what we find at the
              inspection. If we find something that changes the quote, we ask you first.
            </p>
            <p>
              <b>Night visits.</b>
              {
                " Night means 8 pm to 8 am, Indian time. A service done at night carries a night service fee. We show it in your quote before you agree."
              }
            </p>
            <p>
              {
                "Your quote says how and when to pay, and whether tax is included. You get a bill for every job. Billing questions: "
              }
              <SiteField name="emailBilling" fallback="billing@pestcontrolgoa.in" />
            </p>
          </section>
          <section id="cancel">
            <h2>Changes and cancellations</h2>
            <p>
              {
                "You can change or cancel free up to 4 hours before your visit. After that, a charge may apply. Full rules are in our "
              }
              <Link to="/refunds.html">refund and cancellation policy</Link>.
            </p>
          </section>
          <section id="you">
            <h2>What we need from you</h2>
            <ul>
              <li>Someone aged 18 or older at the site.</li>
              <li>Access to every area to be treated, with power and water.</li>
              <li>
                {"Food, utensils and personal items covered or put away, as our "}
                <Link to="/prepare.html">guide to preparing</Link>
                {" explains."}
              </li>
              <li>
                Honest answers about children, older people, pregnancy, asthma, allergies, pets, fish tanks
                and water sources.
              </li>
              <li>Following the stay-out time and cleaning advice we give you.</li>
            </ul>
          </section>
          <section id="treatment">
            <h2>Treatments and safety</h2>
            <p>
              General pest control may use spray, gel bait or both. Our technician decides after checking the
              pest, the site, and the people and pets who live there. Tell us before we start if you prefer
              one, and we will say if it suits your case.
            </p>
            <p>
              We use insecticides approved for use in India and apply them as the label directs. No
              insecticide is free of risk. If you do not follow our safety instructions, people, pets or
              property may be harmed.
            </p>
          </section>
          <section id="visits">
            <h2>How many visits</h2>
            <p>
              General pest control is one visit. If the infestation is heavy, we may advise one re-service,
              about 20 days after the first visit. The re-service is charged. We send you a quote first, and
              you decide. Bed bugs can need 1 to 3 services, with the second about 18 days after the first.
              Each service after the first is charged. Other work, such as rats, soil termites and yearly
              plans, covers the visits written on your quote.
            </p>
          </section>
          <section id="plans">
            <h2>Yearly plans (AMC)</h2>
            <p>
              A yearly plan has four general pest control services, one every three months, unless your plan
              says something else in writing. If your plan also covers mosquitoes, rodents, snake prevention
              or bed bugs, those visits follow the dates written in it.
            </p>
            <p>
              <b>Not included.</b>
              {
                " Anti-termite treatment and wood borer treatment are not part of any yearly plan. Each has its own quote."
              }
            </p>
            <p>
              <b>Homes and offices.</b>
              {
                " If a pest your plan covers comes back between services, a plan for a home you live in or for an office includes one extra service in the plan year at no charge. Any more extra services are charged, and we send you a quote first. It is not a warranty."
              }
            </p>
            <p>
              <b>Other businesses and short stays.</b>
              {
                " Plans for restaurants, hotels, shops, Airbnb homes, homestays and daily rentals do not include a free extra service. An extra service is charged, and we send you a quote first."
              }
            </p>
            <p>
              <b>Ending a plan.</b>
              {
                " The plan amount is already discounted. If you cancel after two services are done, the amount paid is not refundable. If you cancel before that, we charge the services already done at our normal single-visit rate and refund the balance. The "
              }
              <Link to="/refunds.html#plans">refund policy</Link>
              {" has the full rule."}
            </p>
          </section>
          <section id="results">
            <h2>What to expect from pest control</h2>
            <p>
              Our service aims to reduce an existing infestation and help prevent new trouble. It is not
              extermination, and we do not promise that a place will stay free of pests. Results depend on the
              building, cleaning, neighbours, weather and the size of the infestation.
            </p>
          </section>
          <section id="warranty">
            <h2>Warranty</h2>
            <p>
              {
                "There is no warranty for heavy infestations, commercial places or short stays such as hotels, restaurants, Airbnb homes and daily rentals. For other homes, a warranty applies only if it is written on your quote. See the "
              }
              <Link to="/refunds.html#warranty">warranty rules</Link>.
            </p>
          </section>
          <section id="happy">
            <h2>Complaints and rectification</h2>
            <p>
              {
                "Please tell us about a problem within 7 days of the visit. If a complaint is fair, we offer one rectification service at no extra charge, on the next available date in our calendar. We do not refund a visit that was done as agreed. The "
              }
              <Link to="/refunds.html#happy">refund policy</Link>
              {" says what this covers. This does not take away any right you have under the law."}
            </p>
          </section>
          <section id="food">
            <h2>Food businesses</h2>
            <p>
              You remain responsible for your food licence, hygiene and food safety plan. We give you a record
              of our visit. Keep it with your own records.
            </p>
          </section>
          <section id="rodents">
            <h2>Rodent control</h2>
            <p>
              <b>One-time service.</b>
              {
                " This covers inspection, installing traps or bait stations, and closing the entry points that your quote lists. Checking the traps and disposing of any catch is done by you or your housekeeping team."
              }
            </p>
            <p>
              <b>Yearly plans (AMC).</b>
              {
                " If your plan covers rodents, we also check the bait stations and replace the bait on repeat visits."
              }
            </p>
            <p>
              <b>Not included.</b>
              {
                " No service or plan includes finding, removing or disposing of rats or mice. A rat that eats bait can die out of reach, and there may be a smell for some days."
              }
            </p>
          </section>
          <section id="heat">
            <h2>Heat treatment for bed bugs</h2>
            <p>Heat treatment is an add-on service with its own quote, which you see before you agree.</p>
            <p>
              Heat can discolour, shrink, warp or damage some fabrics, foam, finishes, glue and fittings. Tell
              us before we start about anything that is delicate, valuable or sensitive to heat, and move it
              out if we ask you to. We explain this before the work and note your agreement in the service
              report. We do not accept liability for discolouring or damage to fabric and other items that
              comes from the heat. This does not take away any right you have under the law.
            </p>
            <p>
              We try to save your mattress. If the infestation is too deep, we may advise you to discard it. A
              new mattress is not part of our service.
            </p>
          </section>
          <section id="wood">
            <h2>Treatment on wood</h2>
            <p>
              For wood borers we spray insecticide on the wood, inject it, or do both. This section also
              applies when we treat wood for termites. The standard treatment has a strong smell. Ask us for
              an odourless option before we start if this matters to you. This can leave stains, marks,
              discolouration or other visible changes to the wood, polish, paint, varnish or finish. A small
              test patch does not guarantee that the full treatment will leave no mark.
            </p>
            <p>
              Tell us before we start about any wood that is delicate, valuable, newly finished or important
              for its looks. We explain this to you before the work and note your agreement in the service
              report.
            </p>
            <p>
              Our service does not include restoring, refinishing, repainting, repolishing or repairing wood.
              We are not responsible for changes to the wood or its finish that come from the insecticide
              treatment. This does not take away any right you have under the law.
            </p>
          </section>
          <section id="damage">
            <h2>Damage and responsibility</h2>
            <p>
              We take care of your place. If you think we damaged something, tell us as soon as you can and
              send photos, so that we can look into it. We are responsible for loss caused by our
              carelessness. We are not responsible for damage that pests had already done, for hidden faults
              in the building, or for loss caused by not following our instructions.
            </p>
            <p>Nothing in these terms limits a responsibility that the law does not allow us to limit.</p>
          </section>
          <section id="photos">
            <h2>Photos and records</h2>
            <p>
              We ask before we take photos. They show pests, damage and treated areas, for your record. We do
              not publish photos that identify you or your business unless you agree in writing.
            </p>
          </section>
          <section id="site">
            <h2>Using this website</h2>
            <p>
              The game and pest pictures are illustrations. Pest advice here is general and does not replace
              an inspection. The BugZero name, logo, pictures and words belong to us. Please ask before you
              use them.
            </p>
          </section>
          <section id="beyond">
            <h2>Events we cannot control</h2>
            <p>
              Floods, storms, strikes, road closures or government orders may delay a visit. We will tell you
              and offer a new time.
            </p>
          </section>
          <section id="law">
            <h2>Law and disputes</h2>
            <p>
              Our pest control work is governed by the Insecticides Act, 1968 and the rules made under it. In
              Goa, the Directorate of Agriculture, Government of Goa, is the licensing authority, and we work
              under the rules it lays down. This does not mean that the Government of Goa endorses us.
            </p>
            <p>
              {"Indian law applies to these terms. Please "}
              <Link to="/legal.html#grievance">contact our grievance officer</Link>
              {
                " first. If we cannot settle it, the courts in Goa can decide. You can also go to a consumer commission as the law allows."
              }
            </p>
          </section>
          <section id="changes">
            <h2>Changes to these terms</h2>
            <p>
              We may update these terms. The terms on this page when you confirm a booking apply to that
              booking.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
