import bannerImg from "../assets/residential-main-hero.webp";
import livingImg from "../assets/livingroom-section.webp";
import kitchenImg from "../assets/kitchen-section2.webp";
import bathImg from "../assets/bathroom-section.webp";
import bedroomImg from "../assets/bedroom-section-v2.webp";

import img1 from "../assets/img1.jpeg";
import img2 from "../assets/img2.jpeg";
import img3 from "../assets/img3.jpeg";
import img4 from "../assets/img4.jpeg";
import img5 from "../assets/img5.jpeg";
import img6 from "../assets/img6.jpeg";
import img7 from "../assets/img7.jpeg";
import img8 from "../assets/img8.jpeg";

import Footer from "../components/Footer";

const WHATSAPP =
  "https://wa.me/2348130046251?text=Hi Glownard, I would like to book a Residential Cleaning service";

export default function ResidentialCleaning() {
  return (
    <>
      <section className="res-clean-wrapper">
        {/* Top Banner */}
        <div className="res-clean-banner">
          <img src={bannerImg} alt="Residential cleaning service" />
          <div className="res-clean-banner-text">
            <h1>Residential Cleaning</h1>
            <p>Keeping your home fresh, hygienic, and truly comfortable.</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="res-clean-content">
          <div className="res-clean-intro">
            <h2>🏠 What Residential Cleaning Involves</h2>
            <p>
              Residential cleaning focuses on maintaining cleanliness, hygiene,
              and order in houses, flats, apartments, and duplexes. At Glownard,
              we take pride in transforming your living space into a spotless
              and healthy environment you can enjoy every day.
            </p>
          </div>

          {/* Living Areas */}
          <div className="res-clean-section">
            <img src={livingImg} alt="Living area cleaning" />
            <div className="res-clean-text">
              <h3>🧼 General Living Areas</h3>
              <ul>
                <li>Sweeping and mopping floors</li>
                <li>Vacuuming carpets and rugs</li>
                <li>Dusting furniture and surfaces</li>
                <li>Cleaning mirrors and glass surfaces</li>
                <li>Removing cobwebs</li>
                <li>Arranging spaces neatly</li>
              </ul>
            </div>
          </div>

          {/* Kitchen */}
          <div className="res-clean-section res-clean-flip">
            <div className="res-clean-text">
              <h3>🍽 Kitchen Cleaning</h3>
              <ul>
                <li>Cleaning countertops and cabinets (external)</li>

                <li>Washing sinks and taps</li>
                <li>Cleaning stovetops and kitchen surfaces</li>
                <li>Wiping appliances</li>
              </ul>
            </div>
            <img
              src={kitchenImg}
              alt="Kitchen cleaning"
              className="kichenImg"
            />
          </div>

          {/* Bathroom */}
          <div className="res-clean-section">
            <img src={bathImg} alt="Bathroom cleaning" />
            <div className="res-clean-text">
              <h3>🚿 Bathroom & Toilet Cleaning</h3>
              <ul>
                <li>Scrubbing and disinfecting toilets</li>
                <li>Cleaning sinks, showers, and bathtubs</li>
                <li>Removing stains, soap scum, and mildew</li>
                <li>Cleaning tiles and mirrors</li>
                <li>Floor washing and sanitizing</li>
              </ul>
            </div>
          </div>

          {/* Bedrooms */}
          <div className="res-clean-section res-clean-flip">
            <div className="res-clean-text">
              <h3>🛏 Bedrooms</h3>
              <ul>
                <li>Making beds</li>
                <li>Dusting furniture and wardrobes (external)</li>
                <li>Cleaning mirrors</li>
                <li>Sweeping and mopping floors</li>
              </ul>
            </div>
            <img src={bedroomImg} alt="Bedroom cleaning" />
          </div>

          {/* Extra Info */}
          <div className="res-clean-extra">
            {/* <h3>🚪 Doors, Windows & Fixtures</h3>
          <p>
            We clean doors, handles, light switches, and visible fixtures to
            ensure complete hygiene across your home.
          </p> */}

            <h3>🗓 Regular Cleaning</h3>
            <p>
              Weekly or bi-weekly maintenance services are available to keep
              your home consistently fresh and organized.
            </p>
          </div>

          {/* Work Gallery */}
          <div className="res-clean-gallery">
            <h2>Our Standard Cleaning Results</h2>
            <p>
              Our standard service delivers the same quality many companies call
              a deep clean. Here’s some of our work that clients love:
            </p>

            <div className="res-clean-gallery-grid">
              <img src={img1} alt="sitting room" />
              <img src={img2} alt="dinning area" />
              <img src={img3} alt="stairs area" />
              <img src={img4} alt="laundry area" />
              <img src={img5} alt="toilet" />
              <img src={img6} alt="kitchen" />

              <img src={img7} alt="wadrobe" />
              <img src={img8} alt="wadrobe" />
              {/* <img src="/assets/img8.jpg" alt="Oven cleaning" />
              <img src="/assets/img9.jpg" alt="Toilet cleaning" />
              <img src="/assets/img10.jpg" alt="Oven interior" />
              <img src="/assets/img11.jpg" alt="Bathroom sink" />
              <img src="/assets/img12.jpg" alt="Kitchen countertop" />
             */}
            </div>
          </div>

          {/* CTA */}
          <div className="res-clean-cta">
            <h2>Let Your Home Shine Again ✨</h2>
            <p>
              Book your residential cleaning today and experience the Glownard
              standard of cleanliness.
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
