export default function PricingSection() {
  const packages = [
    {
      name: "Half Day",
      price: "₹25,000",
      duration: "4 hours duration",
      features: [
        "Hall booking for 4 hours",
        "Basic sound system",
        "Standard lighting",
        "Parking included",
        "Setup & cleanup"
      ],
      isPopular: false
    },
    {
      name: "Full Day",
      price: "₹45,000",
      duration: "8 hours duration",
      features: [
        "Hall booking for 8 hours",
        "Premium sound & lighting",
        "Projector & screen",
        "Dedicated coordinator",
        "Complimentary decorations",
        "Extended parking"
      ],
      isPopular: true
    },
    {
      name: "Premium",
      price: "₹75,000",
      duration: "Full day + extras",
      features: [
        "Everything in Full Day",
        "Professional photography",
        "Live streaming setup",
        "Premium décor package",
        "Catering coordination",
        "Valet parking service"
      ],
      isPopular: false
    }
  ];

  const addons = [
    {
      icon: "🎨",
      name: "Premium Décor",
      price: "₹15,000"
    },
    {
      icon: "🍽️",
      name: "Catering Service",
      price: "₹300/person"
    },
    {
      icon: "🎵",
      name: "DJ & Entertainment",
      price: "₹12,000"
    },
    {
      icon: "📷",
      name: "Photography",
      price: "₹20,000"
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4" data-testid="pricing-title">
            Pricing & <span className="text-gold-500">Packages</span>
          </h2>
          <div className="w-24 h-1 bg-gold-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="pricing-subtitle">
            Flexible packages designed to suit every budget and occasion
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <div 
              key={index}
              className={`rounded-2xl p-8 transition-shadow duration-300 ${
                pkg.isPopular
                  ? 'bg-gradient-to-br from-gold-500 to-gold-600 text-white transform scale-105 shadow-xl'
                  : 'bg-gray-50 hover:shadow-lg'
              }`}
              data-testid={`package-${index}`}
            >
              {pkg.isPopular && (
                <div className="text-center mb-2">
                  <div className="bg-black bg-opacity-20 rounded-full px-4 py-1 inline-block mb-4">
                    <span className="text-sm font-semibold">Most Popular</span>
                  </div>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-playfair font-bold mb-2" data-testid={`package-name-${index}`}>
                  {pkg.name}
                </h3>
                <div className={`text-4xl font-bold mb-2 ${pkg.isPopular ? 'text-white' : 'text-gold-500'}`} data-testid={`package-price-${index}`}>
                  {pkg.price}
                </div>
                <p className={pkg.isPopular ? 'opacity-90' : 'text-gray-600'} data-testid={`package-duration-${index}`}>
                  {pkg.duration}
                </p>
              </div>
              
              <ul className="space-y-3 mb-8" data-testid={`package-features-${index}`}>
                {pkg.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <span className={`mr-3 mt-1 ${pkg.isPopular ? 'text-white' : 'text-gold-500'}`}>✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button 
                className={`w-full font-semibold py-3 rounded-lg transition-colors duration-300 ${
                  pkg.isPopular
                    ? 'bg-black hover:bg-gray-800 text-white'
                    : 'bg-gold-500 hover:bg-gold-600 text-black'
                }`}
                data-testid={`button-choose-package-${index}`}
              >
                Choose Package
              </button>
            </div>
          ))}
        </div>
        
        {/* Add-ons Section */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h3 className="text-2xl font-playfair font-semibold text-center mb-8" data-testid="addons-title">
            Optional Add-ons
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {addons.map((addon, index) => (
              <div 
                key={index} 
                className="text-center p-6 bg-gray-50 rounded-lg"
                data-testid={`addon-${index}`}
              >
                <div className="text-2xl mb-3">{addon.icon}</div>
                <h4 className="font-semibold mb-2" data-testid={`addon-name-${index}`}>
                  {addon.name}
                </h4>
                <p className="text-gold-500 font-bold" data-testid={`addon-price-${index}`}>
                  {addon.price}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
