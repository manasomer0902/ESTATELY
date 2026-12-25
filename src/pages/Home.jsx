
import { useCallback, useEffect, useState } from "react";

import Hero from "../components/home/Hero";
import PropertySearch from "../components/home/PropertySearch";
import FeaturedProperties from "../components/home/FeaturedProperties";
import PropertyCategories from "../components/home/PropertyCategories";
import AboutSection from "../components/home/AboutSection";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Testimonials from "../components/home/Testimonials";
import FeedbackForm from "../components/home/FeedbackForm";
import PropertyEnquiryCTA from "../components/home/PropertyEnquiryCTA";

import { getApprovedFeedback } from "../services/feedbackService";

function Home() {
  const [testimonials, setTestimonials] = useState([]);
  const [testimonialsLoading, setTestimonialsLoading] = useState(true);

  const loadTestimonials = useCallback(async () => {
    setTestimonialsLoading(true);

    try {
      const data = await getApprovedFeedback();
      setTestimonials(data);
    } catch (error) {
      console.error("Homepage testimonials loading failed:", error);
      setTestimonials([]);
    } finally {
      setTestimonialsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTestimonials();
  }, [loadTestimonials]);

  return (
    <main>
      <Hero />
      <PropertySearch />
      <FeaturedProperties />
      <PropertyCategories />
      <AboutSection />
      <WhyChooseUs />

      <Testimonials
        testimonials={testimonials}
        loading={testimonialsLoading}
      />

      <FeedbackForm />
      <PropertyEnquiryCTA />
    </main>
  );
}

export default Home;
