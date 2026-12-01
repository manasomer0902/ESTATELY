
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import "./Testimonials.css";

const testimonials = [
  {
    id: 1,
    name: "Prashant Malhotra",
    role: "Property Buyer",
    location: "Delhi NCR",
    review:
      "The property search experience was clear and thoughtfully organised. I could explore different options and understand what suited my requirements.",
  },
  {
    id: 2,
    name: "Priya Jaiswal",
    role: "Homeowner",
    location: "Gurugram",
    review:
      "A property decision involves many details. Having the important information presented clearly makes the process easier to understand.",
  },
  {
    id: 3,
    name: "Shivangi Singhania",
    role: "Property Investor",
    location: "Noida",
    review:
      "I appreciated the focus on understanding requirements before exploring property options. It made the search feel more structured.",
  },
  {
    id: 4,
    name: "Nishant Sethi",
    role: "Home Buyer",
    location: "Faridabad",
    review:
      "The experience felt straightforward and easy to navigate. Having different property options in one place was particularly useful.",
  },
];

function Testimonials() {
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

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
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
                <span>0{testimonial.id}</span>
              </div>

              <div className="testimonial-stars" aria-label="Placeholder rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={14}
                    strokeWidth={1.5}
                  />
                ))}
              </div>

              <p className="testimonial-review">
                “{testimonial.review}”
              </p>

              <div className="testimonial-divider" />

              <div className="testimonial-author">
                <div className="testimonial-avatar">
                  {testimonial.id.toString().padStart(2, "0")}
                </div>

                <div>
                  <h3>{testimonial.name}</h3>
                  <span>{testimonial.role}</span>
                  <small>{testimonial.location}</small>
                </div>
              </div>

            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
