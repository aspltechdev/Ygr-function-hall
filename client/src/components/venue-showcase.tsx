import image1 from "@assets/1000350538_1755662856113.jpg";
import image2 from "@assets/1000350541_1755662856113.jpg";
import image3 from "@assets/1000359257_1755662856116.jpg";
import image4 from "@assets/1000359311_1755662856117.jpg";
import image5 from "@assets/1000319909_1755662856119.jpg";

export default function VenueShowcase() {
  const showcaseImages = [
    {
      image: image1,
      title: "Premium Hall Space",
      alt: "YGR Function Hall spacious interior with guests"
    },
    {
      image: image2,
      title: "Grand Celebrations",
      alt: "YGR Function Hall filled with celebration atmosphere"
    },
    {
      image: image3,
      title: "Traditional Events",
      alt: "YGR Function Hall hosting traditional ceremonies"
    },
    {
      image: image4,
      title: "Community Celebrations",
      alt: "YGR Function Hall vibrant community events"
    },
    {
      image: image5,
      title: "Evening Celebrations",
      alt: "YGR Function Hall beautiful evening lighting atmosphere"
    }
  ];

  return (
    <section className="py-20 bg-black text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4" data-testid="showcase-title">
            Experience <span className="text-gold-400">YGR Function Hall</span>
          </h2>
          <div className="w-24 h-1 bg-gold-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto" data-testid="showcase-subtitle">
            Step into elegance and witness the beauty of our premier venue in Coimbatore
          </p>
        </div>
        
        {/* Large featured image */}
        <div className="mb-12">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src={showcaseImages[0].image} 
              alt={showcaseImages[0].alt}
              className="w-full h-96 md:h-[500px] object-cover"
              data-testid="showcase-featured-image"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
              <div className="text-center">
                <h3 className="text-3xl md:text-4xl font-playfair text-gold-400 mb-2" data-testid="showcase-featured-title">
                  {showcaseImages[0].title}
                </h3>
                <p className="text-lg text-white">Where Dreams Come to Life</p>
              </div>
            </div>
          </div>
        </div>

        {/* Grid of smaller images */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {showcaseImages.slice(1).map((item, index) => (
            <div 
              key={index + 1} 
              className="relative group overflow-hidden rounded-lg aspect-square"
              data-testid={`showcase-item-${index + 1}`}
            >
              <img 
                src={item.image} 
                alt={item.alt} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                <h4 className="text-sm md:text-base font-playfair text-gold-400 text-center px-2" data-testid={`showcase-item-title-${index + 1}`}>
                  {item.title}
                </h4>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => {
                const element = document.getElementById('gallery');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              className="bg-gold-500 hover:bg-gold-600 text-black px-8 py-3 rounded-lg font-semibold transition-colors duration-300"
              data-testid="button-view-full-gallery"
            >
              View Full Gallery
            </button>
            <button 
              onClick={() => {
                const element = document.getElementById('booking');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              className="border-2 border-gold-500 text-gold-400 hover:bg-gold-500 hover:text-black px-8 py-3 rounded-lg font-semibold transition-all duration-300"
              data-testid="button-book-venue"
            >
              Book This Venue
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}