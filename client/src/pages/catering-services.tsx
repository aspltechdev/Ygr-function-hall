import Navigation from "../components/navigation";
import Footer from "../components/footer";
import SEO from "../components/seo";
import { Calendar, ChefHat, Users, Star, Clock, CheckCircle } from "lucide-react";
import cateringImage1 from "@assets/1000318829_1755663069066.jpg";
import cateringImage2 from "@assets/1000330282_1755663069069.jpg";
import cateringImage3 from "@assets/1000359253_1755663069071.jpg";
import founderPhoto from "@assets/122006950_10213837060439488_7438968207246365277_n_1756146913654.jpg";

export default function CateringServices() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const cateringServices = [
    {
      icon: <ChefHat className="w-8 h-8" />,
      title: "Traditional Tamil Cuisine",
      description: "Authentic Tamil delicacies prepared by expert chefs using traditional recipes and finest ingredients"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Wedding Banquets",
      description: "Complete wedding feast packages with multiple course meals and traditional ceremonial dishes"
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: "Premium Buffet Service",
      description: "Luxurious buffet spreads with live cooking stations and premium hospitality service"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Event Catering",
      description: "Customized catering solutions for corporate events, cultural celebrations, and private parties"
    }
  ];

  const menuCategories = [
    {
      title: "Vegetarian Specialties",
      items: ["Traditional Sambar & Rasam", "Variety Rice Items", "Fresh Vegetable Curries", "Authentic Chutneys & Pickles", "Sweet Pongal & Kesari"]
    },
    {
      title: "Non-Vegetarian Delights", 
      items: ["Chicken Curry & Biryani", "Mutton Specialties", "Fish Curry & Fry", "Egg Preparations", "Mixed Grill Items"]
    },
    {
      title: "Desserts & Sweets",
      items: ["Traditional Payasam", "Gulab Jamun & Rasgulla", "Fresh Fruit Salads", "Ice Cream Varieties", "Custom Wedding Cakes"]
    },
    {
      title: "Beverages & Refreshments",
      items: ["Fresh Fruit Juices", "Traditional Buttermilk", "Filter Coffee & Tea", "Cool Drinks & Sodas", "Welcome Drinks"]
    }
  ];

  const packages = [
    {
      name: "Essential Package",
      price: "₹350 per person",
      features: ["Traditional 3-course meal", "Rice & bread varieties", "2 vegetable dishes", "Sambar & rasam", "Dessert & beverages"]
    },
    {
      name: "Premium Package", 
      price: "₹550 per person",
      features: ["5-course gourmet meal", "Live cooking stations", "Mixed veg & non-veg items", "Premium dessert selection", "Welcome drinks included"]
    },
    {
      name: "Luxury Package",
      price: "₹750 per person", 
      features: ["7-course royal feast", "Chef's special preparations", "Premium ingredients", "Customized menu options", "Professional service staff"]
    }
  ];

  const cateringSchema = {
    "@context": "https://schema.org",
    "@type": "FoodService",
    "name": "YGR Catering Services",
    "description": "Premium Tamil catering services in Coimbatore by celebrity Chef Dharuman. Authentic traditional cuisine for weddings, events, and celebrations.",
    "url": "https://ygrfunctionhall.com/catering-services",
    "telephone": "+91-97873-32953",
    "email": "catering@ygrfunctionhall.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Coimbatore",
      "addressRegion": "Tamil Nadu", 
      "addressCountry": "IN"
    },
    "servesCuisine": ["Tamil", "South Indian", "Traditional Indian"],
    "priceRange": "₹₹₹",
    "chef": {
      "@type": "Person",
      "name": "Dharuman H",
      "jobTitle": "Celebrity Chef & Founder",
      "description": "Celebrity Chef and State Secretary of Samiyal Kalangarkal Ani, founder of YGR Group with expertise in traditional Tamil cuisine",
      "sameAs": [
        "https://www.facebook.com/chefdharuman",
        "https://www.instagram.com/chefdharuman/",
        "https://www.youtube.com/@yummygardenrestaurant8978/featured"
      ]
    },
    "makesOffer": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Wedding Catering",
          "description": "Complete Tamil wedding catering with traditional feast and ceremonial dishes"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service", 
          "name": "Event Catering",
          "description": "Professional catering services for corporate events, parties, and celebrations"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Traditional Tamil Cuisine",
          "description": "Authentic Tamil dishes prepared using traditional recipes and premium ingredients"
        }
      }
    ]
  };

  return (
    <div className="luxury-gradient font-poppins">
      <SEO
        title="YGR Catering Services Coimbatore - Authentic Tamil Wedding Catering | Chef Dharuman"
        description="YGR Catering Services - Premium Tamil catering in Coimbatore by celebrity Chef Dharuman. Authentic traditional cuisine for weddings, events & celebrations. Expert catering services in Tamil Nadu."
        keywords="YGR catering services Coimbatore, Tamil catering Coimbatore, wedding catering Tamil Nadu, Chef Dharuman catering, authentic Tamil food catering, traditional South Indian catering, Coimbatore wedding caterers, Tamil wedding feast, event catering services, corporate catering Coimbatore, marriage catering Tamil Nadu, function catering services, traditional Tamil cuisine, South Indian catering, Coimbatore caterers, wedding food catering, Tamil feast catering, cultural event catering, authentic Indian catering, premium catering services"
        ogTitle="YGR Catering Services - Authentic Tamil Wedding Catering by Chef Dharuman"
        ogDescription="Experience authentic Tamil catering by celebrity Chef Dharuman in Coimbatore. Premium traditional cuisine for weddings, events, and celebrations. Expert catering services across Tamil Nadu."
        canonicalUrl="https://ygrfunctionhall.com/catering-services"
        schema={cateringSchema}
      />
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-screen">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: `url(${cateringImage1})`
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        </div>
        
        <div className="relative z-10 flex items-center justify-center h-full text-white text-center px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-6xl font-playfair font-bold mb-6 leading-tight" data-testid="catering-hero-title">
              <span className="text-champagne">YGR Catering Services</span>
              <br />
              <span className="text-2xl md:text-4xl">Exquisite Culinary Excellence</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 font-light" data-testid="catering-hero-subtitle">
              Authentic Tamil cuisine and premium catering services for weddings, events, and celebrations
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={scrollToContact}
                className="bg-champagne hover:bg-champagne-dark text-deep-navy px-10 py-4 rounded-lg font-semibold transition-colors duration-300 flex items-center justify-center premium-shadow"
                data-testid="button-catering-booking"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book Catering Service
              </button>
              
              <a 
                href="https://wa.me/919787332953" 
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300 flex items-center justify-center"
                data-testid="button-catering-whatsapp"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.531 3.325"/>
                </svg>
                WhatsApp Inquiry
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Catering Services Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-deep-navy" data-testid="services-title">
              Our <span className="text-champagne">Catering</span> Services
            </h2>
            <div className="w-32 h-1 bg-champagne mx-auto mb-8"></div>
            <p className="text-xl text-navy-light max-w-4xl mx-auto leading-relaxed" data-testid="services-subtitle">
              From intimate family gatherings to grand wedding celebrations, we provide authentic Tamil cuisine and premium catering services
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {cateringServices.map((service, index) => (
              <div 
                key={index}
                className="text-center p-8 bg-marble-white rounded-xl premium-shadow hover:scale-105 transition-all duration-300"
                data-testid={`service-${index}`}
              >
                <div className="w-16 h-16 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-4 text-black">
                  {service.icon}
                </div>
                <h3 className="text-xl font-playfair font-semibold mb-3 text-deep-navy" data-testid={`service-title-${index}`}>
                  {service.title}
                </h3>
                <p className="text-navy-light leading-relaxed" data-testid={`service-description-${index}`}>
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder's Story Section */}
      <section className="py-20 bg-deep-navy text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6" data-testid="founder-story-title">
                The <span className="text-champagne">Founder's Story</span>
              </h2>
              <div className="w-32 h-1 bg-white mx-auto mb-8"></div>
              <p className="text-xl text-cream-light max-w-4xl mx-auto leading-relaxed">
                A culinary journey of passion, dedication, and the pursuit of authentic Tamil flavors
              </p>
            </div>
            
            {/* Main Story Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
              <div className="lg:col-span-2 space-y-8">
                <div className="bg-black bg-opacity-30 p-8 rounded-xl border border-gray-500">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-8">
                    <div>
                      <h3 className="text-3xl md:text-4xl font-playfair font-bold mb-4 text-champagne" data-testid="founder-name">
                        Dharuman H
                      </h3>
                      <p className="text-xl text-cream mb-2" data-testid="founder-title">
                        Founder & CEO, YGR Group
                      </p>
                      <p className="text-lg text-champagne mb-4" data-testid="founder-designation">
                        Celebrity Chef • மாநிலச் செயலாளர் (Samiyal Kalangarkal Ani)
                      </p>
                      
                      {/* Social Media Links */}
                      <div className="flex gap-4 mb-4">
                        <a 
                          href="https://www.facebook.com/chefdharuman" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="w-10 h-10 bg-champagne rounded-full flex items-center justify-center hover:bg-champagne-dark transition-colors duration-300"
                          data-testid="founder-facebook"
                        >
                          <svg className="w-5 h-5 text-deep-navy" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                          </svg>
                        </a>
                        
                        <a 
                          href="https://www.instagram.com/chefdharuman/?hl=en" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="w-10 h-10 bg-champagne rounded-full flex items-center justify-center hover:bg-champagne-dark transition-colors duration-300"
                          data-testid="founder-instagram"
                        >
                          <svg className="w-5 h-5 text-deep-navy" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                          </svg>
                        </a>
                        
                        <a 
                          href="https://www.youtube.com/@yummygardenrestaurant8978/featured" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="w-10 h-10 bg-champagne rounded-full flex items-center justify-center hover:bg-champagne-dark transition-colors duration-300"
                          data-testid="founder-youtube"
                        >
                          <svg className="w-5 h-5 text-deep-navy" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                          </svg>
                        </a>
                      </div>
                    </div>
                    <div className="flex justify-center">
                      <img 
                        src={founderPhoto} 
                        alt="Chef Dharuman H - Founder & CEO of YGR Group"
                        className="w-80 h-80 object-cover rounded-2xl border-8 border-gray-300 premium-shadow transform hover:scale-105 transition-transform duration-300"
                        data-testid="founder-photo"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-6 text-cream-light">
                    <p className="text-lg leading-relaxed" data-testid="story-paragraph-1">
                      Chef Dharuman H's culinary journey began with a simple yet profound love for authentic Tamil cuisine. 
                      Born and raised in Tamil Nadu, he grew up surrounded by the rich aromas and traditional cooking methods 
                      that would later define his culinary philosophy. His grandmother's kitchen became his first classroom, 
                      where he learned the sacred art of balancing spices and the importance of cooking with heart.
                    </p>
                    
                    <p className="text-lg leading-relaxed" data-testid="story-paragraph-2">
                      The early years were marked by relentless learning and experimentation. Dharuman spent countless hours 
                      mastering traditional Tamil recipes, understanding the nuances of regional variations, and developing 
                      his signature approach to authentic flavors. His dedication to preserving culinary heritage while 
                      adapting to modern presentation set him apart in the culinary world.
                    </p>
                    
                    <p className="text-lg leading-relaxed" data-testid="story-paragraph-3">
                      The turning point came with the establishment of <span className="text-white font-semibold">Yammy Garden Restaurant</span>. 
                      This humble beginning became the cornerstone of what would evolve into the prestigious YGR Group. 
                      At Yammy Garden, Dharuman honed his skills in multi-style food preparation, serving diverse palates 
                      while maintaining the authenticity that became his trademark.
                    </p>
                    
                    <p className="text-lg leading-relaxed" data-testid="story-paragraph-4">
                      Years of tireless dedication, innovation, and an unwavering commitment to quality transformed the 
                      small restaurant into a culinary empire. Dharuman's expertise expanded beyond traditional boundaries, 
                      mastering contemporary fusion techniques while never losing sight of his Tamil roots. His reputation 
                      as a celebrity chef grew, earning him recognition as மாநிலச் செயலாளர் (State Secretary) of Samiyal Kalangarkal Ani.
                    </p>
                  </div>
                </div>
                
                <div className="bg-gray-700 bg-opacity-30 p-8 rounded-xl border border-gray-500">
                  <h4 className="text-2xl font-playfair font-semibold mb-6 text-white">
                    The Vision Realized: YGR Group
                  </h4>
                  <div className="space-y-4 text-cream-light">
                    <p className="text-lg leading-relaxed" data-testid="vision-paragraph-1">
                      The transformation from Yammy Garden Restaurant to YGR Group represents more than business growth—it 
                      embodies Dharuman's vision of creating a complete culinary ecosystem. YGR Function Hall emerged as 
                      the crown jewel, combining his culinary mastery with world-class hospitality.
                    </p>
                    
                    <p className="text-lg leading-relaxed" data-testid="vision-paragraph-2">
                      Today, under Dharuman's leadership, YGR Group stands as Coimbatore's premier destination for authentic 
                      Tamil cuisine and exceptional catering services. His multi-level expertise encompasses traditional 
                      wedding feasts, corporate catering, and innovative fusion presentations, making every celebration 
                      a memorable culinary experience.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-8">
                <div className="bg-black bg-opacity-30 p-8 rounded-xl border border-gray-500">
                  <h4 className="text-2xl font-playfair font-semibold mb-6 text-white text-center">
                    Culinary Milestones
                  </h4>
                  <div className="space-y-6">
                    <div className="border-l-4 border-champagne pl-4">
                      <h5 className="font-semibold text-white">Early Beginnings</h5>
                      <p className="text-sm text-cream-light">Traditional Tamil cooking foundations</p>
                    </div>
                    <div className="border-l-4 border-champagne pl-4">
                      <h5 className="font-semibold text-white">Yammy Garden Era</h5>
                      <p className="text-sm text-cream-light">Multi-style cuisine mastery</p>
                    </div>
                    <div className="border-l-4 border-champagne pl-4">
                      <h5 className="font-semibold text-white">Celebrity Recognition</h5>
                      <p className="text-sm text-cream-light">மாநிலச் செயலாளர் achievement</p>
                    </div>
                    <div className="border-l-4 border-champagne pl-4">
                      <h5 className="font-semibold text-white">YGR Group</h5>
                      <p className="text-sm text-cream-light">Premier catering empire</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-700 bg-opacity-30 p-6 rounded-xl border border-gray-500">
                  <h4 className="text-xl font-playfair font-semibold mb-4 text-white text-center">
                    Expertise Areas
                  </h4>
                  <div className="grid grid-cols-1 gap-3">
                    <div className="flex items-center">
                      <ChefHat className="w-5 h-5 text-white mr-3" />
                      <span className="text-sm text-cream-light">Traditional Tamil Cuisine</span>
                    </div>
                    <div className="flex items-center">
                      <Star className="w-5 h-5 text-white mr-3" />
                      <span className="text-sm text-cream-light">Wedding Feast Specialization</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="w-5 h-5 text-white mr-3" />
                      <span className="text-sm text-cream-light">Corporate Catering</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-white mr-3" />
                      <span className="text-sm text-cream-light">Fusion Innovation</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-black bg-opacity-30 p-6 rounded-xl border border-gray-500 text-center">
                  <h4 className="text-lg font-playfair font-semibold mb-3 text-white">
                    Journey Timeline
                  </h4>
                  <div className="space-y-3 text-cream-light text-sm">
                    <div>🌱 <span className="font-semibold">Childhood</span><br />Traditional Learning</div>
                    <div className="text-white">↓</div>
                    <div>👨‍🍳 <span className="font-semibold">Yammy Garden</span><br />Foundation Years</div>
                    <div className="text-white">↓</div>
                    <div>⭐ <span className="font-semibold">Celebrity Chef</span><br />Recognition</div>
                    <div className="text-white">↓</div>
                    <div>🏆 <span className="font-semibold text-white">YGR Group</span><br />Culinary Empire</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Philosophy Section */}
            <div className="bg-gray-700 bg-opacity-30 p-8 rounded-xl border border-gray-500 text-center">
              <h4 className="text-2xl font-playfair font-semibold mb-6 text-white">
                Culinary Philosophy
              </h4>
              <blockquote className="text-xl italic text-cream-light leading-relaxed max-w-4xl mx-auto">
                "Every dish tells a story, every spice carries tradition, and every meal creates memories. 
                My journey from Yammy Garden to YGR Group has been guided by one principle: to honor 
                the authentic flavors of Tamil cuisine while creating experiences that celebrate life's 
                most precious moments."
              </blockquote>
              <p className="text-white mt-4 font-semibold">- Chef Dharuman H</p>
            </div>
          </div>
        </div>
      </section>

      {/* Google Reviews Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-deep-navy" data-testid="reviews-title">
                What Our <span className="text-champagne">Clients Say</span>
              </h2>
              <div className="w-32 h-1 bg-champagne mx-auto mb-8"></div>
              <p className="text-xl text-navy-light max-w-4xl mx-auto leading-relaxed">
                Read authentic reviews from families who chose YGR for their special celebrations
              </p>
            </div>
            
            {/* Scrollable Reviews Container */}
            <div className="relative">
              <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide" style={{scrollbarWidth: 'none', msOverflowStyle: 'none'}}>
                <div className="flex-shrink-0 w-80 bg-white rounded-xl p-6 premium-shadow">
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400 text-lg mr-3">★★★★★</div>
                    <span className="text-gray-600 text-sm">5/5</span>
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    "Chef Dharuman and his team made our wedding reception absolutely perfect! The traditional Tamil menu was exceptional, and every guest complimented the authentic flavors. YGR Function Hall provided everything we needed for our dream celebration."
                  </p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-champagne rounded-full flex items-center justify-center mr-3">
                      <span className="text-deep-navy font-semibold">R</span>
                    </div>
                    <div>
                      <p className="font-semibold text-deep-navy">Rajesh Kumar</p>
                      <p className="text-gray-500 text-sm">Wedding Reception</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex-shrink-0 w-80 bg-white rounded-xl p-6 premium-shadow">
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400 text-lg mr-3">★★★★★</div>
                    <span className="text-gray-600 text-sm">5/5</span>
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    "Outstanding catering service for our daughter's engagement! The variety of dishes from YGR Caterings was incredible. Chef Dharuman personally ensured every detail was perfect. Highly recommend for any special occasion!"
                  </p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-champagne rounded-full flex items-center justify-center mr-3">
                      <span className="text-deep-navy font-semibold">P</span>
                    </div>
                    <div>
                      <p className="font-semibold text-deep-navy">Priya Subramanian</p>
                      <p className="text-gray-500 text-sm">Engagement Ceremony</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex-shrink-0 w-80 bg-white rounded-xl p-6 premium-shadow">
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400 text-lg mr-3">★★★★★</div>
                    <span className="text-gray-600 text-sm">5/5</span>
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    "YGR Function Hall exceeded our expectations for our corporate event. The professional service, delicious food, and beautiful venue made it a memorable occasion. Chef Dharuman's attention to detail is remarkable!"
                  </p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-champagne rounded-full flex items-center justify-center mr-3">
                      <span className="text-deep-navy font-semibold">A</span>
                    </div>
                    <div>
                      <p className="font-semibold text-deep-navy">Arun Natarajan</p>
                      <p className="text-gray-500 text-sm">Corporate Event</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex-shrink-0 w-80 bg-white rounded-xl p-6 premium-shadow">
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400 text-lg mr-3">★★★★★</div>
                    <span className="text-gray-600 text-sm">5/5</span>
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    "Amazing experience for our son's naming ceremony! The traditional South Indian breakfast was prepared to perfection. The hall was beautifully decorated and the service was exceptional. Thank you YGR team!"
                  </p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-champagne rounded-full flex items-center justify-center mr-3">
                      <span className="text-deep-navy font-semibold">M</span>
                    </div>
                    <div>
                      <p className="font-semibold text-deep-navy">Meera Shankar</p>
                      <p className="text-gray-500 text-sm">Naming Ceremony</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex-shrink-0 w-80 bg-white rounded-xl p-6 premium-shadow">
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400 text-lg mr-3">★★★★★</div>
                    <span className="text-gray-600 text-sm">5/5</span>
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    "YGR Function Hall made our anniversary celebration truly special. The authentic Chettinad cuisine was outstanding, and Chef Dharuman's personal touch made all the difference. We'll definitely choose YGR for future events!"
                  </p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-champagne rounded-full flex items-center justify-center mr-3">
                      <span className="text-deep-navy font-semibold">V</span>
                    </div>
                    <div>
                      <p className="font-semibold text-deep-navy">Venkat Krishnan</p>
                      <p className="text-gray-500 text-sm">Anniversary Celebration</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex-shrink-0 w-80 bg-white rounded-xl p-6 premium-shadow">
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400 text-lg mr-3">★★★★★</div>
                    <span className="text-gray-600 text-sm">5/5</span>
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    "Fantastic venue for our family reunion! The spacious hall accommodated all our relatives comfortably. The multi-cuisine options from YGR Caterings satisfied everyone's preferences. Professional service throughout!"
                  </p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-champagne rounded-full flex items-center justify-center mr-3">
                      <span className="text-deep-navy font-semibold">S</span>
                    </div>
                    <div>
                      <p className="font-semibold text-deep-navy">Sujatha Raman</p>
                      <p className="text-gray-500 text-sm">Family Reunion</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Scroll Indicators */}
              <div className="flex justify-center mt-8">
                <div className="flex items-center gap-4 text-champagne">
                  <span className="text-sm font-medium">Swipe to read more reviews</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
            
            {/* Google Reviews Link */}
            <div className="text-center mt-12">
              <a 
                href="https://g.page/r/YOUR_GOOGLE_BUSINESS_ID/review" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-champagne text-deep-navy px-8 py-4 rounded-full font-semibold text-lg hover:bg-champagne-dark transition-colors duration-300 premium-shadow"
                data-testid="write-review-button"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Write a Review on Google
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="py-20 luxury-gradient">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-deep-navy" data-testid="menu-title">
              Our <span className="text-champagne">Signature</span> Menu
            </h2>
            <div className="w-32 h-1 bg-champagne mx-auto mb-8"></div>
            <p className="text-xl text-navy-light max-w-4xl mx-auto leading-relaxed" data-testid="menu-subtitle">
              Authentic Tamil flavors prepared with traditional recipes and premium ingredients
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {menuCategories.map((category, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-xl premium-shadow"
                data-testid={`menu-category-${index}`}
              >
                <h3 className="text-2xl font-playfair font-semibold mb-6 text-deep-navy text-center" data-testid={`category-title-${index}`}>
                  {category.title}
                </h3>
                <ul className="space-y-3">
                  {category.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center text-navy-light" data-testid={`menu-item-${index}-${itemIndex}`}>
                      <CheckCircle className="w-5 h-5 text-champagne mr-3 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Images */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-deep-navy" data-testid="gallery-title">
              Catering <span className="text-champagne">Excellence</span>
            </h2>
            <div className="w-32 h-1 bg-champagne mx-auto mb-8"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-xl overflow-hidden premium-shadow">
              <img 
                src={cateringImage1} 
                alt="YGR Catering traditional setup"
                className="w-full h-64 object-cover"
                data-testid="catering-image-1"
              />
              <div className="p-6 bg-marble-white">
                <h3 className="text-lg font-playfair font-semibold mb-2 text-deep-navy">Traditional Setup</h3>
                <p className="text-navy-light">Elegant presentation with authentic Tamil serving style</p>
              </div>
            </div>
            
            <div className="rounded-xl overflow-hidden premium-shadow">
              <img 
                src={cateringImage2} 
                alt="YGR Catering premium banquet"
                className="w-full h-64 object-cover"
                data-testid="catering-image-2"
              />
              <div className="p-6 bg-marble-white">
                <h3 className="text-lg font-playfair font-semibold mb-2 text-deep-navy">Premium Banquet</h3>
                <p className="text-navy-light">Luxury dining experience for special celebrations</p>
              </div>
            </div>
            
            <div className="rounded-xl overflow-hidden premium-shadow">
              <img 
                src={cateringImage3} 
                alt="YGR Catering wedding feast"
                className="w-full h-64 object-cover"
                data-testid="catering-image-3"
              />
              <div className="p-6 bg-marble-white">
                <h3 className="text-lg font-playfair font-semibold mb-2 text-deep-navy">Wedding Feast</h3>
                <p className="text-navy-light">Complete wedding catering with traditional ceremonies</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="py-20 luxury-gradient">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-deep-navy" data-testid="pricing-title">
              Catering <span className="text-champagne">Packages</span>
            </h2>
            <div className="w-32 h-1 bg-champagne mx-auto mb-8"></div>
            <p className="text-xl text-navy-light max-w-4xl mx-auto leading-relaxed" data-testid="pricing-subtitle">
              Choose from our carefully crafted packages designed to suit every celebration and budget
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div 
                key={index}
                className={`bg-white p-8 rounded-xl premium-shadow text-center ${index === 1 ? 'scale-105 border-2 border-champagne' : ''}`}
                data-testid={`package-${index}`}
              >
                <h3 className="text-2xl font-playfair font-bold mb-4 text-deep-navy" data-testid={`package-name-${index}`}>
                  {pkg.name}
                </h3>
                <div className="text-3xl font-bold text-champagne mb-6" data-testid={`package-price-${index}`}>
                  {pkg.price}
                </div>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-navy-light" data-testid={`package-feature-${index}-${featureIndex}`}>
                      <CheckCircle className="w-5 h-5 text-champagne mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={scrollToContact}
                  className="w-full bg-champagne hover:bg-champagne-dark text-deep-navy py-3 rounded-lg font-semibold transition-colors duration-300"
                  data-testid={`package-button-${index}`}
                >
                  Choose Package
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-deep-navy text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6" data-testid="contact-title">
            Book Your <span className="text-champagne">Catering Service</span>
          </h2>
          <div className="w-32 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-xl text-cream-light mb-12 max-w-3xl mx-auto" data-testid="contact-subtitle">
            Contact us today to discuss your catering requirements and create a memorable dining experience for your guests
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-champagne rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-deep-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white">Phone</h3>
              <p className="text-cream-light">+91 97873 32953</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-champagne rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-deep-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white">Email</h3>
              <p className="text-cream-light">catering@ygrfunctionhall.com</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-champagne rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-deep-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white">Location</h3>
              <p className="text-cream-light">YGR Function Hall<br />Coimbatore</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={scrollToContact}
              className="bg-champagne hover:bg-champagne-dark text-deep-navy px-10 py-4 rounded-lg font-semibold transition-colors duration-300"
              data-testid="button-contact-catering"
            >
              Request Quote
            </button>
            
            <a 
              href="https://wa.me/919787332953" 
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300 flex items-center justify-center"
              data-testid="button-contact-whatsapp"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.531 3.325"/>
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}