// Converted to text-only cards - no images needed

export default function VenueShowcase() {
  const showcaseCards = [
    {
      title: "Grand Banquet Hall",
      description: "Our spacious main hall features soaring ceilings, natural lighting, and premium seating for up to 500 guests"
    },
    {
      title: "Elegant Stage Setup",
      description: "Professional staging area with luxury golden drapes and state-of-the-art lighting for unforgettable ceremonies"
    },
    {
      title: "Wedding Ceremony Space",
      description: "Romantic ceremony arrangements with custom decorations and premium floral designs for your special day"
    },
    {
      title: "Cultural Celebration Venue",
      description: "Vibrant setups for traditional festivals and cultural programs with authentic Tamil decorative elements"
    },
    {
      title: "Premium Red Carpet Events",
      description: "Sophisticated red carpet entrance with elegant seating and professional staging for VIP celebrations"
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
        
        {/* Large featured card */}
        <div className="mb-16">
          <div className="bg-navy-light rounded-2xl p-8 md:p-12 premium-shadow text-center">
            <h3 className="text-3xl md:text-4xl font-playfair font-bold mb-4 text-champagne" data-testid="featured-title">
              {showcaseCards[0].title}
            </h3>
            <p className="text-lg md:text-xl text-cream-light max-w-3xl mx-auto" data-testid="featured-description">
              {showcaseCards[0].description}
            </p>
          </div>
        </div>
        
        {/* Grid of other cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {showcaseCards.slice(1).map((item, index) => (
            <div 
              key={index + 1}
              className="group bg-navy-light p-6 rounded-xl premium-shadow hover:scale-105 transition-all duration-500 text-center"
              data-testid={`showcase-item-${index + 1}`}
            >
              <h4 className="text-lg font-playfair font-semibold mb-3 text-champagne" data-testid={`showcase-title-${index + 1}`}>
                {item.title}
              </h4>
              <p className="text-sm text-cream-light" data-testid={`showcase-description-${index + 1}`}>
                {item.description}
              </p>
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