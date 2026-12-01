import {
  getResponsiveImageUrl,
  getResponsiveImageSrcSet,
} from "../../utils/imageUtils";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import "./PropertyCategories.css";

const categories = [
  {
    id: 1,
    title: "Luxury Apartments",
    subtitle: "ELEVATED CITY LIVING",
    type: "Apartment",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    number: "01",
  },
  {
    id: 2,
    title: "Private Villas",
    subtitle: "SPACE TO LIVE DIFFERENTLY",
    type: "Villa",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85",
    number: "02",
  },
  {
    id: 3,
    title: "Independent Homes",
    subtitle: "YOUR OWN WAY OF LIVING",
    type: "Independent House",
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85",
    number: "03",
  },
  {
    id: 4,
    title: "Premium Penthouses",
    subtitle: "LIVING ABOVE EXPECTATIONS",
    type: "Penthouse",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
    number: "04",
  },
];

function PropertyCategories() {
  return (
    <section className="property-categories section">
      <div className="container">

        <motion.div
          className="categories-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <span className="categories-eyebrow">
              DISCOVER YOUR STYLE
            </span>

            <h2>
              Find Your Kind of
              <span> Extraordinary.</span>
            </h2>
          </div>

          <p>
            Every lifestyle deserves a space of its own.
            Discover residences that match the way you
            want to live.
          </p>
        </motion.div>

        <div className="categories-grid">
          {categories.map((category, index) => (
            <motion.a
              key={category.id}
              href={`/properties?type=${encodeURIComponent(category.type)}`}
              className="category-card"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="category-image">

                <img
                  src={getResponsiveImageUrl(category.image, 900, 75)}
                  srcSet={getResponsiveImageSrcSet(
                    category.image,
                    [400, 650, 900, 1200],
                    75
                  )}
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 25vw"
                  alt={category.title}
                  loading="lazy"
                  decoding="async"
                />

                <div className="category-overlay" />
              </div>

              <div className="category-number">
                {category.number}
              </div>

              <div className="category-content">
                <span>{category.subtitle}</span>
                <h3>{category.title}</h3>

                <div className="category-explore">
                  <span>EXPLORE COLLECTION</span>
                  <ArrowUpRight size={19} />
                </div>
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
}

export default PropertyCategories;
