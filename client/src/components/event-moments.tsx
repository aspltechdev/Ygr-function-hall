// Converted to text-only cards - no images needed

export default function EventMoments() {
  const eventMoments = [
    {
      title: "Professional Photography Sessions",
      description: "State-of-the-art lighting and elegant staging perfect for capturing your most precious moments with professional quality"
    },
    {
      title: "Joyful Family Celebrations",
      description: "Colorful and vibrant family gatherings with festive balloon arrangements and traditional ceremonial elements"
    },
    {
      title: "Sacred Wedding Rituals",
      description: "Intimate and sacred wedding ceremonies with traditional elements and sophisticated white and gold décor themes"
    }
  ];

  return (
    <section className="py-20 luxury-gradient">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4 text-deep-navy" data-testid="moments-title">
            Precious <span className="text-champagne">Celebration Moments</span>
          </h2>
          <div className="w-32 h-1 bg-champagne mx-auto mb-6"></div>
          <p className="text-xl text-navy-light max-w-4xl mx-auto leading-relaxed" data-testid="moments-subtitle">
            Every celebration at YGR Function Hall becomes a cherished memory, captured with five-star elegance and sophistication
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {eventMoments.map((moment, index) => (
            <div 
              key={index}
              className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 text-center"
              data-testid={`moment-${index}`}
            >
              <h3 className="text-xl font-playfair font-semibold mb-4 text-deep-navy" data-testid={`moment-title-${index}`}>
                {moment.title}
              </h3>
              <p className="text-navy-light leading-relaxed" data-testid={`moment-description-${index}`}>
                {moment.description}
              </p>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-12">
          <p className="text-lg text-gray-600 mb-6">
            Ready to create your own memorable moments?
          </p>
          <button 
            onClick={() => {
              const element = document.getElementById('booking');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
            className="bg-champagne hover:bg-champagne-dark text-deep-navy px-10 py-4 rounded-lg font-semibold transition-colors duration-300 premium-shadow"
            data-testid="button-create-moments"
          >
            Book Your Event Today
          </button>
        </div>
      </div>
    </section>
  );
}