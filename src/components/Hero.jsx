import { motion, AnimatePresence, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import heroHome from "../assets/hero.jpg";

import heroOffice from "../assets/office-hero-1920x1080.jpg";
import heroFumigation from "../assets/fumigation-hero-1920x1080.jpg";

const slides = [
  {
    image: heroHome,
    headline: (
      <>
        Breathe Easy In A Space That’s Fresh, <br />
        Clean And Truly Yours
      </>
    ),
  },
  {
    image: heroOffice,
    headline: (
      <>
        A Cleaner Office Means <br />
        Better Focus & Productivity
      </>
    ),
  },
  {
    image: heroFumigation,
    headline: (
      <>
        Protect Your Home From <br />
        Pests, Germs & Hidden Threats
      </>
    ),
  },
];

const slideVariants = {
  enter: { x: "100%" },
  center: { x: "0%" },
  exit: { x: "-100%" },
};

export default function Hero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [index, setIndex] = useState(0);

  // Auto slide change
  useEffect(() => {
    if (!isInView) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 7000);

    return () => clearInterval(interval);
  }, [isInView]);

  return (
    <section className="hero hero-bg" id="home" ref={ref}>
      {/* 🔁 Background slideshow */}
      {/* <AnimatePresence mode="wait">
        <motion.img
          key={slides[index].image}
          src={slides[index].image}
          className="hero-background"
          initial={{ opacity: 0.3, scale: 1.12 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.3 }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        />
      </AnimatePresence> */}
      <AnimatePresence>
        <motion.img
          key={slides[index].image}
          src={slides[index].image}
          className="hero-background"
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />
      </AnimatePresence>

      {/* Overlay */}
      <div className="hero-overlay" />

      {/* Content */}
      <div className="hero-content">
        {/* 🔁 Animated headline */}
        <AnimatePresence mode="wait">
          {/* <motion.h1
            key={index}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 1.6, ease: "easeOut" }}
          > */}
          <motion.h1
            key={index}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
          >
            {slides[index].headline}
          </motion.h1>
        </AnimatePresence>

        {/* Tags (static) */}
        <motion.div
          className="hero-tags"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isInView ? 1 : 0, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <a href="#services">Residential Cleaning</a>
          <a href="#services">Office Cleaning</a>
          <a href="#services">Post-Construction Cleaning</a>
          <a href="#services">Upholstery Cleaning</a>
          <a href="#services">Fumigation</a>
          <a href="#services">Cleaning Materials</a>
        </motion.div>

        {/* Buttons */}
        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: isInView ? 1 : 0, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <a
            href="https://wa.me/2348130046251"
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            Get a Quote
          </a>

          <a href="#services" className="btn secondary">
            Our Services
          </a>
        </motion.div>
      </div>
    </section>
  );
}
