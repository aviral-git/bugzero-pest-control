import { useState } from "react";
import BugHunt from "../components/game/BugHunt.jsx";
import { Link } from "react-router";
import PestPicker from "../components/PestPicker.jsx";
import WhatsAppLink from "../components/WhatsAppLink.jsx";

export const meta = {
  title: "Pest control in Goa, 24/7, for home and business | BugZero",
  description:
    "24/7 pest control in Goa for homes, restaurants, hotels and Airbnb stays. Trained technicians, government-approved insecticides and a plan for your place.",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: "BugZero 24/7 Pest Control Goa",
      description:
        "24/7 pest control in Goa for homes, restaurants, hotels and Airbnb stays. Trained technicians, government-approved insecticides and a plan for your place.",
      url: "https://pestcontrolgoa.in/",
      logo: "https://pestcontrolgoa.in/icon.svg",
      slogan: "See a bug? Say BugZero.",
      email: "info@pestcontrolgoa.in",
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer service",
          email: "info@pestcontrolgoa.in",
          areaServed: "IN-GA",
        },
        {
          "@type": "ContactPoint",
          contactType: "sales",
          email: "sales@pestcontrolgoa.in",
          areaServed: "IN-GA",
        },
        {
          "@type": "ContactPoint",
          contactType: "billing support",
          email: "billing@pestcontrolgoa.in",
          areaServed: "IN-GA",
        },
      ],
      image: "https://pestcontrolgoa.in/share.png",
      areaServed: [
        { "@type": "State", name: "Goa" },
        { "@type": "City", name: "Panaji" },
        { "@type": "City", name: "Porvorim" },
        { "@type": "City", name: "Mapusa" },
        { "@type": "City", name: "Candolim" },
        { "@type": "City", name: "Calangute" },
        { "@type": "City", name: "Baga" },
        { "@type": "City", name: "Anjuna" },
        { "@type": "City", name: "Assagao" },
        { "@type": "City", name: "Siolim" },
        { "@type": "City", name: "Morjim" },
        { "@type": "City", name: "Pernem" },
        { "@type": "City", name: "Bicholim" },
        { "@type": "City", name: "Margao" },
        { "@type": "City", name: "Vasco da Gama" },
        { "@type": "City", name: "Ponda" },
        { "@type": "City", name: "Verna" },
        { "@type": "City", name: "Colva" },
        { "@type": "City", name: "Benaulim" },
        { "@type": "City", name: "Cavelossim" },
        { "@type": "City", name: "Curchorem" },
        { "@type": "City", name: "Quepem" },
        { "@type": "City", name: "Canacona" },
      ],
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
      telephone: "+91 91852 75365",
      address: {
        "@type": "PostalAddress",
        streetAddress: "No. 932, Arrarim, Salmona",
        addressLocality: "Saligao, Bardez",
        addressRegion: "Goa",
        postalCode: "403511",
        addressCountry: "IN",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Pest control services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Cockroach control in Goa: gel and spray",
              url: "https://pestcontrolgoa.in/pest-cockroaches.html",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Ant control in Goa for homes and kitchens",
              url: "https://pestcontrolgoa.in/pest-ants.html",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Termite treatment in Goa for old and new homes",
              url: "https://pestcontrolgoa.in/pest-termites.html",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Rat and rodent control in Goa",
              url: "https://pestcontrolgoa.in/pest-rats.html",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Bed bug treatment in Goa: spray, odourless or heat",
              url: "https://pestcontrolgoa.in/pest-bed-bugs.html",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Mosquito control in Goa: larvae and fogging",
              url: "https://pestcontrolgoa.in/pest-mosquitoes.html",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Fly control in Goa for kitchens and homes",
              url: "https://pestcontrolgoa.in/pest-flies.html",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Spider and lizard control in Goa",
              url: "https://pestcontrolgoa.in/pest-spiders-lizards.html",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Wood borer treatment in Goa for furniture",
              url: "https://pestcontrolgoa.in/pest-wood-borers.html",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Pest control AMC in Goa: yearly plans",
              url: "https://pestcontrolgoa.in/amc.html",
            },
          },
        ],
      },
    },
  ],
};

