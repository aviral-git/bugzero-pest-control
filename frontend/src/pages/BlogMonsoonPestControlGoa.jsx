import { Link } from "react-router";

export const meta = {
  title: "Monsoon pest control in Goa: a monthly guide | BugZero",
  description:
    "The rains bring termites, mosquitoes, rats and ants closer to the house. Here is what to do before, during and after them.",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "Monsoon pest control in Goa: what to do, month by month",
      description:
        "The rains bring termites, mosquitoes, rats and ants closer to the house. Here is what to do before, during and after them.",
      datePublished: "2026-12-24",
      dateModified: "2026-12-24",
      image: "https://pestcontrolgoa.in/man-torch.webp",
      author: { "@type": "Organization", name: "BugZero", url: "https://pestcontrolgoa.in/" },
      publisher: {
        "@type": "Organization",
        name: "BugZero",
        logo: { "@type": "ImageObject", url: "https://pestcontrolgoa.in/touch-icon.png" },
      },
      mainEntityOfPage: "https://pestcontrolgoa.in/blog-monsoon-pest-control-goa.html",
    },
  ],
};

export default function BlogMonsoonPestControlGoa() {
  return (
    <>
      <article className="w post">
        <p className="crumb">
          <Link to="/blog.html">Blog</Link>
          {" / Seasons"}
        </p>
        <h1>Monsoon pest control in Goa: what to do, month by month</h1>
        <p className="lede">
          The rains bring termites, mosquitoes, rats and ants closer to the house. Here is what to do before,
          during and after them.
        </p>
        <p className="bm">
          <time dateTime="2026-12-24">24 December 2026</time>
          <span>1 minute read</span>
          <span>By the BugZero team</span>
        </p>
        <span className="bp man">
          <img src="/man-torch.webp" alt="Technician inspecting with a torch" width="481" height="1314" />
        </span>
        <div className="prose">
          <section>
            <p>
              In Goa, the rain usually comes in June and stays until September. Soil gets wet, drains fill up
              and pests look for a dry place. That is often your home.
            </p>
          </section>
          <section>
            <h2>April and May: get ready</h2>
            <ul>
              <li>Clear the gutters, drains and roof valleys.</li>
              <li>Fix leaking pipes and damp walls.</li>
              <li>Move firewood, coconut shells and rubble away from the house.</li>
              <li>Put mesh on drains, vents and tank covers.</li>
              <li>
                {"Have the wood and the walls checked for "}
                <Link to="/pest-termites.html">termites</Link>.
              </li>
            </ul>
          </section>
          <section>
            <h2>June: watch the lights</h2>
            <p>
              Winged termites often fly in the evening after the first rains. If you see them indoors, or find
              dropped wings, take a photo. Do not break any mud lines before someone has seen them.
            </p>
          </section>
          <section>
            <h2>July and August: empty the water</h2>
            <ul>
              <li>
                {"Once a week, empty pots, trays, coolers, buckets and old tyres. "}
                <Link to="/pest-mosquitoes.html">Mosquitoes</Link>
                {" need only a little still water."}
              </li>
              <li>Keep tanks covered.</li>
              <li>
                {"Close the gap under outside doors. "}
                <Link to="/pest-rats.html">Rats</Link>
                {" come in when their burrows flood."}
              </li>
              <li>Dry the sink and the floor at night, because cockroaches need water.</li>
              <li>
                {"Wear shoes and use a torch outside after dark. "}
                <Link to="/snakes.html">Snakes</Link>
                {" move too."}
              </li>
            </ul>
          </section>
          <section>
            <h2>September and October: open up</h2>
            <p>
              Air the rooms that stayed shut. Look behind cupboards for damp, powder below wood and shed
              insect skins. If you rent out rooms, check the beds before the season starts.
            </p>
          </section>
          <section>
            <h2>How often should you book?</h2>
            <p>
              {"A "}
              <Link to="/amc.html">yearly plan</Link>
              {
                " has four services, one every three months, so one of them falls before the rains and one during them. Mosquitoes need more regular care while they are active."
              }
            </p>
          </section>
          <div className="bnext">
            <Link to="/book.html" className="btn">
              Book a visit
            </Link>
            <Link to="/amc.html" className="btn ghost2">
              Yearly plans (AMC)
            </Link>
          </div>
        </div>
      </article>
      <section className="sec grey">
        <div className="w">
          <h2>Read next</h2>
          <ul className="posts">
            <li>
              <Link to="/blog-bed-bug-check-before-guests.html">
                <span className="bp man">
                  <img
                    src="/man-look.webp"
                    alt="BugZero technician kneeling with a torch"
                    width="750"
                    height="1080"
                    loading="lazy"
                  />
                </span>
                <h3>A ten-minute bed bug check before your guests arrive</h3>
              </Link>
              <p>
                It is the busiest time of the year in Goa. Here is how to check a room between check-out and
                check-in, with only a torch.
              </p>
              <p className="bm">
                <time dateTime="2026-12-24">24 December 2026</time>
                <span>Bed bugs</span>
              </p>
            </li>
            <li>
              <Link to="/blog-spray-or-gel.html">
                <span className="bp man">
                  <img
                    src="/man-kneel.webp"
                    alt="Technician placing gel bait"
                    width="654"
                    height="812"
                    loading="lazy"
                  />
                </span>
                <h3>Spray, gel or both? How we choose</h3>
              </Link>
              <p>
                General pest control is not one fixed treatment. What we use depends on the pest, the place
                and the people who live there.
              </p>
              <p className="bm">
                <time dateTime="2026-12-24">24 December 2026</time>
                <span>How we work</span>
              </p>
            </li>
            <li>
              <Link to="/blog-termites-or-flying-ants.html">
                <span className="bp full">
                  <img
                    src="/scene-house.svg"
                    alt="Cutaway of a Goan house with termites in the soil"
                    width="900"
                    height="690"
                    loading="lazy"
                  />
                </span>
                <h3>Flying ants or termites? Look at the wings</h3>
              </Link>
              <p>
                Winged insects round the light, and wings on the window sill. One of these is a nuisance. The
                other eats your door frames.
              </p>
              <p className="bm">
                <time dateTime="2026-12-24">24 December 2026</time>
                <span>Termites</span>
              </p>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
