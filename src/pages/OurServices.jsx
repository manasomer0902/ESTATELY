
import { motion } from "framer-motion";
import {
  Home,
  Building2,
  KeyRound,
  MapPinned,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./OurServices.css";

const services = [
  {
    number: "01",
    icon: Home,
    title: "Residential Properties",
    description:
      "Explore apartments, independent homes, villas and residences across Delhi NCR.",
  },
  {
    number: "02",
    icon: Building2,
    title: "Luxury Property Discovery",
    description:
      "Discover distinctive spaces with an emphasis on architecture, location and lifestyle.",
  },
  {
    number: "03",
    icon: KeyRound,
    title: "Property Buying Assistance",
    description:
      "Move towards your next property decision with a clearer understanding of your options.",
  },
  {
    number: "04",
    icon: MapPinned,
    title: "Location-led Exploration",
    description:
      "Compare neighbourhoods and explore property opportunities across the region.",
  },
];

function OurServices() {
  return (
    <main className="services-page">
      <section className="services-hero">
        <div className="services-hero-content">
          <motion.span
            className="page-eyebrow"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
          >
            WHAT WE OFFER
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            A better way to <em>find your place.</em>
          </motion.h1>

          <p>
            Explore real estate possibilities through a more
            considered, location-focused experience.
          </p>
        </div>
      </section>

      <section className="services-intro">
        <span className="page-eyebrow">OUR SERVICES</span>
        <h2>
          Every move begins with <em>the right perspective.</em>
        </h2>
        <p>
          Whether you're exploring a new home or comparing
          opportunities, ESTATELY brings property discovery into
          one considered experience.
        </p>
      </section>

      <section className="services-grid-section">
        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                className="service-card"
                key={service.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="service-card-top">
                  <span>{service.number}</span>
                  <Icon size={30} strokeWidth={1.4} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link to="/properties" aria-label={`Explore properties for ${service.title}`}>
                  Explore Properties <ArrowUpRight size={17} />
                </Link>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="services-cta">
        <span className="page-eyebrow">TAKE THE NEXT STEP</span>
        <h2>
          Your next move deserves <em>a closer look.</em>
        </h2>
        <div className="services-cta-actions">
          <Link to="/properties" className="page-primary-button">
            Browse Properties <ArrowUpRight size={18} />
          </Link>
          <Link to="/contact" className="services-secondary-link">
            Contact Us <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default OurServices;
