
import { motion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import "./Hero.css";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function Hero() {
  return (
    <section className="hero" id="top">


      {/* Background Image */}
      <div className="hero-background">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1280&q=75"
          srcSet="
            https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=640&q=75 640w,
            https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=960&q=75 960w,
            https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1280&q=75 1280w,
            https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=75 1600w
          "
          sizes="100vw"
          alt="Luxury contemporary architectural residence"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      </div>


      {/* Dark Overlay */}
      <div className="hero-overlay" />

      {/* Hero Content */}
      <div className="container hero-container">

        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            className="hero-eyebrow"
            variants={itemVariants}
          >
            <span className="hero-eyebrow-line" />
            <span>EXCEPTIONAL PROPERTIES · EXTRAORDINARY LIVING</span>
          </motion.div>

          <motion.h1 variants={itemVariants}>
            Discover a Life
            <br />
            <span>Beyond Ordinary.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            variants={itemVariants}
          >
            Explore exceptional residences and discover a
            new perspective on luxury living across Delhi NCR.
          </motion.p>

          <motion.div
            className="hero-actions"
            variants={itemVariants}
          >
            <a href="/properties" className="hero-primary-btn">
              Explore Properties
              <ArrowRight size={18} />
            </a>

            <a href="/about" className="hero-secondary-btn">
              Discover ESTATELY
            </a>
          </motion.div>

          <motion.div
            className="hero-location"
            variants={itemVariants}
          >
            <span className="hero-location-dot" />
            <span>CURATED LIVING · DELHI NCR, INDIA</span>
          </motion.div>
        </motion.div>

      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#property-search"
        className="hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
      >
        <span>SCROLL TO EXPLORE</span>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ArrowDown size={17} />
        </motion.div>
      </motion.a>

      <div className="hero-bottom-line" />

    </section>
  );
}

export default Hero;
