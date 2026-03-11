import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Services from "./components/Services";
import Footer from "./components/Footer";
import MembershipCTA from "./components/MembershipCTA";
import Pricing from "./components/Pricing";
import About from "./components/About";
// import { Route } from "react-router-dom";
// import ServicesPage from "./components/ServicesPage";
import { Routes, Route } from "react-router-dom";
import Residential from "./pages/Residential";
import Office from "./pages/Office";
import PostConstruction from "./pages/PostConstruction";
import Upholstery from "./pages/Upholstery";
import Fumigation from "./pages/Fumigation";
import Materials from "./pages/Materials";
import ScrollToHash from "./components/ScrollToHash";

export default function App() {
  return (
    <>
      <Navbar />
      <ScrollToHash />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <About />
              <Services />

              <Features />
              <Pricing />
              <MembershipCTA />

              <Footer />
            </>
          }
        />

        <Route path="/services/residential" element={<Residential />} />
        <Route path="/services/office" element={<Office />} />
        <Route
          path="/services/post-construction"
          element={<PostConstruction />}
        />
        <Route path="/services/upholstery" element={<Upholstery />} />
        <Route path="/services/fumigation" element={<Fumigation />} />
        <Route path="/services/materials" element={<Materials />} />
      </Routes>
    </>
  );
}
