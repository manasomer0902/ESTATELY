
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import "./Testimonials.css";

function Testimonials({ testimonials = [], loading = false }) {
  const approvedTestimonials = testimonials.filter(
    (testimonial) => testimonial.status === "approved"
  );

  return (
    <section className="testimonials-section">
      <div className="container">
        <motion.div
          className="testimonials-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <span className="testimonials-eyebrow">
              CLIENT EXPERIENCES
            </span>

            <h2>
              Words That <span>Build Trust.</span>
            </h2>
          </div>

          <p>
            Every property journey is different.
            The right experience begins with understanding
            the people behind the decision.
          </p>
        </motion.div>

        {loading ? (
          <div className="testimonials-empty">
            <p>Loading client experiences...</p>
          </div>
        ) : approvedTestimonials.length > 0 ? (
          <div className="testimonials-grid">
            {approvedTestimonials.map((testimonial, index) => (
              <motion.article
                className="testimonial-card"
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
              >
                <div className="testimonial-card-top">
                  <Quote size={27} strokeWidth={1.4} />
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>

                <div
                  className="testimonial-stars"
                  aria-label={`${testimonial.rating} out of 5 stars`}
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={14}
                      strokeWidth={1.5}
                      fill={
                        star <= testimonial.rating
                          ? "currentColor"
                          : "none"
                      }
                    />
                  ))}
                </div>

                <p className="testimonial-review">
                  “{testimonial.review}”
                </p>

                <div className="testimonial-divider" />

                <div className="testimonial-author">
                  <div className="testimonial-avatar">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div>
                    <h3>{testimonial.name}</h3>

                    {testimonial.location?.trim() && (
                      <small>{testimonial.location}</small>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <motion.div
            className="testimonials-empty"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Quote size={32} strokeWidth={1.2} />

            <h3>Your experience could be our first story.</h3>

            <p>
              We're looking forward to hearing from our clients.
              Approved feedback will appear here.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default Testimonials;
