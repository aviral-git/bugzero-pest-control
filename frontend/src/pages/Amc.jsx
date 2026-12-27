import AskButton from "../components/chat/AskButton.jsx";
import { Link } from "react-router";
import WhatsAppLink from "../components/WhatsAppLink.jsx";

export const meta = {
  title: "Pest control AMC in Goa: yearly plans | BugZero",
  description:
    "Yearly pest control plans (AMC) in Goa for homes, hotels, restaurants, offices, schools and hospitals. General pests, mosquitoes, rodents and more.",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Pest control AMC in Goa: yearly plans",
      description:
        "Yearly pest control plans (AMC) in Goa for homes, hotels, restaurants, offices, schools and hospitals. General pests, mosquitoes, rodents and more.",
      serviceType: "Pest control",
      areaServed: { "@type": "State", name: "Goa" },
      provider: {
        "@type": "LocalBusiness",
        name: "BugZero 24/7 Pest Control Goa",
        url: "https://pestcontrolgoa.in/",
      },
      url: "https://pestcontrolgoa.in/amc.html",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://pestcontrolgoa.in/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Pest control services",
          item: "https://pestcontrolgoa.in/services.html",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Pest control AMC in Goa: yearly plans",
          item: "https://pestcontrolgoa.in/amc.html",
        },
      ],
    },
  ],
};

