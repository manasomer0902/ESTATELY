
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import {
  getFeaturedPublishedProperties,
  subscribeToProperties,
} from "../../services/propertyService";

import PropertyCard from "../property/PropertyCard";

import "./FeaturedProperties.css";

function FeaturedProperties() {
  const [featuredProperties, setFeaturedProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadFeaturedProperties = async () => {
      try {
        const data = await getFeaturedPublishedProperties();

        if (isMounted) {
          setFeaturedProperties(data);
          setError("");
        }
      } catch (err) {
        console.error("Featured properties loading failed:", err);

        if (isMounted) {
          setError("Our featured collection is temporarily unavailable.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadFeaturedProperties();

    const unsubscribe = subscribeToProperties(() => {
      loadFeaturedProperties();
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);
  return (
    <section
      className="featured-properties section"
      id="featured-properties"
    >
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
            <span>
              {String(featuredProperties.length).padStart(2, "0")}
            </span>

            <span className="featured-heading-line" />

            <span>CURATED RESIDENCES</span>
          </div>
        </motion.div>

        {loading ? (
          <div className="featured-loading">
            <span className="featured-loading-spinner" />
            <span>EXPLORING THE COLLECTION</span>
            <p>Discovering exceptional residences...</p>
          </div>
        ) : error ? (
          <div className="featured-empty" role="alert">
            <p>{error}</p>
          </div>
        ) : featuredProperties.length > 0 ? (
          <div className="featured-property-grid">
            {featuredProperties.map((property, index) => (
              <PropertyCard
                key={property.id}
                property={property}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="featured-empty">
            <span>OUR PROPERTY COLLECTION</span>
            <h3>Exceptional residences are coming soon.</h3>
            <p>
              Our curated collection will appear here as new
              featured properties become available.
            </p>
          </div>
        )}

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
