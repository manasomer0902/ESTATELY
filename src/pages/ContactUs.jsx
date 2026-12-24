
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MapPin,
  MessageCircle,
  Building2,
  Mail,
  Phone,
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";

import { getPublishedProperties } from "../services/propertyService";

import {
  ESTATELY_EMAIL,
  createWhatsAppUrl,
  createPropertyEnquiryMessage,
} from "../utils/enquiry";

import "./ContactUs.css";

function ContactUs() {
  const [searchParams] = useSearchParams();

  const initialProperty = searchParams.get("property") || "";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    enquiryType: "Property Enquiry",
    property: initialProperty,
    message: "",
  });

  const [feedback, setFeedback] = useState("");
  const [availableProperties, setAvailableProperties] = useState([]);
  const [propertiesLoading, setPropertiesLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const loadProperties = async () => {
      try {
        const data = await getPublishedProperties();

        if (active) {
          setAvailableProperties(data);
        }
      } catch (error) {
        console.error("Unable to load enquiry properties:", error);

        if (active) {
          setAvailableProperties([]);
        }
      } finally {
        if (active) {
          setPropertiesLoading(false);
        }
      }
    };

    loadProperties();

    return () => {
      active = false;
    };
  }, []);

  const selectedProperty = availableProperties.find(
    (property) => property.slug === formData.property
  );

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    setFeedback("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setFeedback("");

    const cleanPhone = formData.phone.replace(/[\s()+-]/g, "");

    if (!/^\d{7,15}$/.test(cleanPhone)) {
      setFeedback("Please enter a valid phone number.");
      return;
    }

    const propertyName = selectedProperty
      ? `${selectedProperty.title} — ${selectedProperty.location}`
      : "General enquiry";

    const whatsappMessage = createPropertyEnquiryMessage({
      ...formData,
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      message: formData.message.trim(),
      property: propertyName,
    });

    const whatsappUrl = createWhatsAppUrl(whatsappMessage);

    const whatsappWindow = window.open(whatsappUrl, "_blank");

    if (whatsappWindow) {
      whatsappWindow.opener = null;
    } else {
      window.location.assign(whatsappUrl);
      return;
    }

    setFeedback(
      "Your enquiry is ready in WhatsApp. Please review the details and press Send to submit it."
    );
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <motion.div
          className="contact-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="page-eyebrow">LET'S CONNECT</span>

          <h1>
            Every great space <em>starts with a conversation.</em>
          </h1>

          <p>
            Exploring a property in Delhi NCR? Tell us what you're
            looking for and take the first step towards finding the
            right address.
          </p>
        </motion.div>
      </section>

      <section className="contact-content">
        <motion.div
          className="contact-main"
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="page-eyebrow">GET IN TOUCH</span>

          <h2>
            Let's talk about <em>what comes next.</em>
          </h2>

          <p>
            Whether you're searching for a new home, interested in a
            featured property, or simply need more information, we'd
            love to hear from you.
          </p>

          <div className="contact-info-list">
            <div className="contact-info-item">
              <span className="contact-info-icon">
                <MapPin size={21} />
              </span>
              <div>
                <h3>Our Service Region</h3>
                <p>Delhi NCR, India</p>
              </div>
            </div>

            <a
              href="https://wa.me/917007527711"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-item contact-info-link"
            >
              <span className="contact-info-icon">
                <Phone size={20} />
              </span>
              <div>
                <h3>WhatsApp / Phone</h3>
                <p>+91 70075 27711</p>
              </div>
              <ArrowUpRight size={17} />
            </a>

            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(ESTATELY_EMAIL)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-item contact-info-link"
            >
              <span className="contact-info-icon">
                <Mail size={20} />
              </span>
              <div>
                <h3>Email</h3>
                <p>{ESTATELY_EMAIL}</p>
              </div>
              <ArrowUpRight size={17} />
            </a>

            <div className="contact-info-item">
              <span className="contact-info-icon">
                <Building2 size={21} />
              </span>
              <div>
                <h3>Property Discovery</h3>
                <p>Explore residential properties across Delhi NCR.</p>
              </div>
            </div>
          </div>

          <Link to="/properties" className="page-primary-button">
            Explore Properties <ArrowUpRight size={18} />
          </Link>
        </motion.div>

        <motion.div
          className="contact-form-card"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="page-eyebrow">ENQUIRY FORM</span>

          <h2>
            Tell us what <em>you're looking for.</em>
          </h2>

          <p className="contact-form-intro">
            Share a few details and continue your enquiry through
            WhatsApp.
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-name">Full Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  maxLength={100}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-phone">Phone Number</label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  placeholder="Your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  maxLength={20}
                  required
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email">Email Address</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                maxLength={150}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-enquiry-type">Enquiry Type</label>
              <select
                id="contact-enquiry-type"
                name="enquiryType"
                value={formData.enquiryType}
                onChange={handleChange}
                required
              >
                <option value="Property Enquiry">Property Enquiry</option>
                <option value="Property Viewing">Property Viewing</option>
                <option value="Price and Details">Price & Details</option>
                <option value="Request a Callback">Request a Callback</option>
                <option value="General Enquiry">General Enquiry</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-property">Property of Interest</label>
              <select
                id="contact-property"
                name="property"
                value={formData.property}
                onChange={handleChange}
                disabled={propertiesLoading}
              >
                <option value="">
                  {propertiesLoading
                    ? "Loading properties..."
                    : "No specific property"}
                </option>

                {availableProperties.map((property) => (
                  <option key={property.id} value={property.slug}>
                    {property.title} — {property.location}
                  </option>
                ))}
              </select>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell us a little about what you're looking for..."
                value={formData.message}
                onChange={handleChange}
                rows={5}
                maxLength={2000}
                required
              />
            </div>

            <button type="submit" className="contact-submit-button">
              Continue with WhatsApp
              <MessageCircle size={18} />
            </button>

            {feedback && (
              <p className="contact-form-feedback" role="status">
                {feedback}
              </p>
            )}

            <p className="contact-form-disclaimer">
              Your enquiry details will be prepared in WhatsApp. You
              must press Send there to submit your message to ESTATELY.
            </p>
          </form>
        </motion.div>
      </section>

      <section className="contact-followup">
        <motion.aside
          className="contact-side-card"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="contact-side-icon">
            <MessageCircle size={30} strokeWidth={1.4} />
          </div>

          <span className="page-eyebrow">YOUR NEXT ADDRESS</span>

          <h3>Let's make your property search more considered.</h3>

          <p>
            Start by exploring the properties currently featured
            on ESTATELY.
          </p>

          <Link to="/properties" className="contact-side-link">
            View Properties <ArrowUpRight size={18} />
          </Link>
        </motion.aside>
      </section>
    </main>
  );
}

export default ContactUs;