export default function Home() {
  // the picker lists the pests of the building shown in the game
  const [pests, setPests] = useState([]);
  return (
    <>
      <div className="w hero">
        <div className="l">
          <h1>
            See a bug?
            <br />
            Say BugZero.<span className="h1k">24/7 pest control in Goa</span>
          </h1>
          <p className="m">
            For homes, kitchens, hotels and Airbnb stays. Send a photo and we’ll tell you what it is.
          </p>
          <div className="pick">
            <h2 id="pq">What did you see?</h2>
            <PestPicker pests={pests} />
            <Link to="/book.html" className="btn">
              Get my plan
            </Link>
          </div>
        </div>
        <BugHunt onPlace={setPests} />
      </div>
      <section className="w">
        <ul className="trust">
          <li>
            <b>Government-approved insecticides</b>
            <span>Registered products, used as the label says</span>
          </li>
          <li>
            <b>Trained, experienced technicians</b>
            <span>They inspect before they treat</span>
          </li>
          <li>
            <b>Calls and visits, 24/7</b>
            <span>Including nights, for kitchens and shops</span>
          </li>
          <li>
            <b>Food and hotel expertise</b>
            <span>Written records after every visit</span>
          </li>
        </ul>
      </section>
      <section className="sec">
        <div className="w">
          <h2>Who we help</h2>
          <div className="who4 six6">
            <Link to="/services.html">
              <img src="/scene-house.svg" alt="" width="900" height="690" loading="lazy" />
              <b>Homes and apartments</b>
              <span>One room, one floor or the whole place</span>
            </Link>
            <Link to="/food-businesses.html">
              <img src="/scene-cafe.svg" alt="" width="900" height="690" loading="lazy" />
              <b>Restaurants, cafes and cloud kitchens</b>
              <span>Night visits, food safety first</span>
            </Link>
            <Link to="/short-stays.html">
              <img src="/scene-flat.svg" alt="" width="900" height="690" loading="lazy" />
              <b>Airbnb, homestays and daily rentals</b>
              <span>Visits that fit between check-out and check-in</span>
            </Link>
            <Link to="/hotels.html">
              <img src="/scene-villa.svg" alt="" width="900" height="690" loading="lazy" />
              <b>Hotels and resorts</b>
              <span>Rooms, kitchens, gardens and stores</span>
            </Link>
            <Link to="/pest-termites.html">
              <img src="/scene-site.svg" alt="" width="900" height="690" loading="lazy" />
              <b>Building sites</b>
              <span>Termite work before and after you build</span>
            </Link>
            <Link to="/government.html">
              <img src="/scene-office.svg" alt="" width="900" height="690" loading="lazy" />
              <b>Corporate, government, schools and healthcare</b>
              <span>Enterprise solutions, for one site or many</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="w">
        <div className="pband">
          <img
            src="/photo-night.webp"
            alt="BugZero technician waving from the porch of a Goan house at night"
            width="1100"
            height="1074"
            loading="lazy"
          />
          <div>
            <h2>Awake when the bugs are</h2>
            <p>
              Many pests come out after dark, so we do too. Calls and visits, 24 hours a day, 7 days a week.
            </p>
            <p className="nf">
              Between 8 pm and 8 am, a night service fee applies. We tell you the amount before you agree.
            </p>
            <div className="bt">
              <Link to="/book.html" className="btn">
                Book a visit
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="w">
        <div className="bedband">
          <div>
            <h2>Bed bugs? Deal with them this week.</h2>
            <p>
              They spread from bed to bed and home in luggage, and one bad review can hurt your bookings for
              months. We inspect, treat, and tell you if a second, paid treatment is needed for the eggs.
            </p>
            <div className="bt">
              <Link to="/book.html?pest=bedbug" className="btn">
                Book a bed bug inspection
              </Link>
              <Link to="/pest-bed-bugs.html#bedcheck" className="btn ghost">
                Check your signs
              </Link>
            </div>
          </div>
          <img
            src="/man-spray.webp"
            alt="BugZero technician with a backpack sprayer"
            width="466"
            height="1342"
            loading="lazy"
          />
        </div>
      </section>
      <section className="sec grey" id="services">
        <div className="w">
          <h2>Pests we control</h2>
          <div className="plinks">
            <Link to="/pest-cockroaches.html">
              <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                <use href="#b-cockroach" x="8" y="8" width="84" height="84" />
              </svg>
              <b>Cockroaches</b>
              <span>Kitchens, drains, behind appliances</span>
            </Link>
            <Link to="/pest-ants.html">
              <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                <use href="#b-ant" x="8" y="8" width="84" height="84" />
              </svg>
              <b>Ants</b>
              <span>Counters, sugar, garden doors</span>
            </Link>
            <Link to="/pest-termites.html">
              <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                <use href="#b-termite" x="8" y="8" width="84" height="84" />
              </svg>
              <b>Termites</b>
              <span>Door frames, roof wood, soil</span>
            </Link>
            <Link to="/pest-rats.html">
              <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                <use href="#b-rat" x="8" y="8" width="84" height="84" />
              </svg>
              <b>Rats and mice</b>
              <span>Roofs, stores, drains, bins</span>
            </Link>
            <Link to="/pest-bed-bugs.html">
              <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                <use href="#b-bedbug" x="8" y="8" width="84" height="84" />
              </svg>
              <b>Bed bugs</b>
              <span>Mattresses, bed frames, luggage</span>
            </Link>
            <Link to="/pest-mosquitoes.html">
              <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                <use href="#b-mosquito" x="8" y="8" width="84" height="84" />
              </svg>
              <b>Mosquitoes</b>
              <span>Standing water, gardens, tanks</span>
            </Link>
            <Link to="/pest-flies.html">
              <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                <use href="#b-fly" x="8" y="8" width="84" height="84" />
              </svg>
              <b>Flies</b>
              <span>Bins, drains, food counters</span>
            </Link>
            <Link to="/pest-spiders-lizards.html">
              <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                <use href="#b-spider" x="8" y="8" width="84" height="84" />
              </svg>
              <b>Spiders and lizards</b>
              <span>Corners, lights, verandas</span>
            </Link>
            <Link to="/book.html?pest=unsure" className="ask">
              <b>Not sure what it is?</b>
              <span>Tell us what you noticed. We will work it out.</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="w why">
          <div>
            <h2>Kitchens are our strong point</h2>
            <ul className="ticks">
              <li>We visit after closing, at any hour of the night.</li>
              <li>No treatment starts until food and utensils are away.</li>
              <li>You get a written record of what we found and used.</li>
            </ul>
            <div className="bt">
              <Link to="/food-businesses.html" className="btn">
                Pest control for kitchens
              </Link>
            </div>
          </div>
          <div className="panel0">
            <div className="slip" role="img" aria-label="Sample visit record for a restaurant kitchen">
              <div className="t">
                <img src="/logo.svg" alt="" />
                <span>Visit record</span>
              </div>
              <table>
                <thead>
                  <tr>
                    <th>Area</th>
                    <th>Found</th>
                    <th>What we did</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Under the sink</td>
                    <td>Cockroaches</td>
                    <td>Gel bait</td>
                  </tr>
                  <tr>
                    <td>Dry store</td>
                    <td>Droppings</td>
                    <td>2 box traps set</td>
                  </tr>
                  <tr>
                    <td>Floor drain</td>
                    <td>Small flies</td>
                    <td>Clean, then treat</td>
                  </tr>
                  <tr>
                    <td>Back door</td>
                    <td>Gap below</td>
                    <td>Fit a brush strip</td>
                  </tr>
                </tbody>
              </table>
              <p>Sample only. A real record also names the product used, the date and the technician.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec grey" id="visit">
        <div className="w">
          <h2>How it works</h2>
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
        </div>
      </section>
      <section className="sec" id="faq">
        <div className="w">
          <h2>Questions</h2>
          <div>
            <details open>
              <summary>How do I get a quote?</summary>
              <p>
                Tell us the type and size of your place, what you are seeing and your area. A photo helps.
                Every home and business is different, so we understand the problem first, then make a plan and
                a quote for you. Nothing starts until you agree.
              </p>
            </details>
            <details>
              <summary>Will all the pests be gone for good?</summary>
              <p>
                No honest company can promise that. We do pest control, not extermination. We bring down the
                pests you have and help keep them from troubling you again. New ones can still come in from
                outside.
              </p>
            </details>
            <details>
              <summary>Do you give a warranty?</summary>
              <p>
                {
                  "Not for heavy infestations, and not for commercial places or short stays, such as hotels, restaurants, cloud kitchens, Airbnb homes, homestays and daily rentals. For other homes, a warranty applies only if it is written on your quote. "
                }
                <Link to="/refunds.html#warranty">Read the warranty rules</Link>.
              </p>
            </details>
            <details>
              <summary>Can you come at night?</summary>
              <p>
                Yes. We take calls and make visits at any hour. Night visits suit kitchens and shops that
                cannot close during the day. Between 8 pm and 8 am, there is a night service fee. It is in
                your quote before you agree.
              </p>
            </details>
            <p className="more">
              <Link to="/faq.html">See all questions</Link>{" "}
              <Link to="/blog.html" style={{ marginLeft: "20px" }}>
                Read the blog
              </Link>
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
