import { Link } from "react-router";

export const meta = {
  title: "Emergency numbers in Goa | BugZero",
  description:
    "Emergency numbers for Goa: 112, ambulance, fire, poisoning advice, snake rescue and hospitals in Panaji, Mapusa, Margao, Ponda and Vasco. Tap to call.",
};

export default function Emergency() {
  return (
    <>
      <div className="w dochead">
        <h1>Emergency numbers in Goa</h1>
        <p>If someone is in danger, call 112 first. Tap any number to call.</p>
      </div>
      <section className="w">
        <ul className="emt">
          <li>
            <a href="tel:112">
              <b>112</b>
              <span>All emergencies</span>
              <small>Police, fire and ambulance</small>
            </a>
          </li>
          <li>
            <a href="tel:108">
              <b>108</b>
              <span>Ambulance</span>
              <small>All over Goa</small>
            </a>
          </li>
          <li>
            <a href="tel:101">
              <b>101</b>
              <span>Fire</span>
              <small>All over Goa</small>
            </a>
          </li>
          <li>
            <a href="tel:1800116117">
              <b>1800 116 117</b>
              <span>Poisoning advice</span>
              <small>AIIMS, New Delhi. Free, 24 hours</small>
            </a>
          </li>
          <li>
            <a href="tel:1926">
              <b>1926</b>
              <span>Snakes and wild animals</span>
              <small>Forest Department, toll free</small>
            </a>
          </li>
          <li>
            <a href="tel:1912">
              <b>1912</b>
              <span>Electricity</span>
              <small>Power faults and fallen wires</small>
            </a>
          </li>
        </ul>
      </section>
      <section className="sec">
        <div className="w two2">
          <div>
            <h2>Insecticide on skin, swallowed or breathed in</h2>
            <ol className="how">
              <li>Move the person to fresh air.</li>
              <li>Take off any clothes it touched. Rinse skin or eyes with plenty of water.</li>
              <li>Do not make them vomit.</li>
              <li>
                {"For trouble breathing, fits or fainting, call "}
                <a className="tl" href="tel:112">
                  112
                </a>
              </li>
              <li>
                {"For advice, call "}
                <a className="tl" href="tel:1800116117">
                  1800 116 117
                </a>
                {" and keep the product label with you."}
              </li>
            </ol>
          </div>
          <div>
            <h2>A snake in or near the house</h2>
            <ol className="how">
              <li>Move everyone and all pets well away. Do not try to catch or kill it.</li>
              <li>
                {"Call the Forest Department on "}
                <a className="tl" href="tel:1926">
                  1926
                </a>
              </li>
              <li>
                {"If anyone is bitten, call "}
                <a className="tl" href="tel:112">
                  112
                </a>
                {" or "}
                <a className="tl" href="tel:108">
                  108
                </a>
                {" and go to a hospital at once. Do not wait for signs."}
              </li>
            </ol>
            <p>
              <Link to="/snakes.html">Keeping snakes away</Link>
            </p>
          </div>
        </div>
      </section>
      <section className="sec grey">
        <div className="w">
          <h2>Hospitals</h2>
          <p className="lede">
            In a life-threatening emergency, call 108 for an ambulance instead of ringing hospitals one by
            one.
          </p>
          <div className="tw" tabIndex="0" role="region" aria-label="Hospital phone numbers">
            <table className="rules emh">
              <thead>
                <tr>
                  <th scope="col">Hospital</th>
                  <th scope="col">Where</th>
                  <th scope="col">Phone</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">
                    Goa Medical College<small>Government</small>
                  </th>
                  <td>Bambolim</td>
                  <td>
                    <a className="tl" href="tel:08322458700">
                      0832 245 8700
                    </a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    North Goa District Hospital (Asilo)<small>Government</small>
                  </th>
                  <td>Mapusa</td>
                  <td>
                    <a className="tl" href="tel:08322253244">
                      0832 225 3244
                    </a>{" "}
                    <a className="tl" href="tel:08322262372">
                      0832 226 2372
                    </a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    South Goa District Hospital (Hospicio)<small>Government</small>
                  </th>
                  <td>Margao</td>
                  <td>
                    <a className="tl" href="tel:08322727300">
                      0832 272 7300
                    </a>{" "}
                    <a className="tl" href="tel:08322705664">
                      0832 270 5664
                    </a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    Sub-District Hospital (Cottage Hospital)<small>Government</small>
                  </th>
                  <td>Chicalim, near Vasco</td>
                  <td>
                    <a className="tl" href="tel:08322541698">
                      0832 254 1698
                    </a>{" "}
                    <a className="tl" href="tel:08322540864">
                      0832 254 0864
                    </a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    Sub-District Hospital<small>Government</small>
                  </th>
                  <td>Ponda</td>
                  <td>
                    <a className="tl" href="tel:08322312115">
                      0832 231 2115
                    </a>{" "}
                    <a className="tl" href="tel:08322312116">
                      0832 231 2116
                    </a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    Manipal Hospital<small>Private</small>
                  </th>
                  <td>Dona Paula, Panaji</td>
                  <td>
                    <a className="tl" href="tel:8888702222">
                      88887 02222
                    </a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    Healthway Hospital ambulance<small>Private</small>
                  </th>
                  <td>Panaji and Old Goa</td>
                  <td>
                    <a className="tl" href="tel:7770010333">
                      77700 10333
                    </a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    Galaxy Hospital<small>Private</small>
                  </th>
                  <td>Mapusa</td>
                  <td>
                    <a className="tl" href="tel:08322266666">
                      0832 226 6666
                    </a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    Vision Hospital<small>Private</small>
                  </th>
                  <td>Mapusa</td>
                  <td>
                    <a className="tl" href="tel:9112246688">
                      91122 46688
                    </a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    Victor Hospital<small>Private</small>
                  </th>
                  <td>Margao</td>
                  <td>
                    <a className="tl" href="tel:8888884718">
                      88888 84718
                    </a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    V. M. Salgaocar Hospital (SMRC)<small>Private</small>
                  </th>
                  <td>Chicalim, near Vasco</td>
                  <td>
                    <a className="tl" href="tel:08326691919">
                      0832 669 1919
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="w">
          <h2>Other emergency offices</h2>
          <div className="tw" tabIndex="0" role="region" aria-label="Government emergency numbers">
            <table className="rules emh">
              <tbody>
                <tr>
                  <th scope="row">Police control room, Panaji</th>
                  <td>
                    <a className="tl" href="tel:08322428400">
                      0832 242 8400
                    </a>{" "}
                    <a className="tl" href="tel:08322428967">
                      0832 242 8967
                    </a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Fire station, Panaji</th>
                  <td>
                    <a className="tl" href="tel:08322225500">
                      0832 222 5500
                    </a>{" "}
                    <a className="tl" href="tel:08322423101">
                      0832 242 3101
                    </a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Forest Department, North Goa</th>
                  <td>
                    <a className="tl" href="tel:08322228772">
                      0832 222 8772
                    </a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Forest Department, South Goa</th>
                  <td>
                    <a className="tl" href="tel:08322750246">
                      0832 275 0246
                    </a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">State disaster control room</th>
                  <td>
                    <a className="tl" href="tel:08322419550">
                      0832 241 9550
                    </a>{" "}
                    <a className="tl" href="tel:08322419446">
                      0832 241 9446
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="m" style={{ marginTop: "22px" }}>
            {
              "We matched these numbers with government and hospital sources on 24 December 2026. Numbers can change, so call 112 if one does not connect. BugZero is a pest control company, not an emergency service, and none of these offices or hospitals endorses us. Found a wrong number? "
            }
            <Link to="/contact.html#write">Tell us</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
