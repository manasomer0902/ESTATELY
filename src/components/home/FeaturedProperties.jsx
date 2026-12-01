
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import properties from "../../data/properties";
import PropertyCard from "../property/PropertyCard";

import "./FeaturedProperties.css";

function FeaturedProperties() {
  const featuredProperties = properties.filter(
    (property) => property.featured
  );

  return (
    <section className="featured-properties section" id="featured-properties">
      <div className="container">

        <motion.div
          className="featured-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <div className="featured-heading-content">
            <span className="featured-eyebrow">
              OUR PROPERTY COLLECTION
            </span>

            <h2>
              Exceptional Spaces.
              <span> Extraordinary Living.</span>
            </h2>

            <p>
              Explore a carefully curated collection of distinctive
              residences across Delhi NCR, selected for their
              architecture, character and lifestyle.
            </p>
          </div>

          <div className="featured-heading-side">
            <span>01 — 06</span>
            <span className="featured-heading-line" />
            <span>CURATED RESIDENCES</span>
          </div>
        </motion.div>

        <div className="featured-property-grid">
          {featuredProperties.map((property, index) => (
            <PropertyCard
              key={property.id}
              property={property}
              index={index}
            />
          ))}
        </div>

        <motion.div
          className="featured-bottom"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p>
            FIND A PLACE THAT REFLECTS YOUR WAY OF LIVING.
          </p>

          <a href="/properties" className="featured-view-all">
            <span>EXPLORE ALL PROPERTIES</span>
            <ArrowRight size={18} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}

export default FeaturedProperties;
