import Footer from "../components/Footer";

import heroImg from "../assets/fumigation.webp";
import homeImg from "../assets/fumigation.webp";
import officeImg from "../assets/fumigation.webp";
import pestImg from "../assets/fumigation.webp";

import "../styles/fumigation.css";

const WHATSAPP =
  "https://wa.me/2348130046251?text=Hi Glownard, I would like to book a Fumigation service";

export default function Fumigation() {
  return (
    <>
      <section className="fumigation-wrapper">
        {/* HERO */}
        <div className="fumigation-hero">
          <img src={heroImg} alt="Professional fumigation service" />
          <div className="fumigation-hero-text">
            <h1>Fumigation & Pest Control</h1>
            <p>
              Safe, effective pest control solutions for homes, offices, and
              commercial spaces.
            </p>
          </div>
        </div>

        {/* CONTENT */}
        <div className="fumigation-content">
          {/* INTRO */}
          <div className="fumigation-intro">
            <h2>🐜 Professional Fumigation Services</h2>
            <p>
              Glownard provides reliable fumigation and pest control services
              designed to eliminate insects, rodents, and harmful pests while
              keeping your environment safe and healthy.
            </p>
          </div>

          {/* SECTION 1 */}
          <div className="fumigation-section">
            <img src={homeImg} alt="Home fumigation service" />
            <div className="fumigation-text">
              <h3>🏠 Residential Fumigation</h3>
              <ul>
                <li>Elimination of cockroaches, ants, mosquitoes & bedbugs</li>
                <li>Safe fumigation for kitchens, bedrooms & living areas</li>
                <li>Odor-controlled and family-safe chemicals</li>
                <li>Long-lasting pest prevention</li>
              </ul>
            </div>
          </div>

          {/* SECTION 2 */}
          <div className="fumigation-section fumigation-flip">
            <div className="fumigation-text">
              <h3>🏢 Office & Commercial Fumigation</h3>
              <ul>
                <li>Offices, shops, schools & warehouses</li>
                <li>Minimal disruption to business operations</li>
                <li>Scheduled and emergency fumigation services</li>
                <li>Compliance with safety standards</li>
              </ul>
            </div>
            <img src={officeImg} alt="Office fumigation service" />
          </div>

          {/* SECTION 3 */}
          <div className="fumigation-section">
            <img src={pestImg} alt="Common household pests" />
            <div className="fumigation-text">
              <h3>🦟 Pests We Handle</h3>
              <ul>
                <li>Cockroaches</li>
                <li>Mosquitoes</li>
                <li>Ants & termites</li>
                <li>Rodents</li>
                <li>Flies & crawling insects</li>
              </ul>
            </div>
          </div>

          {/* EXTRA INFO */}
          <div className="fumigation-extra">
            <h3>🛡 Safety First</h3>
            <p>
              We use approved fumigation chemicals and follow strict safety
              procedures to protect occupants, pets, and property.
            </p>

            <h3>🗓 Flexible Scheduling</h3>
            <p>
              One-time treatments or routine fumigation plans are available
              depending on your needs.
            </p>
          </div>

          {/* CTA */}
          <div className="fumigation-cta">
            <h2>Protect Your Space Today</h2>
            <p>
              Book a fumigation service with Glownard and enjoy a pest-free,
              healthier environment.
            </p>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              Book on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
