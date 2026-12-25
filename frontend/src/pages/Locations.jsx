import { Link } from "react-router";
import SiteField from "../components/SiteField.jsx";

export const meta = {
  title: "Pest control near you in North and South Goa | BugZero",
  description:
    "Pest control in Panaji, Porvorim, Mapusa, Calangute, Candolim, Margao, Vasco, Ponda and more. See what we check in your part of Goa and book a visit.",
};

export default function Locations() {
  return (
    <>
      <div className="w">
        <section className="ph">
          <div className="pt">
            <h1>Pest control across Goa</h1>
            <p>North or South, home or business. Pick your area to see what we check there.</p>
            <div className="bt">
              <Link to="/book.html" className="btn">
                Book now
              </Link>
            </div>
          </div>
          <div className="pimg">
            <img src="/scene-house.svg" alt="A Goan house beside a palm tree" width="900" height="690" />
          </div>
        </section>
      </div>
      <section className="sec">
        <div className="w">
          <h2>Choose your area</h2>
          <div className="areas">
            <div>
              <h3>North Goa</h3>
              <div className="towns">
                <Link to="/pest-control-panaji.html">Panaji</Link>
                <Link to="/pest-control-panaji.html">Porvorim</Link>
                <Link to="/pest-control-mapusa.html">Mapusa</Link>
                <Link to="/pest-control-calangute-candolim.html">Candolim</Link>
                <Link to="/pest-control-calangute-candolim.html">Calangute</Link>
                <Link to="/pest-control-calangute-candolim.html">Baga</Link>
                <Link to="/pest-control-calangute-candolim.html">Anjuna</Link>
                <Link to="/pest-control-mapusa.html">Assagao</Link>
                <Link to="/pest-control-mapusa.html">Siolim</Link>
                <Link to="/book.html?area=Morjim">Morjim</Link>
                <Link to="/book.html?area=Pernem">Pernem</Link>
                <Link to="/pest-control-mapusa.html">Bicholim</Link>
              </div>
            </div>
            <div>
              <h3>South Goa</h3>
              <div className="towns">
                <Link to="/pest-control-margao.html">Margao</Link>
                <Link to="/pest-control-vasco.html">Vasco da Gama</Link>
                <Link to="/pest-control-ponda.html">Ponda</Link>
                <Link to="/pest-control-vasco.html">Verna</Link>
                <Link to="/pest-control-margao.html">Colva</Link>
                <Link to="/pest-control-margao.html">Benaulim</Link>
                <Link to="/pest-control-margao.html">Cavelossim</Link>
                <Link to="/pest-control-margao.html">Curchorem</Link>
                <Link to="/pest-control-margao.html">Quepem</Link>
                <Link to="/pest-control-margao.html">Canacona</Link>
              </div>
            </div>
          </div>
          <p className="lede">
            {"Not on the list? "}
            <Link to="/book.html">Tell us where you are</Link>
            {" and we will confirm if we can come, and when."}
          </p>
        </div>
      </section>
      <section className="sec grey">
        <div className="w">
          <h2>What we check in your part of Goa</h2>
          <div className="biz">
            <div>
              <h3>Beach belt</h3>
              <p className="m">
                {"Candolim, Calangute, Baga, Anjuna, Morjim, Colva and Cavelossim. Guests bring luggage, so "}
                <Link to="/pest-bed-bugs.html">bed bugs</Link>
                {" matter here. We also check kitchens, bins and garden drains. See "}
                <Link to="/short-stays.html">Airbnb homes</Link>
                {" and "}
                <Link to="/hotels.html">hotels</Link>.
              </p>
            </div>
            <div>
              <h3>Towns</h3>
              <p className="m">
                {
                  "Panaji, Porvorim, Mapusa, Margao, Vasco da Gama and Ponda. In flats and offices we look at shared drains, ducts and stores for "
                }
                <Link to="/pest-cockroaches.html">cockroaches</Link>
                {" and "}
                <Link to="/pest-rats.html">rats</Link>
                {". See "}
                <Link to="/food-businesses.html">restaurants</Link>
                {" and "}
                <Link to="/government.html">offices</Link>.
              </p>
            </div>
            <div>
              <h3>Villages and villas</h3>
              <p className="m">
                {
                  "Assagao, Siolim, Pernem, Bicholim, Quepem and Canacona. Older homes have wooden roofs and gardens, so we look for "
                }
                <Link to="/pest-termites.html">termites</Link>
                {", "}
                <Link to="/pest-wood-borers.html">wood borers</Link>
                {", still water and "}
                <Link to="/snakes.html">places where snakes hide</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="w two2">
          <div>
            <h2>Our office</h2>
            <p>
              <SiteField name="address" fallback="Our office address will be announced soon." />
            </p>
          </div>
          <div>
            <h2>Visiting us</h2>
            <p>Most people never need to. Send a photo and we come to you, day or night.</p>
            <p>
              <Link to="/contact.html" className="btn">
                Contact us
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
