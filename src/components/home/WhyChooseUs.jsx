
import { motion } from "framer-motion";
import {
  Compass,
  House,
  Handshake,
  ShieldCheck,
} from "lucide-react";
import "./WhyChooseUs.css";

const values = [
  {
    number: "01",
    icon: Compass,
    title: "Guidance That Starts With You",
    description:
      "A property search should begin with your needs, priorities and budget. The focus is on helping you make a considered choice.",
  },
  {
    number: "02",
    icon: House,
    title: "The Right Property Perspective",
    description:
      "Explore different property types, locations and possibilities to understand which option best fits your requirements.",
  },
  {
    number: "03",
    icon: Handshake,
    title: "A More Personal Approach",
    description:
      "Clear communication and attention to your requirements should be part of every step of the property journey.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Clarity Before Commitment",
    description:
      "Important property details deserve careful consideration. Verify documentation, costs and terms before making a decision.",
  },
];

function WhyChooseUs() {
  return (
    <section className="why-choose-section">
      <div className="container">
        <motion.div
          className="why-choose-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <div className="why-choose-intro">
            <span className="why-choose-eyebrow">
              THE ESTATELY DIFFERENCE
            </span>

            <h2>
              A Better Way to
              <span> Find Your Place.</span>
            </h2>
          </div>

          <p>
            Property decisions deserve more than a quick search.
            They deserve clarity, thoughtful guidance and an
            understanding of what matters to you.
          </p>
        </motion.div>

        <div className="why-choose-grid">
          {values.map((value, index) => {
            const Icon = value.icon;

            return (
              <motion.article
                className="why-choose-card"
                key={value.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
              >
                <div className="why-choose-card-top">
                  <span className="why-choose-number">
                    {value.number}
                  </span>

                  <div className="why-choose-icon">
                    <Icon size={23} strokeWidth={1.5} />
                  </div>
                </div>

                <h3>{value.title}</h3>
                <p>{value.description}</p>

                <div className="why-choose-card-line" />
              </motion.article>
            );
          })}
        </div>

        <div className="why-choose-bottom">
          <span>THOUGHTFUL DECISIONS. MEANINGFUL SPACES.</span>
          <span>ESTATELY — REAL ESTATE, REDEFINED.</span>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
