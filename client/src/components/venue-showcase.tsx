import image1 from "@assets/1000318829_1755663069066.jpg";
import image2 from "@assets/1000320010_1755663069064.jpg";
import image3 from "@assets/1000330282_1755663069069.jpg";
import image4 from "@assets/1000332805_1755663069070.jpg";
import image5 from "@assets/1000359253_1755663069071.jpg";

export default function VenueShowcase() {
  const showcaseImages = [
    {
      image: image1,
      title: "Grand Banquet Hall",
      description: "Our spacious main hall features soaring ceilings, natural lighting, and premium seating for up to 500 guests",
      alt: "YGR Function Hall spacious banquet hall with elegant architectural details and premium seating"
    },
    {
      image: image2,
      title: "Elegant Stage Setup",
      description: "Professional staging area with luxury golden drapes and state-of-the-art lighting for unforgettable ceremonies",
      alt: "YGR Function Hall elegant stage with golden drapes and traditional ceremony setup"
    },
    {
      image: image3,
      title: "Wedding Ceremony Space",
      description: "Romantic ceremony arrangements with custom decorations and premium floral designs for your special day",
      alt: "YGR Function Hall wedding ceremony with red and white decorative theme"
    },
    {
      image: image4,
      title: "Cultural Celebration Venue",
      description: "Vibrant setups for traditional festivals and cultural programs with authentic Tamil decorative elements",
      alt: "YGR Function Hall cultural celebration with traditional guests and elegant ceremony setup"
    },
    {
      image: image5,
      title: "Premium Red Carpet Events",
      description: "Sophisticated red carpet entrance with elegant seating and professional staging for VIP celebrations",
      alt: "YGR Function Hall premium red carpet ceremony with elegant seating arrangement"
    }
  ];

  return (
    <section className="py-20 bg-deep-navy text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6" data-testid="showcase-title">
            Experience <span className="text-champagne">Luxury</span> at YGR
          </h2>
          <div className="w-32 h-1 bg-champagne mx-auto mb-8"></div>
          <p className="text-xl text-cream max-w-4xl mx-auto leading-relaxed" data-testid="showcase-subtitle">
            Step into Coimbatore's most prestigious event venue, where every detail reflects five-star elegance and sophistication
          </p>
        </div>
        
        {/* Large featured image */}
        <div className="mb-16">
          <div className="relative rounded-2xl overflow-hidden premium-shadow">
            <img 
              src={showcaseImages[0].image} 
              alt={showcaseImages[0].alt}
              className="w-full h-96 md:h-[600px] object-cover"
              data-testid="showcase-featured-image"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
              <h3 className="text-3xl md:text-4xl font-playfair font-bold mb-4 text-champagne" data-testid="featured-title">
                {showcaseImages[0].title}
              </h3>
              <p className="text-lg md:text-xl text-cream-light max-w-3xl" data-testid="featured-description">
                {showcaseImages[0].description}
              </p>
            </div>
          </div>
        </div>
        
        {/* Grid of other images */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {showcaseImages.slice(1).map((item, index) => (
            <div 
              key={index + 1}
              className="group relative overflow-hidden rounded-xl premium-shadow hover:scale-105 transition-all duration-500"
              data-testid={`showcase-item-${index + 1}`}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.alt}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/90 via-deep-navy/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h4 className="text-lg font-playfair font-semibold mb-2 text-champagne" data-testid={`showcase-title-${index + 1}`}>
                  {item.title}
                </h4>
                <p className="text-sm text-cream-light opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100" data-testid={`showcase-description-${index + 1}`}>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Luxury Amenities */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center p-6 bg-navy-light rounded-xl premium-shadow">
            <div className="w-16 h-16 bg-champagne rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-deep-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h4 className="text-lg font-playfair font-semibold mb-2 text-champagne">Premium Architecture</h4>
            <p className="text-cream-light text-sm">Grand columns and soaring ceilings create an atmosphere of elegance</p>
          </div>

          <div className="text-center p-6 bg-navy-light rounded-xl premium-shadow">
            <div className="w-16 h-16 bg-champagne rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-deep-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h4 className="text-lg font-playfair font-semibold mb-2 text-champagne">Luxury Lighting</h4>
            <p className="text-cream-light text-sm">Professional lighting design enhances every moment and photograph</p>
          </div>

          <div className="text-center p-6 bg-navy-light rounded-xl premium-shadow">
            <div className="w-16 h-16 bg-champagne rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-deep-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m0 0V1a1 1 0 011-1h2a1 1 0 011 1v3M7 4H5a1 1 0 00-1 1v16a1 1 0 001 1h14a1 1 0 001-1V5a1 1 0 00-1-1h-2M7 4h10M9 9l2 2 4-4" />
              </svg>
            </div>
            <h4 className="text-lg font-playfair font-semibold mb-2 text-champagne">Custom Staging</h4>
            <p className="text-cream-light text-sm">Bespoke stage designs tailored to your ceremony requirements</p>
          </div>

          <div className="text-center p-6 bg-navy-light rounded-xl premium-shadow">
            <div className="w-16 h-16 bg-champagne rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-deep-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h4 className="text-lg font-playfair font-semibold mb-2 text-champagne">Flexible Capacity</h4>
            <p className="text-cream-light text-sm">Accommodates 50 to 500+ guests with premium comfort and service</p>
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <p className="text-xl text-cream-light mb-8 font-light">
            Discover why YGR Function Hall is Coimbatore's premier choice for luxury events
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => {
                const element = document.getElementById('booking');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              className="bg-champagne hover:bg-champagne-dark text-deep-navy px-8 py-3 rounded-lg font-semibold transition-colors duration-300 premium-shadow"
              data-testid="button-book-venue"
            >
              Schedule Your Event
            </button>
            <button 
              onClick={() => {
                const element = document.getElementById('gallery');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              className="border-2 border-champagne text-champagne hover:bg-champagne hover:text-deep-navy px-8 py-3 rounded-lg font-semibold transition-all duration-300"
              data-testid="button-view-gallery"
            >
              View Full Gallery
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}