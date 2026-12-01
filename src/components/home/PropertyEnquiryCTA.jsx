import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

import { createWhatsAppUrl } from "../../utils/enquiry";

import "./PropertyEnquiryCTA.css";

function PropertyEnquiryCTA() {
  const whatsappMessage =
    "Hello ESTATELY, I would like to enquire about available properties in Delhi NCR.";

  const whatsappLink = createWhatsAppUrl(whatsappMessage);

  return (
    <section className="property-enquiry-cta">
      <div className="container">
        <motion.div
          className="property-enquiry-panel"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
        >
          <div className="property-enquiry-decoration">
            <span>ESTATELY</span>
            <span>YOUR NEXT CHAPTER STARTS HERE</span>
          </div>

          <div className="property-enquiry-content">
            <span className="property-enquiry-eyebrow">
              LET'S FIND YOUR PLACE
            </span>

            <h2>
              Your Next Chapter
              <span> Begins With the Right Address.</span>
            </h2>

            <p>
              Whether you're looking for a new home or exploring
              property opportunities, let's start with what matters
              most to you.
            </p>

            <div className="property-enquiry-actions">
              <Link
                to="/properties"
                className="enquiry-primary-button"
              >
                <span>EXPLORE PROPERTIES</span>
                <ArrowUpRight size={18} />
              </Link>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="enquiry-secondary-button"
              >
                <MessageCircle size={18} />
                <span>LET'S CONNECT</span>
              </a>
            </div>
          </div>

          <div className="property-enquiry-bottom">
            <span>THOUGHTFUL SPACES. MEANINGFUL LIVING.</span>
            <span>DELHI NCR</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default PropertyEnquiryCTA;
