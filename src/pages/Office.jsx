import bannerImg from "../assets/office-main-hero.webp";
import workspaceImg from "../assets/office-workspace.webp";
import restroomImg from "../assets/office-restroom.webp";
import floorImg from "../assets/office-floor.webp";
import glassImg from "../assets/office-glass.webp";
import Footer from "../components/Footer";
import "../styles/office-cleaning.css";

const WHATSAPP =
  "https://wa.me/2348130046251?text=Hi Glownard, I would like to book an Office Cleaning service";

export default function OfficeCleaning() {
  return (
    <>
      <section className="office-wrapper">
        {/* Banner */}
        <div className="office-banner">
          <img
            src={bannerImg}
            alt="Office cleaning services"
            className="office-section-img"
          />
          <div className="office-banner-text">
            <h1>Office Cleaning Services</h1>
            <p>
              Creating a clean, professional, and productive working
              environment.
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="office-content">
          <div className="office-intro">
            <h2>Professional Office Cleaning</h2>
            <p>
              A clean office boosts productivity, improves employee health, and
              leaves a strong impression on clients. At Glownard, we provide
              thorough office cleaning services designed to maintain hygiene,
              comfort, and professionalism in your workplace.
            </p>
          </div>

          {/* Workspaces */}
          <div className="office-section">
            <img
              src={workspaceImg}
              alt="Office workspace cleaning"
              className="office-section-img"
            />
            <div className="office-text">
              <h3>🪑 Workstations & Offices</h3>
              <ul>
                <li>Dusting desks, shelves, and furniture</li>
                <li>Cleaning computer surfaces and phones</li>
                <li>Sweeping and mopping floors</li>
                <li>Vacuuming carpets and rugs</li>
                <li>Waste bin emptying</li>
              </ul>
            </div>
          </div>

          {/* Floors */}
          <div className="office-section office-flip">
            <div className="office-text">
              <h3>🧹 Floors & Carpets</h3>
              <ul>
                <li>Daily sweeping and mopping</li>
                <li>Deep carpet vacuuming</li>
                <li>Stain treatment</li>
                <li>Polishing and floor care</li>
              </ul>
            </div>
            <img src={floorImg} alt="Office floor cleaning" />
          </div>

          {/* Restrooms */}
          <div className="office-section">
            <img
              src={restroomImg}
              alt="Office restroom cleaning"
              className="office-section-img"
            />
            <div className="office-text">
              <h3>🚻 Restrooms & Washrooms</h3>
              <ul>
                <li>Disinfecting toilets and urinals</li>
                <li>Cleaning sinks and mirrors</li>
                <li>Refilling soap and tissue (if provided)</li>
                <li>Floor washing and odor control</li>
              </ul>
            </div>
          </div>

          {/* Glass */}
          <div className="office-section office-flip">
            <div className="office-text">
              <h3>🪟 Glass, Doors & Common Areas</h3>
              <ul>
                <li>Cleaning glass partitions and windows</li>
                <li>Wiping doors and handles</li>
                <li>Lobby and reception area cleaning</li>
                <li>Meeting rooms arrangement</li>
              </ul>
            </div>
            <img src={glassImg} alt="Glass and window cleaning" />
          </div>

          {/* Schedule */}
          <div className="office-extra">
            <h3>🗓 Flexible Cleaning Schedules</h3>
            <p>
              We offer daily, weekly, and customized cleaning schedules to fit
              your business operations without disruption.
            </p>
          </div>

          {/* CTA */}
          <div className="office-cta">
            <h2>Give Your Office a Professional Touch ✨</h2>
            <p>
              Book our office cleaning service today and let Glownard maintain a
              spotless workspace for you.
            </p>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="office-btn btn"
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
