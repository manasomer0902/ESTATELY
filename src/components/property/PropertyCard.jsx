
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BedDouble,
  Bath,
  Ruler,
  MapPin,
} from "lucide-react";

import formatPrice from "../../utils/formatPrice";
import "./PropertyCard.css";

function getResponsiveImageUrl(image, width) {
  if (!image) return "";

  try {
    const url = new URL(image);

    if (url.hostname !== "images.unsplash.com") {
      return image;
    }

    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "crop");
    url.searchParams.set("w", width);
    url.searchParams.set("q", "75");

    return url.toString();
  } catch {
    return image;
  }
}

function PropertyCard({ property, index = 0 }) {
  if (!property) return null;

  const image = property.image;

  return (
    <motion.article
      className="property-card"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <a
        href={`/properties/${property.slug}`}
        className="property-card-link"
        aria-label={`View ${property.title}`}
      >
        <div className="property-card-image">
          <img
            src={getResponsiveImageUrl(image, 800)}
            srcSet={`
              ${getResponsiveImageUrl(image, 400)} 400w,
              ${getResponsiveImageUrl(image, 600)} 600w,
              ${getResponsiveImageUrl(image, 800)} 800w,
              ${getResponsiveImageUrl(image, 1200)} 1200w
            `}
            sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
            alt={property.title}
            loading="lazy"
            decoding="async"
          />

          {property.badge && (
            <span className="property-card-badge">
              {property.badge}
            </span>
          )}

          <span className="property-card-image-arrow">
            <ArrowUpRight size={20} />
          </span>
        </div>

        <div className="property-card-content">
          <div className="property-card-location">
            <MapPin size={14} />
            <span>{property.location}</span>
          </div>

          <h3>{property.title}</h3>

          <div className="property-card-price">
            {formatPrice(property.price)}
          </div>

          <div className="property-card-divider" />

          <div className="property-card-specs">
            <div>
              <BedDouble size={16} />
              <span>{property.bedrooms} Beds</span>
            </div>

            <div>
              <Bath size={16} />
              <span>{property.bathrooms} Baths</span>
            </div>

            <div>
              <Ruler size={16} />
              <span>
                {property.areaSqFt.toLocaleString("en-IN")} Sq.Ft.
              </span>
            </div>
          </div>

          <div className="property-card-footer">
            <span>VIEW PROPERTY</span>
            <ArrowUpRight size={17} />
          </div>
        </div>
      </a>
    </motion.article>
  );
}

export default PropertyCard;
