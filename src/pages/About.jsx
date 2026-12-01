
import { motion } from "framer-motion";
import { ArrowUpRight, Building2, Compass, Gem, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import "./About.css";

const principles = [
  {
    icon: Gem,
    title: "Thoughtful Selection",
    description:
      "Explore property options presented around location, design, space and lifestyle.",
  },
  {
    icon: Compass,
    title: "Location-led Discovery",
    description:
      "Discover residential possibilities across Delhi NCR and its diverse neighbourhoods.",
  },
  {
    icon: ShieldCheck,
    title: "Clarity First",
    description:
      "We believe property information should be presented clearly, without misleading claims.",
  },
];

function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero-overlay" />
        <motion.div
          className="about-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="page-eyebrow">GET TO KNOW US</span>
          <h1>Spaces that reflect <em>your story.</em></h1>
          <p>
            A considered approach to discovering homes, spaces and
            opportunities across Delhi NCR.
          </p>
          <Link to="/properties" className="page-primary-button">
            Explore Properties <ArrowUpRight size={18} />
          </Link>
        </motion.div>
      </section>

      <section className="about-intro page-section">
        <div className="about-intro-label">
          <span className="page-eyebrow">OUR PERSPECTIVE</span>
          <span className="about-index">01 / ABOUT ESTATELY</span>
        </div>

        <div className="about-intro-content">
          <h2>
            Real estate is more than a property.
            <em> It's where life takes shape.</em>
          </h2>
          <p>
            ESTATELY is built around a simple idea: finding a property
            should feel considered, informed and personal. We bring
            property discovery and a premium browsing experience
            together in one place.
          </p>
          <p>
            From contemporary apartments to spacious independent
            homes, our focus is on helping visitors explore the
            possibilities available across Delhi NCR.
          </p>
        </div>
      </section>

      <section className="about-values page-section">
        <div className="section-heading">
          <span className="page-eyebrow">WHAT GUIDES US</span>
          <h2>A more considered way <em>to discover.</em></h2>
        </div>

        <div className="about-values-grid">
          {principles.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                className="about-value-card"
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
              >
                <span className="about-value-number">0{index + 1}</span>
                <Icon size={27} strokeWidth={1.4} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="about-bottom page-section">
        <div className="about-bottom-icon">
          <Building2 size={34} strokeWidth={1.3} />
        </div>
        <span className="page-eyebrow">YOUR NEXT CHAPTER</span>
        <h2>Let's find a place <em>that feels right.</em></h2>
        <Link to="/contact" className="page-primary-button">
          Get in Touch <ArrowUpRight size={18} />
        </Link>
      </section>
    </main>
  );
}

export default About;
