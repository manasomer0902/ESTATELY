import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import { createEnquiry } from "../../services/enquiryService";

import "./PropertyEnquiryCTA.css";

function PropertyEnquiryCTA() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    propertyType: "",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFeedbackMessage("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submitting) return;

    const cleanPhone = formData.phone.replace(/[\s()+-]/g, "");

    if (!/^\d{7,15}$/.test(cleanPhone)) {
      setIsError(true);
      setFeedbackMessage("Please enter a valid phone number.");
      return;
    }

    setSubmitting(true);
    setFeedbackMessage("");
    setIsError(false);

    try {
      await createEnquiry({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        enquiryType: "Property Assistance",
        propertyType: formData.propertyType,
        message: formData.message,
      });

      setFormData({
        name: "",
        phone: "",
        email: "",
        propertyType: "",
        message: "",
      });

      setFeedbackMessage(
        "Thank you! Your enquiry has been submitted successfully. Our team will get in touch with you."
      );
    } catch (error) {
      console.error("Property enquiry submission failed:", error);

      setIsError(true);
      setFeedbackMessage(
        "We couldn't submit your enquiry right now. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="property-enquiry-cta" id="property-enquiry">
      <div className="container">
        <motion.div
          className="property-enquiry-panel"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75 }}
        >
          <div className="property-enquiry-heading">
            <div className="property-enquiry-decoration">
              <span>ESTATELY</span>
              <span>YOUR NEXT CHAPTER STARTS HERE</span>
            </div>

            <div className="property-enquiry-intro">
              <span className="property-enquiry-eyebrow">
                LET'S FIND YOUR PLACE
              </span>

              <h2>
                Your Next Chapter
                <span> Begins With the Right Address.</span>
              </h2>

              <p>
                Tell us what you're looking for. Our team will help you
                explore the right property opportunities.
              </p>

              <Link to="/properties" className="enquiry-explore-link">
                EXPLORE PROPERTIES
                <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="property-enquiry-bottom">
              <span>THOUGHTFUL SPACES. MEANINGFUL LIVING.</span>
              <span>DELHI NCR</span>
            </div>
          </div>

          <div className="property-enquiry-form-panel">
            <div className="property-enquiry-form-heading">
              <span>PERSONAL PROPERTY ASSISTANCE</span>
              <h3>Tell us what you need.</h3>
              <p>Share a few details and we'll help you take the next step.</p>
            </div>

            <form
              className="property-enquiry-form"
              onSubmit={handleSubmit}
            >
              <div className="property-enquiry-field">
                <label htmlFor="enquiry-name">Full Name *</label>
                <input
                  id="enquiry-name"
                  name="name"
                  type="text"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={handleChange}
                  maxLength={100}
                  autoComplete="name"
                  required
                />
              </div>

              <div className="property-enquiry-field">
                <label htmlFor="enquiry-phone">Phone Number *</label>
                <input
                  id="enquiry-phone"
                  name="phone"
                  type="tel"
                  placeholder="Your contact number"
                  value={formData.phone}
                  onChange={handleChange}
                  maxLength={15}
                  autoComplete="tel"
                  required
                />
              </div>

              <div className="property-enquiry-field">
                <label htmlFor="enquiry-email">
                  Email Address <span>(Optional)</span>
                </label>
                <input
                  id="enquiry-email"
                  name="email"
                  type="email"
                  placeholder="Your email address"
                  value={formData.email}
                  onChange={handleChange}
                  maxLength={150}
                  autoComplete="email"
                />
              </div>

              <div className="property-enquiry-field">
                <label htmlFor="enquiry-property-type">
                  Interested In
                </label>
                <select
                  id="enquiry-property-type"
                  name="propertyType"
                  value={formData.propertyType}
                  onChange={handleChange}
                >
                  <option value="">Select property type</option>
                  <option value="Residential">Residential</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Villa">Villa</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Plot">Plot</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="property-enquiry-field property-enquiry-message">
                <label htmlFor="enquiry-message">Your Message</label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  placeholder="Tell us about your requirements, preferred location or budget..."
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  maxLength={1000}
                />
              </div>

              <button
                type="submit"
                className="property-enquiry-submit"
                disabled={submitting}
              >
                {submitting
                  ? "SUBMITTING..."
                  : "SUBMIT YOUR ENQUIRY"}
                <ArrowUpRight size={17} />
              </button>

              {feedbackMessage && (
                <p
                  className="property-enquiry-form-notice"
                  role="status"
                  aria-live="polite"
                  style={{
                    color: isError ? "#d59c96" : "#a8c6a9",
                  }}
                >
                  {feedbackMessage}
                </p>
              )}
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default PropertyEnquiryCTA;