export default function Amc() {
  return (
    <>
      <div className="w">
        <section className="ph">
          <div className="pt">
            <h1>Yearly pest control plans (AMC) in Goa</h1>
            <p>
              Pests plan ahead. So can you. General pest control four times a year, with mosquito, rodent or
              snake care added if your place needs it.
            </p>
            <div className="bt">
              <Link to="/book.html?plan=1" className="btn">
                Ask for a plan quote
              </Link>
              <Link to="#fit" className="btn ghost">
                Which plan fits me?
              </Link>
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
      <section className="sec" id="cover">
        <div className="w">
          <h2>What a yearly plan can cover</h2>
          <p className="lede">
            Pick what your place needs. We inspect first and customise the plan with you.
          </p>
          <div
            className="tw"
            tabIndex="0"
            role="region"
            aria-label="What a yearly plan can cover for each kind of place"
          >
            <table className="rules">
              <thead>
                <tr>
                  <th scope="col">Your place</th>
                  <th scope="col">Your plan can include</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Homes</th>
                  <td>General pest control, mosquitoes, rodents, snake prevention outdoors</td>
                </tr>
                <tr>
                  <th scope="row">Hotels, Airbnb, homestays and restaurants</th>
                  <td>All of the above, and bed bugs</td>
                </tr>
                <tr>
                  <th scope="row">Corporate offices, hospitals, schools and government</th>
                  <td>General pest control, mosquitoes, rodents, snake prevention outdoors</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="note2" style={{ marginTop: "28px" }}>
            <h3>Not part of a yearly plan</h3>
            <p>
              <Link to="/pest-termites.html">Anti-termite treatment</Link>
              {" and "}
              <Link to="/pest-wood-borers.html">wood borer treatment</Link>
              {
                " are separate jobs, each with its own quote. Building sites do not need a yearly plan either."
              }
            </p>
          </div>
        </div>
      </section>
      <section className="sec grey" id="benefits">
        <div className="w">
          <h2>What you get with a yearly plan</h2>
          <div className="biz">
            <div>
              <h3>Nothing to remember</h3>
              <p className="m">We agree the dates for the whole year at the start.</p>
            </div>
            <div>
              <h3>The everyday pests, together</h3>
              <p className="m">
                Each general service covers ants, cockroaches, spiders, lizards, silverfish and small crawling
                insects.
              </p>
            </div>
            <div>
              <h3>An inspection every time</h3>
              <p className="m">
                We look before we treat, and tell you about gaps, leaks and damp while they are still small.
              </p>
            </div>
            <div>
              <h3>We know your place</h3>
              <p className="m">
                Your last record shows what we found and where, so each visit starts from there.
              </p>
            </div>
            <div>
              <h3>One quote for the year</h3>
              <p className="m">
                A plan is discounted against booking the same services one by one. You see it in writing
                first.
              </p>
            </div>
            <div>
              <h3>Ready for the seasons</h3>
              <p className="m">
                Your general services are spread across the year: before, during and after the rains.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="w">
          <h2>One visit or a yearly plan?</h2>
          <p className="lede">Both are good. It depends on your place.</p>
          <div className="tw" tabIndex="0" role="region" aria-label="One visit compared with a yearly plan">
            <table className="rules cmp">
              <thead>
                <tr>
                  <th scope="col">
                    <span className="sr">What changes</span>
                  </th>
                  <th>One visit</th>
                  <th>Yearly plan (AMC)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>Best for</th>
                  <td>A small problem you see for the first time</td>
                  <td>Pests that return, homes with a garden, and businesses</td>
                </tr>
                <tr>
                  <th>Visits</th>
                  <td>One. For a heavy case we may advise a paid re-service.</td>
                  <td>
                    Four general services, one every three months. Mosquito, rodent and snake visits have
                    their own dates.
                  </td>
                </tr>
                <tr>
                  <th>When we come</th>
                  <td>After you see the pest</td>
                  <td>On agreed dates, before it builds up again</td>
                </tr>
                <tr>
                  <th>Your quote</th>
                  <td>Made for that visit</td>
                  <td>Made for your place and pests, and agreed once</td>
                </tr>
                <tr>
                  <th>Records</th>
                  <td>For that visit</td>
                  <td>For every visit, so you can see if things improve</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="sec grey">
        <div className="w">
          <h2>Goa’s pests change with the season</h2>
          <div className="biz">
            <div>
              <h3>Before the rains</h3>
              <p className="m">
                Rats look for a dry place and ants move indoors. We check roofs, stores and the gaps they use.
              </p>
            </div>
            <div>
              <h3>During the rains</h3>
              <p className="m">
                Still water breeds mosquitoes, and damp brings ants and cockroaches indoors. We check drains,
                tanks and gardens.
              </p>
            </div>
            <div>
              <h3>After the rains</h3>
              <p className="m">
                Homes open up and guests arrive. We check kitchens, bedrooms and stores before the busy
                months.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec" id="fit">
        <div className="w">
          <div className="askband">
            <img className="face" src="/face-think.webp" alt="" width="240" height="240" />
            <div>
              <h2>Which plan fits me?</h2>
              <p>Three quick questions, and an honest answer. If one visit is enough, we say so.</p>
              <AskButton className="btn" topic="planner" question="Which plan fits me?">
                Ask BugZero
              </AskButton>
            </div>
          </div>
        </div>
      </section>
      <section className="sec grey">
        <div className="w two2">
          <div>
            <h2>What your plan says in writing</h2>
            <ul className="ticks">
              <li>Which pests and which areas it covers</li>
              <li>The dates of every visit</li>
              <li>Your quote and how you pay</li>
              <li>What happens if pests come between services</li>
              <li>What happens if you end the plan early</li>
            </ul>
          </div>
          <div>
            <h2>Good to know</h2>
            <ul className="ticks">
              <li>A busy kitchen or hotel can ask for more services. We agree the number in writing.</li>
              <li>
                Airbnb homes and daily rentals get their own quote. It depends on the place and how often we
                come.
              </li>
              <li>Visits between 8 pm and 8 am carry a night service fee.</li>
              <li>
                A plan is not a promise that you will never see a pest. It means someone is keeping watch.
              </li>
              <li>
                There is no warranty for commercial places and short stays. For homes, a warranty applies only
                if your quote says so.
              </li>
            </ul>
            <p>
              <Link to="/terms.html#plans">Terms for yearly plans</Link>
            </p>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="w">
          <h2>If something is not right, we come back</h2>
          <p className="lede">
            {
              "Tell us within 7 days of a visit. For a fair complaint, we work on the same problem again once, at no extra charge, on our next available date. "
            }
            <Link to="/refunds.html#happy">What it covers</Link>
          </p>
          <p>
            {"Thinking of ending a plan early? "}
            <Link to="/refunds.html#plans">Read what happens</Link>
            {" before you agree to one."}
          </p>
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
