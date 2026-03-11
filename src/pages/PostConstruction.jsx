import heroImg from "../assets/postconstruction.webp";
import debrisImg from "../assets/postconstruction.webp";
import windowImg from "../assets/office-glass.webp";
import floorImg from "../assets/office-floor.webp";

import Footer from "../components/Footer";
import "../styles/post-construction.css";

const WHATSAPP =
  "https://wa.me/2348130046251?text=Hi Glownard, I would like to book a Post-Construction Cleaning service";

export default function PostConstruction() {
  return (
    <>
      <section className="pc-wrapper">
        {/* Hero */}
        <div className="pc-hero">
          <img
            src={heroImg}
            alt="Post construction cleaning"
            className="post-construction-img"
          />
          <div className="pc-hero-text">
            <h1>Post-Construction Cleaning</h1>
            <p>
              Turning newly built or renovated spaces into spotless, move-in
              ready environments.
            </p>
          </div>
        </div>

        {/* Intro */}
        <div className="pc-content">
          <div className="pc-intro">
            <h2>What Post-Construction Cleaning Involves</h2>
            <p>
              After construction or renovation, dust, debris, paint stains, and
              residue are everywhere. At Glownard, we specialize in deep,
              detailed cleaning that prepares your space for immediate use,
              ensuring safety, hygiene, and professional presentation.
            </p>
          </div>

          {/* Section 1 */}
          <div className="pc-section">
            <img
              src={debrisImg}
              alt="Debris removal"
              className="post-construction-img"
            />
            <div className="pc-text">
              <h3>Debris & Dust Removal</h3>
              <ul>
                <li>Removal of construction dust and particles</li>
                <li>Clearing packaging materials and waste</li>
                <li>Vacuuming and sweeping all surfaces</li>
                <li>Wiping walls, doors, and fixtures</li>
              </ul>
            </div>
          </div>

          {/* Section 2 */}
          <div className="pc-section pc-flip">
            <div className="pc-text post-construction-text">
              <h3>Windows, Glass & Surfaces</h3>
              <ul>
                <li>Cleaning windows and frames</li>
                <li>Removing paint, cement, and adhesive stains</li>
                <li>Polishing mirrors and glass doors</li>
                <li>Dust-free finishing touches</li>
              </ul>
            </div>
            <img
              src={windowImg}
              alt="Glass cleaning"
              // className="post-construction-flip-img"
            />
          </div>

          {/* Section 3 */}
          <div className="pc-section">
            <img
              src={floorImg}
              alt="Floor polishing"
              className="post-construction-img"
            />
            <div className="pc-text">
              <h3>Floors & Final Detailing</h3>
              <ul>
                <li>Scrubbing and mopping floors</li>
                <li>Polishing tiles and marble surfaces</li>
                <li>Sanitizing bathrooms and kitchens</li>
                <li>Final walkthrough detailing</li>
              </ul>
            </div>
          </div>

          {/* CTA */}
          <div className="pc-cta">
            <h2>Make Your New Space Shine ✨</h2>
            <p>
              Let Glownard handle the final touch after your construction work.
              We ensure your property is clean, safe, and ready for use.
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
