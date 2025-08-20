import Navigation from "../components/navigation";
import HeroSection from "../components/hero-section";
import Highlights from "../components/highlights";
import AboutSection from "../components/about-section";
import VenueShowcase from "../components/venue-showcase";
import FacilitiesSection from "../components/facilities-section";
import GallerySection from "../components/gallery-section";
import EventMoments from "../components/event-moments";
import EventsSection from "../components/events-section";
import PricingSection from "../components/pricing-section";
import BookingSection from "../components/booking-section";
import TestimonialsSection from "../components/testimonials-section";
import ContactSection from "../components/contact-section";
import Footer from "../components/footer";

export default function Home() {
  return (
    <div className="luxury-gradient font-poppins">
      <Navigation />
      <HeroSection />
      <Highlights />
      <AboutSection />
      <VenueShowcase />
      <FacilitiesSection />
      <GallerySection />
      <EventMoments />
      <EventsSection />
      <PricingSection />
      <BookingSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}