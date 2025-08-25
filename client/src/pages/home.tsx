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
import SEO from "../components/seo";

export default function Home() {
  const homeSchema = {
    "@context": "https://schema.org",
    "@type": "EventVenue",
    "name": "YGR Function Hall",
    "description": "Premier luxury function hall and wedding venue in Coimbatore with authentic Tamil catering services by Chef Dharuman",
    "url": "https://ygrfunctionhall.com",
    "telephone": "+91-97873-32953",
    "email": "info@ygrfunctionhall.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Coimbatore",
      "addressRegion": "Tamil Nadu",
      "addressCountry": "IN",
      "postalCode": "641001"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "11.0168",
      "longitude": "76.9558"
    },
    "openingHours": ["Mo-Su 09:00-22:00"],
    "priceRange": "₹₹₹",
    "servesCuisine": ["Tamil", "South Indian", "North Indian", "Chinese"],
    "amenityFeature": [
      {
        "@type": "LocationFeatureSpecification",
        "name": "Parking",
        "value": "200+ vehicles parking space"
      },
      {
        "@type": "LocationFeatureSpecification", 
        "name": "Guest Capacity",
        "value": "500+ guests seating capacity"
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Air Conditioning", 
        "value": "Central AC with zone control"
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Audio Visual",
        "value": "Professional sound and lighting systems"
      }
    ],
    "makesOffer": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Wedding Reception Venue",
          "description": "Complete wedding venue with catering, decoration, and event management"
        }
      },
      {
        "@type": "Offer", 
        "itemOffered": {
          "@type": "Service",
          "name": "Corporate Event Hosting",
          "description": "Professional corporate event venue with modern facilities"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service", 
          "name": "Tamil Catering Services",
          "description": "Authentic Tamil cuisine catering by celebrity Chef Dharuman"
        }
      }
    ]
  };

  return (
    <div className="luxury-gradient font-poppins">
      <SEO
        title="YGR Function Hall Coimbatore - Premier Wedding Venue & Event Hall | Tamil Nadu"
        description="YGR Function Hall - Coimbatore's most prestigious wedding venue and event hall. Luxury amenities, authentic Tamil catering by Chef Dharuman, 500+ guest capacity. Book your dream wedding in Coimbatore, Tamil Nadu."
        keywords="YGR Function Hall Coimbatore, wedding venue Coimbatore, function hall Coimbatore, marriage hall Tamil Nadu, banquet hall Coimbatore, wedding hall Coimbatore, event venue Tamil Nadu, luxury function hall, Coimbatore wedding venue, marriage reception hall, Tamil wedding venue, Coimbatore events, wedding catering services, function hall near me, best wedding venue Coimbatore, luxury banquet hall, event management Coimbatore, wedding planning Coimbatore, Chef Dharuman catering, YGR Group, premium function hall"
        ogTitle="YGR Function Hall Coimbatore - Premier Wedding & Event Venue"
        ogDescription="Discover Coimbatore's most prestigious wedding venue with luxury amenities, authentic Tamil catering by celebrity Chef Dharuman, and capacity for 500+ guests. Perfect for weddings, receptions, and celebrations."
        canonicalUrl="https://ygrfunctionhall.com/"
        schema={homeSchema}
      />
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