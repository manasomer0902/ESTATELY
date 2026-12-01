import {
  getResponsiveImageUrl,
  getResponsiveImageSrcSet,
} from "../../utils/imageUtils";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import "./AboutSection.css";

function AboutSection() {
  return (
    <section className="about-section">
      <div className="container">
        <div className="about-layout">

          <motion.div
            className="about-image-wrapper"
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <div className="about-image">

              <img
                src={getResponsiveImageUrl(
                  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=90",
                  1000,
                  75
                )}
                srcSet={getResponsiveImageSrcSet(
                  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=90",
                  [400, 700, 1000, 1400],
                  75
                )}
                sizes="(max-width: 768px) 100vw, 50vw"
                alt="Elegant contemporary luxury home interior"
                loading="lazy"
                decoding="async"
              />

            </div>

            <div className="about-image-caption">
              <span>THE ART OF EXCEPTIONAL LIVING</span>
              <span>EST. 2026</span>
            </div>

            <div className="about-image-accent" />
          </motion.div>

          <motion.div
            className="about-content"
            initial={{ opacity: 0, x: 45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <span className="about-eyebrow">
              A DIFFERENT PERSPECTIVE
            </span>

            <h2>
              More Than
              <span> Just a Property.</span>
              <br />
              A Way of Life.
            </h2>

            <p className="about-description">
              At ESTATELY, we believe finding a home is about
              discovering a space that reflects who you are
              and how you want to live.
            </p>

            <p className="about-description secondary">
              From contemporary city residences to remarkable
              private estates, our curated approach brings
              together thoughtful design, distinctive spaces
              and a more considered property experience.
            </p>

            <div className="about-divider" />

            <div className="about-values">
              <div>
                <span>01</span>
                <p>Thoughtfully Curated</p>
              </div>

              <div>
                <span>02</span>
                <p>Quality Over Quantity</p>
              </div>

              <div>
                <span>03</span>
                <p>People First Approach</p>
              </div>
            </div>

            <a href="/about" className="about-link">
              <span>DISCOVER OUR STORY</span>
              <ArrowUpRight size={19} />
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default AboutSection;
