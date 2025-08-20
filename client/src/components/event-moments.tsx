import moment1 from "@assets/1000364581_1755662856118.jpg";
import moment2 from "@assets/1000388804_1755662856118.jpg";
import moment3 from "@assets/1000388990_1755662856119.jpg";

export default function EventMoments() {
  const eventMoments = [
    {
      image: moment1,
      title: "Live Entertainment",
      description: "Professional stage setup for cultural performances and entertainment",
      alt: "YGR Function Hall stage with live entertainment and cultural programs"
    },
    {
      image: moment2,
      title: "Festive Celebrations",
      description: "Vibrant festival celebrations with colorful decorations and balloon arrangements",
      alt: "YGR Function Hall festival celebration with colorful stage decorations"
    },
    {
      image: moment3,
      title: "Community Events",
      description: "Beautiful stage setup for community events and special occasions",
      alt: "YGR Function Hall community event with elegant stage backdrop"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4" data-testid="moments-title">
            Memorable <span className="text-gold-500">Event Moments</span>
          </h2>
          <div className="w-24 h-1 bg-gold-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="moments-subtitle">
            Capturing the essence of celebrations and special moments at YGR Function Hall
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
            className="bg-gold-500 hover:bg-gold-600 text-black px-8 py-3 rounded-lg font-semibold transition-colors duration-300"
            data-testid="button-create-moments"
          >
            Book Your Event Today
          </button>
        </div>
      </div>
    </section>
  );
}