import twitterIcon from "../assets/x.svg";
import facebookIcon from "../assets/facebook.svg";
import instagramIcon from "../assets/instagram.svg";

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-content">
        {/* Company Info */}
        <div className="footer-section">
          <h3>Glownard Cleaning Services</h3>
          <p>
            Royal pine estate by Orchid road, Lekki
            <br />
            Lagos, Nigeria
          </p>
          <p>
            Phone: <a href="tel:+2348130046251">+2348130046251</a>
          </p>
          <p>
            Email:{" "}
            <a href="mailto:glownardcleaning@gmail.com">
              glownardservicesltd@gmail.com
            </a>
          </p>
        </div>

        {/* Social Media */}
        <div className="footer-section">
          <h4>Connect With Us</h4>
          <div className="social-links">
            <a
              href="https://twitter.com/glownardcleaningservices"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={twitterIcon} alt="Twitter" className="twitter" />
            </a>

            <a
              href="https://facebook.com/Glownard services ltd"
              target="_blank"
              rel="noopener noreferrer"
              className="Facebook"
            >
              <img src={facebookIcon} alt="Facebook" />
            </a>

            <a
              href="https://instagram.com/GlownardCleaningServices"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={instagramIcon} alt="Instagram" />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Glownard Cleaning Services. All rights
          reserved.
        </p>
        <small>
          Powered by
          <a
            href="https://wa.me/2348164220202"
            target="_blank"
            rel="noopener noreferrer"
          >
            Devcrow Technologies
          </a>
        </small>
      </div>
    </footer>
  );
}
