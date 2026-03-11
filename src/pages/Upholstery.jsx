import heroImg from "../assets/upholstery.webp";
import chairImg from "../assets/chair-upholstery.webp";
import sofaImg from "../assets/sofa-upholstery.webp";

import before1 from "../assets/upholstery-before-1.jpeg";
import after1 from "../assets/upholstery-after-1.jpeg";
import before2 from "../assets/upholstery-before-2.jpeg";
import after2 from "../assets/upholstery-after-2.jpeg";

import Footer from "../components/Footer";
import "../styles/upholstery-cleaning.css";
import { useEffect, useState } from "react";

const WHATSAPP =
  "https://wa.me/2348130046251?text=Hi Glownard, I would like to book an Upholstery Cleaning service";

export default function UpholsteryCleaning() {
  const slides = [before1, after1, before2, after2];
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 2500); // change speed here

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section className="upholstery-wrapper">
        {/* Hero */}
        <div className="upholstery-hero">
          <img src={heroImg} alt="Upholstery cleaning service" />
          <div className="upholstery-hero-text">
            <h1>Upholstery Cleaning</h1>
            <p>Reviving your furniture, restoring comfort and freshness.</p>
          </div>
        </div>

        {/* Content */}
        <div className="upholstery-content">
          {/* Intro */}
          <div className="upholstery-intro">
            <h2>What Upholstery Cleaning Covers</h2>
            <p>
              Upholstery cleaning focuses on deep-cleaning fabric and leather
              furniture to remove dirt, stains, odors, and allergens. At
              Glownard, we use safe, effective methods that protect your
              furniture while restoring its original look and feel.
            </p>
          </div>

          {/* Sofas */}
          <div className="upholstery-section">
            <img
              src={sofaImg}
              alt="Sofa cleaning"
              className="flex-end-components"
            />
            <div className="upholstery-text">
              <h3>Sofas & Couches</h3>
              <ul>
                <li>Deep fabric cleaning</li>
                <li>Stain and spill treatment</li>
                <li>Odor removal</li>
                <li>Fabric-safe sanitizing</li>
              </ul>
            </div>
          </div>

          {/* Chairs */}
          <div className="upholstery-section upholstery-flip">
            <div className="upholstery-text flex-end-components">
              <h3>Chairs & Office Furniture</h3>
              <ul>
                <li>Office chairs & waiting room seats</li>
                <li>Dining chairs</li>
                <li>Fabric and leather care</li>
                <li>Quick-dry cleaning process</li>
              </ul>
            </div>
            <img src={chairImg} alt="Chair cleaning" />
          </div>

          {/* CLEANING PROCESS */}

          <div className="upholstery-process">
            <h2>Our Upholstery Cleaning Process</h2>

            <ul className="process-checklist">
              <li>
                <span className="checkmark">✓</span>
                <div>
                  <strong>Deep Vacuuming</strong>
                  <p>
                    Removing dust, crumbs, pet hair, and debris while cleaning
                    crevices and hidden areas.
                  </p>
                </div>
              </li>

              <li>
                <span className="checkmark">✓</span>
                <div>
                  <strong>Stain Treatment</strong>
                  <p>
                    Pre-treating tough stains such as food, drinks, grease, and
                    ink using fabric-safe stain removers.
                  </p>
                </div>
              </li>

              <li>
                <span className="checkmark">✓</span>
                <div>
                  <strong>Deep Cleaning Method</strong>
                  <p>
                    Steam cleaning / hot water extraction, dry foam or
                    low-moisture cleaning, or hand cleaning for delicate fabrics
                    depending on material.
                  </p>
                </div>
              </li>

              <li>
                <span className="checkmark">✓</span>
                <div>
                  <strong>Deodorizing & Sanitizing</strong>
                  <p>
                    Eliminating odors, killing bacteria and allergens, and
                    leaving furniture fresh and hygienic.
                  </p>
                </div>
              </li>

              <li>
                <span className="checkmark">✓</span>
                <div>
                  <strong>Drying & Final Inspection</strong>
                  <p>
                    Proper drying to prevent mold, followed by final quality
                    checks to ensure excellent results.
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* BEFORE / AFTER */}
          {/* BEFORE / AFTER */}
          <div className="upholstery-before-after">
            <h2>Before & After ✨</h2>

            <div className="fade-slider">
              <img
                src={slides[currentSlide]}
                alt="Upholstery cleaning result"
                key={currentSlide}
                className="fade-slide"
              />
            </div>

            <p>
              Real results from our professional upholstery cleaning process —
              stains lifted, colors refreshed, and comfort restored.
            </p>
          </div>

          {/* CTA */}
          <div className="upholstery-cta">
            <h2>Bring Your Furniture Back to Life ✨</h2>
            <p>
              Book your upholstery cleaning today and enjoy cleaner, fresher,
              healthier furniture.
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
