import image1 from "@assets/1000329569_1755662856106.jpg";
import image2 from "@assets/1000330117_1755662856107.jpg";
import image3 from "@assets/1000330141_1755662856108.jpg";
import image4 from "@assets/1000330287_1755662856109.jpg";
import image5 from "@assets/1000332818_1755662856110.jpg";
import image6 from "@assets/1000339790_1755662856111.jpg";
import image7 from "@assets/1000350530_1755662856112.jpg";
import image8 from "@assets/1000355646_1755662856114.jpg";
import image9 from "@assets/1000358626_1755662856115.jpg";

export default function GallerySection() {
  const galleryItems = [
    {
      image: image1,
      title: "Engagement Ceremonies",
      alt: "YGR Function Hall engagement ceremony with heart decoration"
    },
    {
      image: image2,
      title: "Cultural Programs",
      alt: "YGR Function Hall hosting cultural and traditional events"
    },
    {
      image: image3,
      title: "Traditional Ceremonies",
      alt: "YGR Function Hall traditional ceremony with stage setup"
    },
    {
      image: image4,
      title: "Wedding Celebrations",
      alt: "YGR Function Hall wedding ceremony with family gathering"
    },
    {
      image: image5,
      title: "Photography Sessions",
      alt: "YGR Function Hall professional photography and videography"
    },
    {
      image: image6,
      title: "Stage Performances",
      alt: "YGR Function Hall stage for cultural performances"
    },
    {
      image: image7,
      title: "Community Gatherings",
      alt: "YGR Function Hall community events and celebrations"
    },
    {
      image: image8,
      title: "Festival Celebrations",
      alt: "YGR Function Hall festival celebrations with decorations"
    },
    {
      image: image9,
      title: "Grand Events",
      alt: "YGR Function Hall spacious seating arrangements"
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
