import { Heart, GlassWater, Briefcase, Cake, Diamond, Palette } from "lucide-react";
import { Check } from "lucide-react";
import eventImage1 from "@assets/1000350540_1755662569386.jpg";
import eventImage2 from "@assets/1000350544_1755662569387.jpg";
import eventImage3 from "@assets/1000353115_1755662569387.jpg";

export default function EventsSection() {
  const events = [
    {
      icon: Heart,
      title: "Weddings",
      description: "Create your dream wedding with our elegant venue, professional coordination, and attention to every detail.",
      features: [
        "Bridal suite included",
        "Ceremony & reception setup",
        "Dedicated wedding coordinator",
        "Photography support"
      ]
    },
    {
      icon: GlassWater,
      title: "Receptions",
      description: "Celebrate in style with our sophisticated reception packages tailored to your preferences.",
      features: [
        "Dance floor setup",
        "Premium bar service",
        "Live music support",
        "Late-night service"
      ]
    },
    {
      icon: Briefcase,
      title: "Corporate Events",
      description: "Professional venue for conferences, seminars, product launches, and corporate celebrations.",
      features: [
        "Business presentation setup",
        "High-speed WiFi",
        "Catering packages",
        "Parking for delegates"
      ]
    },
    {
      icon: Cake,
      title: "Birthdays",
      description: "Make birthdays memorable with our customizable party packages for all ages.",
      features: [
        "Themed decorations",
        "Entertainment options",
        "Cake cutting ceremony",
        "Kids & adult packages"
      ]
    },
    {
      icon: Diamond,
      title: "Engagements",
      description: "Celebrate your commitment with an intimate engagement ceremony in our elegant setting.",
      features: [
        "Romantic ambiance",
        "Floral arrangements",
        "Photography spots",
        "Intimate dining setup"
      ]
    },
    {
      icon: Palette,
      title: "Cultural Programs",
      description: "Host cultural events, performances, and community gatherings with proper stage and seating arrangements.",
      features: [
        "Professional stage",
        "Lighting & sound",
        "Green room facilities",
        "Audience seating"
      ]
    }
  ];

  return (
    <section id="events" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4" data-testid="events-title">
            Events We <span className="text-gold-500">Host</span>
          </h2>
          <div className="w-24 h-1 bg-gold-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="events-subtitle">
            From intimate gatherings to grand celebrations, we make every event special
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 border-gold-500"
              data-testid={`event-${index}`}
            >
              <div className="text-center mb-6">
                <event.icon className="w-12 h-12 text-gold-500 mx-auto mb-4" />
                <h3 className="text-2xl font-playfair font-semibold mb-4" data-testid={`event-title-${index}`}>
                  {event.title}
                </h3>
              </div>
              <p className="text-gray-600 text-center mb-6" data-testid={`event-description-${index}`}>
                {event.description}
              </p>
              <ul className="text-sm space-y-2" data-testid={`event-features-${index}`}>
                {event.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <Check className="w-4 h-4 text-gold-500 mr-2 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
