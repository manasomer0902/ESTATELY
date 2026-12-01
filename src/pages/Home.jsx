
import Hero from "../components/home/Hero";
import PropertySearch from "../components/home/PropertySearch";
import FeaturedProperties from "../components/home/FeaturedProperties";
import PropertyCategories from "../components/home/PropertyCategories";
import AboutSection from "../components/home/AboutSection";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Testimonials from "../components/home/Testimonials";
import FeedbackForm from "../components/home/FeedbackForm";
import PropertyEnquiryCTA from "../components/home/PropertyEnquiryCTA";

function Home() {
  return (
    <main>
      <Hero />
      <PropertySearch />
      <FeaturedProperties />
      <PropertyCategories />
      <AboutSection />
      <WhyChooseUs />
      <Testimonials />
      <FeedbackForm />
      <PropertyEnquiryCTA />
    </main>
  );
}

export default Home;
