import company1 from "../assets/client-1.png";
import company2 from "../assets/dreemz.png";
import company3 from "../assets/company3_sabtech.png";

import company4 from "../assets/company4_dec28.png";

import company5 from "../assets/company5_uba.png";

export default function Features() {
  return (
    <section className="features">
      <h2>Trusted By</h2>
      <p className="features-subtitle">
        We’re trusted by businesses and organizations to deliver quality
        cleaning services.
      </p>

      <div className="features-logos">
        <img src={company1} alt="Client company logo" />
        <img src={company2} alt="Client company logo" />
        <img src={company3} alt="Client company logo" />
        <img src={company4} alt="Client company logo" />
        <img src={company5} alt="Client company logo" />
      </div>
    </section>
  );
}
