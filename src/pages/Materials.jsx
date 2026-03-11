import Footer from "../components/Footer";

import heroImg from "../assets/cleaning-materials.webp";
import chemicalsImg from "../assets/cleaning-materials.webp";
import kitsImg from "../assets/cleaning-materials.webp";
import liquidsImg from "../assets/cleaning-materials.webp";

import "../styles/materials.css";

const WHATSAPP =
  "https://wa.me/2348130046251?text=Hi Glownard, I would like to purchase cleaning materials";

export default function Material() {
  return (
    <>
      <section className="materials-wrapper">
        {/* HERO */}
        <div className="materials-hero">
          <img src={heroImg} alt="Cleaning materials" />
          <div className="materials-hero-text">
            <h1>Cleaning Materials & Supplies</h1>
            <p>
              Professional-grade cleaning materials for homes, offices, and
              post-construction projects.
            </p>
          </div>
        </div>

        {/* CONTENT */}
        <div className="materials-content">
          {/* INTRO */}
          <div className="materials-intro">
            <h2>🧴 Quality Cleaning Products You Can Trust</h2>
            <p>
              Glownard supplies reliable cleaning materials used by
              professionals. Our products are safe, effective, and suitable for
              residential, commercial, and industrial cleaning.
            </p>
          </div>

          {/* CHEMICALS */}
          <div className="materials-section">
            <img src={chemicalsImg} alt="Cleaning chemicals" />
            <div className="materials-text">
              <h3>🧪 Cleaning Chemicals & Equipment</h3>
              <ul>
                <li>Concentrated disinfectants</li>
                <li>Industrial cleaning chemicals</li>
                <li>Spray bottles</li>
                <li>Hand pump sprayers</li>
                <li>Fogging chemicals (approved types only)</li>
              </ul>
            </div>
          </div>

          {/* KITS */}
          <div className="materials-section materials-flip">
            <div className="materials-text">
              <h3>🧺 Ready-Made Cleaning Kits</h3>
              <p>Available kits:</p>
              <ul>
                <li>Home Cleaning Pack</li>
                <li>Office Cleaning Pack</li>
                <li>Post-Construction Cleaning Pack</li>
              </ul>

              <div className="materials-kit">
                <h4>Kit contents may include:</h4>
                <ul>
                  <li>✔ Liquid soap</li>
                  <li>✔ Bleach</li>
                  <li>✔ Multipurpose cleaner</li>
                  <li>✔ Mop & bucket</li>
                  <li>✔ Broom & dustpan</li>
                  <li>✔ Gloves & sponges</li>
                </ul>
              </div>
            </div>

            <img src={kitsImg} alt="Cleaning kits" />
          </div>

          {/* LIQUID PRODUCTS */}
          <div className="materials-section">
            <img src={liquidsImg} alt="Liquid cleaning products" />
            <div className="materials-text">
              <h3>🧼 Liquid Cleaning Products</h3>
              <ul>
                <li>Liquid soap (dishwashing)</li>
                <li>Multipurpose cleaner</li>
                <li>Toilet cleaner</li>
                <li>Floor cleaner</li>
                <li>Bleach</li>
                <li>Disinfectant (Dettol-type)</li>
                <li>Glass cleaner</li>
                <li>Hand wash</li>
                <li>Hand sanitizer</li>
              </ul>
            </div>
          </div>

          {/* CTA */}
          <div className="materials-cta">
            <h2>Order Cleaning Materials Today</h2>
            <p>
              Contact Glownard to place an order or get guidance on the right
              materials for your needs.
            </p>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              Order on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
