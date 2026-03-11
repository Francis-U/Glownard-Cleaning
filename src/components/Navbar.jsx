import { useEffect, useState } from "react";
import Glogo from "../assets/Glownward-logo2.png";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === "/";

  useEffect(() => {
    if (!isHome) return;
    // const heroHeight = document.querySelector(".hero")?.offsetHeight || 0;

    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.08);
      // console.log(window.scrollY, window.innerHeight * 0.8);
    };

    // const handleScroll = () => {
    //   setScrolled(window.scrollY > heroHeight * 100);
    // };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`nav ${isHome ? (scrolled ? "nav-solid" : "nav-transparent") : "nav-solid"}
      ${isHome ? "nav-floating" : "nav-static"}
      `}
    >
      {/* <a className="logo" href="">  </a> */}

      <Link to="/" className="logo">
        <img src={Glogo} alt="logo" />{" "}
      </Link>

      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
          {/* <a href="#home"></a> */}
        </li>
        <li>
          <Link to="/#about">About Us</Link>
        </li>
        {/* <li>
          <a href="#about">Our Jobs</a>
        </li> */}
        <li className="nav-dropdown">
          <span className="nav-link">Services ▾</span>

          <ul className="dropdown-menu">
            <li>
              <Link to="/services/residential">Residential Cleaning</Link>
            </li>
            <li>
              <Link to="/services/office">Office Cleaning</Link>
            </li>
            <li>
              <Link to="/services/post-construction">Post-Construction</Link>
            </li>
            <li>
              <Link to="/services/upholstery">Upholstery Cleaning</Link>
            </li>
            <li>
              <Link to="/services/fumigation">Fumigation</Link>
            </li>
            <li>
              <Link to="/services/materials">Cleaning Materials</Link>
            </li>
          </ul>
        </li>

        <li>
          <a href="#contact" className="btn nav-btn">
            Contact Us
          </a>
        </li>
      </ul>
    </nav>
  );
}
