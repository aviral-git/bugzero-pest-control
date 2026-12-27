import { Link } from "react-router";
import WhatsAppLink from "../components/WhatsAppLink.jsx";

export const meta = {
  title: "Pest control services in Goa for every pest | BugZero",
  description:
    "General pest control, termites, wood borers, rodents, bed bugs, and mosquito and fly control in Goa. See which service fits your home, kitchen, hotel or office.",
};

export default function Services() {
  return (
    <>
      <div className="w">
        <section className="ph">
          <div className="pt">
            <h1>Pest control services in Goa</h1>
            <p>
              Pick your pest. We bring the plan. Every job starts with an inspection, so we treat the places
              where pests live.
            </p>
            <div className="bt">
              <Link to="/book.html" className="btn">
                Book now
              </Link>
            </div>
          </div>
          <div className="pimg">
            <img src="/scene-house.svg" alt="Cutaway of a Goan house" width="900" height="690" />
          </div>
        </section>
      </div>
      <section className="sec">
        <div className="w">
          <h2>General pest control</h2>
          <p className="lede">
            The basic service every home should have on a regular schedule. It covers ants, spiders,
            cockroaches, lizards, silverfish and small crawling insects, and suits offices, kitchens and
            hotels too.
          </p>
          <ul className="svc">
            <li>
              <Link to="/pest-cockroaches.html">
                <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                  <use href="#b-cockroach" x="8" y="8" width="84" height="84" />
                </svg>
                <b>Cockroaches</b>
                <span>Gel in the cracks, spray where it suits</span>
              </Link>
            </li>
            <li>
              <Link to="/pest-ants.html">
                <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                  <use href="#b-ant" x="8" y="8" width="84" height="84" />
                </svg>
                <b>Ants</b>
                <span>Bait that reaches the nest</span>
              </Link>
            </li>
            <li>
              <Link to="/pest-spiders-lizards.html">
                <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                  <use href="#b-spider" x="8" y="8" width="84" height="84" />
                </svg>
                <b>Spiders</b>
                <span>Webs down, corners treated</span>
              </Link>
            </li>
            <li>
              <Link to="/pest-spiders-lizards.html">
                <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                  <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M50 24C46 40 56 46 50 60" strokeWidth="13" />
                    <path d="M50 60C46 76 62 76 60 92" strokeWidth="5" />
                    <path
                      d="M45 34L30 28 26 18M55 34L70 28 74 18M46 56L30 62 26 74M54 56L70 62 74 74"
                      strokeWidth="4.500"
                    />
                  </g>
                  <path d="M50 6C58 8 60 16 57 23C54 29 46 29 43 23C40 16 42 8 50 6Z" fill="currentColor" />
                </svg>
                <b>Lizards</b>
                <span>Fewer insects and closed gaps, no insecticide on lizards</span>
              </Link>
            </li>
            <li>
              <Link to="/book.html?pest=silverfish">
                <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                  <use href="#b-silverfish" x="8" y="8" width="84" height="84" />
                </svg>
                <b>Silverfish and small crawling insects</b>
                <span>Damp corners, books and cupboards</span>
              </Link>
            </li>
          </ul>
          <div className="often">
            <p className="oh">What we recommend</p>
            <dl>
              <div>
                <dt>Best routine</dt>
                <dd>A yearly plan (AMC) with 4 services</dd>
              </div>
              <div>
                <dt>Heavy infestation</dt>
                <dd>One paid re-service after about 20 days</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
      <section className="sec grey">
        <div className="w">
          <h2>Termites</h2>
          <div className="biz">
            <div>
              <h3>After construction</h3>
              <p className="m">
                We drill where the floor meets the wall and treat the soil below. Wood is treated where it
                needs it.
              </p>
            </div>
            <div>
              <h3>Before construction</h3>
              <p className="m">
                We treat the soil in stages: the trenches, the filled earth and round the pipes, before the
                concrete goes in.
              </p>
            </div>
          </div>
          <p className="more">
            <Link to="/pest-termites.html">See how termite treatment works</Link>
          </p>
        </div>
      </section>
      <section className="sec">
        <div className="w">
          <h2>When you need more</h2>
          <ul className="svc">
            <li>
              <Link to="/pest-rats.html">
                <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                  <use href="#b-rat" x="8" y="8" width="84" height="84" />
                </svg>
                <b>Rodents</b>
                <span>Traps, locked bait boxes, closed gaps</span>
              </Link>
            </li>
            <li>
              <Link to="/pest-bed-bugs.html">
                <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                  <use href="#b-bedbug" x="8" y="8" width="84" height="84" />
                </svg>
                <b>Bed bugs</b>
                <span>Spray, odourless or heat treatment</span>
              </Link>
            </li>
            <li>
              <Link to="/pest-mosquitoes.html">
                <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                  <use href="#b-mosquito" x="8" y="8" width="84" height="84" />
                </svg>
                <b>Mosquitoes</b>
                <span>Larvae treatment, then fogging</span>
              </Link>
            </li>
            <li>
              <Link to="/pest-flies.html">
                <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                  <use href="#b-fly" x="8" y="8" width="84" height="84" />
                </svg>
                <b>Flies</b>
                <span>Clean the source, then treat</span>
              </Link>
            </li>
            <li>
              <Link to="/pest-wood-borers.html">
                <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                  <use href="#b-borer" x="8" y="8" width="84" height="84" />
                </svg>
                <b>Wood borers</b>
                <span>The wood is treated, piece by piece</span>
              </Link>
            </li>
            <li>
              <Link to="/snakes.html">
                <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                  <use href="#b-snake" x="8" y="8" width="84" height="84" />
                </svg>
                <b>Keeping snakes away</b>
                <span>Outdoors only: clear, close and control rats</span>
              </Link>
            </li>
          </ul>
          <div className="two2" style={{ marginTop: "36px" }} id="fogging">
            <div>
              <h3 className="h3">Mosquitoes and flies, indoors</h3>
              <p>
                ULV fogging: a very fine, cool mist for rooms, halls and corridors. People, pets and food stay
                out until the technician says you can go back in.
              </p>
            </div>
            <div>
              <h3 className="h3">Mosquitoes and flies, outdoors</h3>
              <p>
                ULV mist, diesel-based thermal fogging or both, for gardens, lawns and drains. Thermal fog is
                thick and smells of fuel, so keep people, pets and food away and shut the windows.
              </p>
            </div>
          </div>
          <p className="m" style={{ marginTop: "20px" }}>
            <b>We recommend fogging every week while mosquitoes or flies are active.</b>
            {
              " In Goa, mosquito fogging needs approval from the health authority first (Health Department circular, 19 June 2026). We fix a date only once that approval is in place."
            }
          </p>
        </div>
      </section>
      <section className="sec grey" id="places">
        <div className="w">
          <h2>What your place needs</h2>
          <div className="tw" tabIndex="0" role="region" aria-label="Services for each kind of place">
            <table className="rules">
              <thead>
                <tr>
                  <th scope="col">Your place</th>
                  <th scope="col">What we suggest</th>
                  <th scope="col">How often</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">
                    <Link to="/amc.html">Home or office</Link>
                  </th>
                  <td>General pest control. Mosquitoes, rodents or snake prevention if you need them</td>
                  <td>
                    A yearly plan with 4 services. A heavy case may need a re-service after about 20 days
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    <Link to="/food-businesses.html">Restaurant, cafe or kitchen</Link>
                  </th>
                  <td>Cockroaches, ants, rodents and flies, in line with the FSSAI rules</td>
                  <td>A yearly plan, agreed after inspection</td>
                </tr>
                <tr>
                  <th scope="row">
                    <Link to="/hotels.html">Hotel or resort</Link>
                  </th>
                  <td>General pest control, bed bugs, rodents, and thermal fogging outdoors</td>
                  <td>A yearly plan, agreed after inspection. Fogging every week in mosquito season</td>
                </tr>
                <tr>
                  <th scope="row">
                    <Link to="/short-stays.html">Airbnb or daily rental</Link>
                  </th>
                  <td>General pest control, with bed bug checks</td>
                  <td>Every month, or a yearly plan</td>
                </tr>
                <tr>
                  <th scope="row">
                    <Link to="/government.html#schools">School, college or hostel</Link>
                  </th>
                  <td>General pest control and rodents, when children are away</td>
                  <td>A yearly plan, agreed after inspection</td>
                </tr>
                <tr>
                  <th scope="row">
                    <Link to="/government.html#healthcare">Hospital or clinic</Link>
                  </th>
                  <td>General pest control and rodents, agreed with your infection control team</td>
                  <td>A yearly plan, agreed after inspection</td>
                </tr>
                <tr>
                  <th scope="row">
                    <Link to="/government.html#government">Government office</Link>
                  </th>
                  <td>General pest control, ULV fogging and rodents</td>
                  <td>A yearly plan, or as your work order says</td>
                </tr>
                <tr>
                  <th scope="row">
                    <Link to="/pest-termites.html">Building site</Link>
                  </th>
                  <td>Termite treatment before construction</td>
                  <td>In stages, as you build. No yearly plan needed</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="more">
            {"Not sure what you saw? "}
            <Link to="/book.html?pest=unsure">Tell us what you noticed</Link>.
          </p>
        </div>
      </section>
      <section className="sec" id="method">
        <div className="w">
          <h2>Spray, gel or both</h2>
          <p className="lede">
            General pest control is not one fixed treatment. The technician checks the pest, the place, and
            the people and pets who live there, then chooses.
          </p>
          <div className="biz">
            <div>
              <h3>Gel bait</h3>
              <p className="m">
                Tiny dots in cracks and hinges. It suits kitchens, and homes that want as little spray as
                possible.
              </p>
            </div>
            <div>
              <h3>Spray</h3>
              <p className="m">
                Along skirting, gaps, drains and outer edges. You stay out until the technician says you can
                go back in.
              </p>
            </div>
            <div>
              <h3>Both together</h3>
              <p className="m">
                Gel in one area and spray in another, for heavier cases. We never spray over gel.
              </p>
            </div>
          </div>
          <p className="more">
            <Link to="/blog-spray-or-gel.html">Read more about how we choose</Link>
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
