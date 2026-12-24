import { useState } from "react";
import { Star } from "lucide-react";
import { createFeedback } from "../../services/feedbackService";
import "./FeedbackForm.css";

function FeedbackForm() {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [review, setReview] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!rating || !name.trim() || !review.trim() || submitting) {
      return;
    }

    setSubmitting(true);
    setFeedbackMessage("");
    setIsError(false);

    try {
      await createFeedback({
        rating,
        name,
        location,
        review,
      });

      setRating(0);
      setHoverRating(0);
      setName("");
      setLocation("");
      setReview("");

      setFeedbackMessage(
        "Thank you for sharing your experience! Your feedback has been submitted and is awaiting approval."
      );
    } catch (error) {
      console.error("Feedback submission failed:", error);

      setIsError(true);
      setFeedbackMessage(
        "We couldn't submit your feedback right now. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="feedback-form-section">
      <span className="testimonials-eyebrow">SHARE YOUR EXPERIENCE</span>

      <h2>
        Your experience <span>matters.</span>
      </h2>

      <p>
        Have you explored a property with ESTATELY?
        We'd love to hear your feedback.
      </p>

      <form onSubmit={handleSubmit} className="feedback-form">
        <div className="feedback-rating">
          <label>Your Rating</label>

          <div className="feedback-rating-stars">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                aria-label={`Rate ${value} out of 5 stars`}
                aria-pressed={rating === value}
                onMouseEnter={() => setHoverRating(value)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setRating(value)}
              >
                <Star
                  size={25}
                  fill={
                    value <= (hoverRating || rating)
                      ? "currentColor"
                      : "none"
                  }
                />
              </button>
            ))}
          </div>
        </div>

        <div className="feedback-form-row">
          <div className="feedback-field">
            <label htmlFor="feedback-name">Your Name</label>
            <input
              id="feedback-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter your name"
              maxLength={100}
              required
            />
          </div>

          <div className="feedback-field">
            <label htmlFor="feedback-location">
              Location <span>(Optional)</span>
            </label>
            <input
              id="feedback-location"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="e.g. Delhi NCR"
              maxLength={100}
            />
          </div>
        </div>

        <div className="feedback-field">
          <label htmlFor="feedback-review">Your Feedback</label>
          <textarea
            id="feedback-review"
            value={review}
            onChange={(event) => setReview(event.target.value)}
            placeholder="Share your experience with us..."
            rows={5}
            maxLength={1000}
            required
          />
        </div>

        <button
          type="submit"
          className="feedback-submit-button"
          disabled={
            submitting ||
            !rating ||
            !name.trim() ||
            !review.trim()
          }
        >
          {submitting ? "Submitting..." : "Submit Feedback"}
        </button>

        {feedbackMessage && (
          <p
            className="feedback-form-notice"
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
    </section>
  );
}

export default FeedbackForm;
