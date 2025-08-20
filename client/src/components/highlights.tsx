import { Users, MapPin, Car, Snowflake } from "lucide-react";

export default function Highlights() {
  const highlights = [
    {
      icon: Users,
      title: "500+ Capacity",
      description: "Spacious hall for grand celebrations"
    },
    {
      icon: MapPin,
      title: "Prime Location",
      description: "Convenient Coimbatore location"
    },
    {
      icon: Car,
      title: "Ample Parking",
      description: "Hassle-free parking for all guests"
    },
    {
      icon: Snowflake,
      title: "Climate Control",
      description: "Perfect ambiance year-round"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {highlights.map((highlight, index) => (
            <div key={index} className="text-center" data-testid={`highlight-${index}`}>
              <div className="w-16 h-16 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <highlight.icon className="w-8 h-8 text-black" />
              </div>
              <h3 className="font-playfair text-xl font-semibold mb-2" data-testid={`highlight-title-${index}`}>
                {highlight.title}
              </h3>
              <p className="text-gray-600" data-testid={`highlight-description-${index}`}>
                {highlight.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
