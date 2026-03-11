import membershipImg from "../assets/membership.webp";

const WHATSAPP_LINK =
  "https://wa.me/2348130046251?text=Hello,%20I%20would%20like%20to%20become%20a%20Glownard%20Cleaning%20member.";

export default function MembershipCTA() {
  return (
    <section className="membership-section">
      <div className="membership-card">
        {/* Left Image */}
        <div className="membership-image">
          <img src={membershipImg} alt="Premium cleaning membership" />
        </div>

        {/* Right Content */}
        <div className="membership-content">
          <span className="membership-badge">Membership Offer</span>

          <h2>Become a Glownard Member</h2>

          <p className="membership-price">for only ₦30,000</p>

          <p className="membership-description">
            Enjoy a <strong>5% discount</strong> on all cleaning services for
            the next <strong>6 months</strong>. Ideal for homes and offices that
            want consistent, quality cleaning.
          </p>

          <ul className="membership-benefits">
            <li>✔ 5% off all services</li>
            <li>✔ Valid for 6 months</li>
            <li>✔ Priority booking</li>
            <li>✔ Homes & offices</li>
          </ul>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn membership-btn"
          >
            Become a Member
          </a>
        </div>
      </div>
    </section>
  );
}
