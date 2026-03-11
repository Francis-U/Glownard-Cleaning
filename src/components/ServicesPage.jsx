import home from "../assets/homecleaning.jpg";
import office from "../assets/officecleaning.webp";
import post from "../assets/postconstruction.webp";
import upholstery from "../assets/upholstery.webp";
import fumigation from "../assets/fumigation.webp";
import materials from "../assets/cleaning-materials.webp";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ServicesPage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const element = document.getElementById(id);

      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);

  return (
    <section className="services-page" id="services">
      <h2>Our Cleaning Services</h2>

      <div className="service-detail" id="residential">
        <img src={home} alt="Home cleaning service" />
        <div>
          <h3>Residential Cleaning</h3>
          <p>
            Our residential cleaning service ensures your living space stays
            fresh, healthy, and welcoming. We handle bedrooms, kitchens,
            bathrooms, floors, and all common areas with professional care.
          </p>
        </div>
      </div>

      <div className="service-detail" id="office-cleaning">
        <img src={office} alt="Office cleaning service" />
        <div>
          <h3>Office Cleaning</h3>
          <p>
            We keep offices clean, organized, and hygienic, improving
            productivity and creating a professional environment for staff and
            clients.
          </p>
        </div>
      </div>

      <div className="service-detail" id="post-construction">
        <img src={post} alt="Post construction cleaning" />
        <div>
          <h3>Post Construction Cleaning</h3>
          <p>
            After construction or renovation, we remove dust, debris, paint
            stains, and make your property ready for use.
          </p>
        </div>
      </div>

      <div className="service-detail" id="upholstery">
        <img src={upholstery} alt="Upholstery cleaning" />
        <div>
          <h3>Upholstery Cleaning</h3>
          <p>
            Deep cleaning of sofas, chairs, carpets, and mattresses to remove
            dirt, stains, and odors.
          </p>
        </div>
      </div>

      <div className="service-detail" id="fumigation">
        <img src={fumigation} alt="Fumigation service" />
        <div>
          <h3>Fumigation</h3>
          <p>
            Safe and effective pest control to protect your home or business
            from insects and rodents.
          </p>
        </div>
      </div>

      <div className="service-detail" id="materials">
        <img src={materials} alt="Cleaning materials and chemicals" />
        <div>
          <h3>Cleaning Materials & Chemicals</h3>
          <p>
            We sell quality cleaning products and chemicals for homes, offices,
            and professional cleaners.
          </p>
        </div>
      </div>
    </section>
  );
}
