import { Warehouse, Utensils, Car, Thermometer, Mic, Palette } from "lucide-react";

export default function FacilitiesSection() {
  const facilities = [
    {
      icon: Warehouse,
      title: "Spacious Hall",
      description: "Our main hall comfortably accommodates 500+ guests with flexible seating arrangements to suit any event style.",
      features: ["• 8,000 sq ft space", "• Flexible floor plan", "• High ceilings", "• Multiple entry points"]
    },
    {
      icon: Utensils,
      title: "Dining Arrangements",
      description: "Professional catering setup with modern kitchen facilities and elegant dining arrangements.",
      features: ["• Modern kitchen facility", "• Buffet & plated service", "• Bar setup available", "• Special dietary options"]
    },
    {
      icon: Car,
      title: "Parking Space",
      description: "Ample parking space for over 200 vehicles with valet parking service available upon request.",
      features: ["• 200+ parking spots", "• Well-lit & secure", "• Valet service available", "• Wheelchair accessible"]
    },
    {
      icon: Thermometer,
      title: "Climate Control",
      description: "Central air conditioning with zone control ensures perfect temperature throughout your event.",
      features: ["• Central AC system", "• Zone temperature control", "• Energy efficient", "• Backup power"]
    },
    {
      icon: Mic,
      title: "Audio/Visual Systems",
      description: "State-of-the-art sound and lighting systems with professional technician support.",
      features: ["• Premium sound system", "• LED lighting setup", "• Projector & screens", "• Wireless microphones"]
    },
    {
      icon: Palette,
      title: "Décor & Catering Support",
      description: "Professional décor services and preferred catering partners to bring your vision to life.",
      features: ["• In-house décor team", "• Preferred vendor network", "• Custom themes", "• Setup & cleanup included"]
    }
  ];

  return (
    <section id="facilities" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4" data-testid="facilities-title">
            World-Class <span className="text-gold-500">Facilities</span>
          </h2>
          <div className="w-24 h-1 bg-gold-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="facilities-subtitle">
            Everything you need for a perfect event, all under one roof
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((facility, index) => (
            <div 
              key={index} 
              className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300"
              data-testid={`facility-${index}`}
            >
              <div className="w-16 h-16 bg-gold-500 rounded-full flex items-center justify-center mb-6">
                <facility.icon className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-playfair font-semibold mb-4" data-testid={`facility-title-${index}`}>
                {facility.title}
              </h3>
              <p className="text-gray-600 mb-4" data-testid={`facility-description-${index}`}>
                {facility.description}
              </p>
              <ul className="text-sm text-gray-500 space-y-1" data-testid={`facility-features-${index}`}>
                {facility.features.map((feature, featureIndex) => (
                  <li key={featureIndex}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
