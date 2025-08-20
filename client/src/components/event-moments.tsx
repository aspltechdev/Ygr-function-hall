import moment1 from "@assets/1000318903_1755663069067.jpg";
import moment2 from "@assets/1000350545_1755663069071.jpg";
import moment3 from "@assets/1000359485_1755663069072.jpg";

export default function EventMoments() {
  const eventMoments = [
    {
      image: moment1,
      title: "Professional Photography Sessions",
      description: "State-of-the-art lighting and elegant staging perfect for capturing your most precious moments with professional quality",
      alt: "YGR Function Hall professional photography session with golden stage backdrop and elegant lighting"
    },
    {
      image: moment2,
      title: "Joyful Family Celebrations",
      description: "Colorful and vibrant family gatherings with festive balloon arrangements and traditional ceremonial elements",
      alt: "YGR Function Hall family celebration with colorful balloons and traditional gathering atmosphere"
    },
    {
      image: moment3,
      title: "Sacred Wedding Rituals",
      description: "Intimate and sacred wedding ceremonies with traditional elements and sophisticated white and gold décor themes",
      alt: "YGR Function Hall wedding ritual with elegant white and gold decorations and traditional ceremony setup"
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
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
              data-testid={`moment-${index}`}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={moment.image} 
                  alt={moment.alt}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-xl font-playfair font-semibold mb-2" data-testid={`moment-title-${index}`}>
                  {moment.title}
                </h3>
                <p className="text-sm text-gray-200" data-testid={`moment-description-${index}`}>
                  {moment.description}
                </p>
              </div>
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