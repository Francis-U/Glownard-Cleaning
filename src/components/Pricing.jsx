const WHATSAPP_LINK =
  "https://wa.me/2348130046251?text=Hello,%20I%20would%20like%20to%20get%20a%20custom%20quote.";

export default function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <h2>Our Pricing</h2>
      <p className="pricing-subtitle">
        Transparent pricing for common services. Custom services are flexible.
      </p>

      <div className="pricing-grid">
        {/* Home Cleaning */}
        <div className="pricing-card">
          <h3>Home Cleaning</h3>
          <ul>
            <li>
              <span>1 Bedroom</span>
              <div>
                starts at <strong> ₦30,000</strong>
              </div>
            </li>
            <li>
              <span>2 Bedroom</span>
              <div>
                starts at <strong> ₦40,000</strong>
              </div>
            </li>
            <li>
              <span>3 Bedroom</span>
              <div>
                starts at <strong> ₦50,000</strong>
              </div>
            </li>
          </ul>
        </div>

        {/* Upholstery */}
        <div className="pricing-card">
          <h3>Upholstery Cleaning</h3>
          <p className="pricing-note">
            Pricing varies depending on the product type, material, and size.
          </p>
        </div>

        {/* Fumigation */}
        <div className="pricing-card">
          <h3>Fumigation</h3>
          <p className="pricing-note">
            Pricing is negotiable based on the size of the space and scope of
            work.
          </p>
        </div>
      </div>

      <div className="pricing-footer">
        <p>
          <strong>
            All prices are negotiable depending on the agreed terms of service.
          </strong>
        </p>

        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
        >
          Get a Custom Quote
        </a>
      </div>
    </section>
  );
}
