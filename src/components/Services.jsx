import homeCleaning from "../assets/homecleaning2.jpg";
import officeCleaning from "../assets/officecleaning.webp";
import postConstruction from "../assets/postconstruction.webp";
import upholstery from "../assets/upholstery.webp";
import fumigation from "../assets/fumigation.webp";
import supplies from "../assets/cleaning-materials.webp";
import { Link } from "react-router-dom";

// const WHATSAPP_LINK = "https://wa.me/2348130046251";

const getLink = (service) => `https://wa.me/2348130046251?text=${service}`;

export default function Services() {
  return (
    <section className="services" id="services">
      <h2>Our Services</h2>

      <div className="service-grid">
        <div className="service-card">
          <img src={homeCleaning} alt="Home cleaning service" />
          <div className="service-body">
            <h3>Residential Cleaning</h3>
            <p>Professional cleaning to keep your home fresh and spotless.</p>
            <div className="service-actions">
              <a
                href={getLink(
                  "Hi Glownard, I need a Residential Cleaning service",
                )}
                className="btn service-btn"
                target="_blank"
              >
                Book a Service
              </a>
              <Link to="/services/residential" className="service-read-more">
                Read more →
              </Link>
            </div>
          </div>
        </div>

        <div className="service-card">
          <img src={officeCleaning} alt="Office cleaning service" />
          <div className="service-body">
            <h3>Office Cleaning</h3>
            <p>Reliable office cleaning for a clean, productive workspace.</p>
            <div className="service-actions">
              <a
                href={getLink("Hi Glownard, I need an Office Cleaning service")}
                className="btn service-btn"
                target="_blank"
              >
                Book a Service
              </a>
              <Link to="/services/office" className="service-read-more">
                Read more →
              </Link>
            </div>
          </div>
        </div>

        <div className="service-card">
          <img src={postConstruction} alt="Post construction cleaning" />
          <div className="service-body">
            <h3>Post-Construction Cleaning</h3>
            <p>Thorough cleanup after construction or renovation projects.</p>
            <div className="service-actions">
              <a
                href={getLink(
                  "Hi Glownard, I need a Post construction Cleaning service",
                )}
                className="btn service-btn"
                target="_blank"
              >
                Book a Service
              </a>
              <Link
                to="/services/post-construction"
                className="service-read-more"
              >
                Read more →
              </Link>
            </div>
          </div>
        </div>

        <div className="service-card">
          <img src={upholstery} alt="Upholstery cleaning service" />
          <div className="service-body">
            <h3>Upholstery Cleaning</h3>
            <p>Deep cleaning for sofas, chairs, and fabrics.</p>
            <div className="service-actions">
              <a
                href={getLink(
                  "Hi Glownard, I need an Upholstery Cleaning service",
                )}
                className="btn service-btn"
                target="_blank"
              >
                Book a Service
              </a>
              <Link to="/services/upholstery" className="service-read-more">
                Read more →
              </Link>
            </div>
          </div>
        </div>

        <div className="service-card">
          <img src={fumigation} alt="Fumigation service" />
          <div className="service-body">
            <h3>Fumigation</h3>
            <p>Effective pest control for homes and offices.</p>
            <div className="service-actions">
              <a
                href={getLink("Hi Glownard, I need a fumigation service")}
                className="btn service-btn"
                target="_blank"
              >
                Book a Service
              </a>
              <Link to="/services/fumigation" className="service-read-more">
                Read more →
              </Link>
            </div>
          </div>
        </div>

        <div className="service-card">
          <img src={supplies} alt="Cleaning materials and chemicals" />
          <div className="service-body">
            <h3>Cleaning Materials & Chemicals</h3>
            <p>Quality cleaning supplies available for purchase.</p>
            <div className="service-actions">
              <a
                href={getLink("Hi Glownard, I some supplies")}
                className="btn service-btn"
                target="_blank"
              >
                Book a Service
              </a>
              <Link to="/services/materials" className="service-read-more">
                Read more →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
