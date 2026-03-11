// import aboutVideo from "../assets/about-video.mp4";
// // your video file

import aboutImage from "../assets/ceo.jpeg"; // optimized image

export default function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">
        {/* Left: Text + Stats */}
        <div className="about-text">
          <h2>About Glownard Cleaning Services</h2>

          <p>
            Glownard Cleaning Services is a professional cleaning company
            committed to delivering reliable, high-quality cleaning solutions
            for homes, offices, and commercial spaces.
          </p>

          <p>
            We focus on creating clean, healthy, and comfortable environments
            using trained personnel, modern equipment, and safe cleaning
            products. Whether it’s routine cleaning, post-construction cleanup,
            upholstery care, or fumigation, we approach every job with attention
            to detail and professionalism.
          </p>

          <p>
            Our goal is simple: to help our clients enjoy clean spaces without
            stress — every time.
          </p>

          {/* Stats moved under text */}
          <div className="about-stats">
            <div className="stat">
              <h3>100%</h3>
              <p>Customer Satisfaction</p>
            </div>

            <div className="stat">
              <h3>Trusted</h3>
              <p>By Homes & Businesses</p>
            </div>

            <div className="stat">
              <h3>Reliable</h3>
              <p>Professional Cleaning Team</p>
            </div>
          </div>
        </div>

        {/* Right: Video */}
        {/* <div className="about-video">
          <video
            src={aboutVideo}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            controls={false}
          />
        </div> */}

        <div className="about-image">
          <img
            src={aboutImage}
            alt="Professional cleaning service by Glownard"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
