import image1 from "@assets/1000358627_1755662569393.jpg";
import image2 from "@assets/1000359318_1755662569394.jpg";
import image3 from "@assets/1000360583_1755662569390.jpg";
import image4 from "@assets/1000364536_1755662569391.jpg";
import image5 from "@assets/1000364537_1755662569391.jpg";
import image6 from "@assets/1000364575_1755662569391.jpg";
import image7 from "@assets/1000364605_1755662569392.jpg";
import image8 from "@assets/1000388802_1755662569392.jpg";
import image9 from "@assets/1000388973_1755662569393.jpg";

export default function GallerySection() {
  const galleryItems = [
    {
      image: image1,
      title: "Wedding Ceremonies",
      alt: "YGR Function Hall wedding ceremony setup"
    },
    {
      image: image2,
      title: "Engagement Celebrations",
      alt: "YGR Function Hall engagement ceremony"
    },
    {
      image: image3,
      title: "Reception Parties",
      alt: "YGR Function Hall reception party setup"
    },
    {
      image: image4,
      title: "Cultural Programs",
      alt: "YGR Function Hall cultural event"
    },
    {
      image: image5,
      title: "Birthday Celebrations",
      alt: "YGR Function Hall birthday party"
    },
    {
      image: image6,
      title: "Corporate Events",
      alt: "YGR Function Hall corporate gathering"
    },
    {
      image: image7,
      title: "Traditional Ceremonies",
      alt: "YGR Function Hall traditional ceremony"
    },
    {
      image: image8,
      title: "Special Occasions",
      alt: "YGR Function Hall special celebration"
    },
    {
      image: image9,
      title: "Grand Celebrations",
      alt: "YGR Function Hall grand event setup"
    }
  ];

  return (
    <section id="gallery" className="py-20 bg-black text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4" data-testid="gallery-title">
            Event <span className="text-gold-400">Gallery</span>
          </h2>
          <div className="w-24 h-1 bg-gold-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto" data-testid="gallery-subtitle">
            Witness the magic of celebrations at YGR Function Hall
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <div 
              key={index} 
              className="relative group overflow-hidden rounded-xl"
              data-testid={`gallery-item-${index}`}
            >
              <img 
                src={item.image} 
                alt={item.alt} 
                className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                <h3 className="text-xl font-playfair text-gold-400" data-testid={`gallery-item-title-${index}`}>
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <button className="bg-gold-500 hover:bg-gold-600 text-black px-8 py-3 rounded-lg font-semibold transition-colors duration-300" data-testid="button-view-more-photos">
            View More Photos
          </button>
        </div>
      </div>
    </section>
  );
}
