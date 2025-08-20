import image1 from "@assets/1000320010_1755663069064.jpg";
import image2 from "@assets/1000318829_1755663069066.jpg";
import image3 from "@assets/1000318903_1755663069067.jpg";
import image4 from "@assets/1000319910_1755663069068.jpg";
import image5 from "@assets/1000330282_1755663069069.jpg";
import image6 from "@assets/1000330286_1755663069070.jpg";
import image7 from "@assets/1000332805_1755663069070.jpg";
import image8 from "@assets/1000350545_1755663069071.jpg";
import image9 from "@assets/1000359253_1755663069071.jpg";
import image10 from "@assets/1000359485_1755663069072.jpg";
import image11 from "@assets/1000360607_1755663069072.jpg";
import image12 from "@assets/1000320001_1755663069073.jpg";
import image13 from "@assets/1000320008_1755663069074.jpg";

export default function GallerySection() {
  const galleryItems = [
    {
      image: image1,
      title: "Elegant Traditional Ceremonies",
      description: "Experience the grandeur of traditional ceremonies with our premium stage setups and luxurious ambiance",
      alt: "YGR Function Hall elegant traditional ceremony with golden drapes and premium lighting"
    },
    {
      image: image2,
      title: "Grand Banquet Space",
      description: "Our spacious main hall accommodates large gatherings with sophisticated seating arrangements and natural lighting",
      alt: "YGR Function Hall spacious banquet hall with premium seating and architectural columns"
    },
    {
      image: image3,
      title: "Professional Event Photography",
      description: "State-of-the-art lighting and staging perfect for capturing life's most precious moments",
      alt: "YGR Function Hall professional photography setup with elegant golden stage backdrop"
    },
    {
      image: image4,
      title: "Atmospheric Evening Events",
      description: "Sophisticated lighting design creates the perfect ambiance for intimate evening celebrations",
      alt: "YGR Function Hall evening event with premium ambient lighting and elegant atmosphere"
    },
    {
      image: image5,
      title: "Luxury Wedding Ceremonies",
      description: "Exquisite wedding setups with custom decorations and premium floral arrangements",
      alt: "YGR Function Hall luxury wedding ceremony with red and white theme decorations"
    },
    {
      image: image6,
      title: "Intimate Engagement Celebrations",
      description: "Perfect staging for engagement ceremonies with heart-themed decorations and romantic lighting",
      alt: "YGR Function Hall engagement ceremony with romantic red heart decorations and elegant staging"
    },
    {
      image: image7,
      title: "Cultural Festival Celebrations",
      description: "Vibrant and colorful setups for traditional festivals and cultural programs with premium decorations",
      alt: "YGR Function Hall cultural celebration with elegant guests and traditional ceremony setup"
    },
    {
      image: image8,
      title: "Family Celebration Gatherings",
      description: "Joyful family celebrations with colorful balloon arrangements and festive decorations",
      alt: "YGR Function Hall family celebration with colorful balloons and traditional attire gathering"
    },
    {
      image: image9,
      title: "Premium Ceremony Setup",
      description: "Elegant red carpet entrance with sophisticated seating and professional staging arrangements",
      alt: "YGR Function Hall premium ceremony with red carpet and elegant seating arrangement"
    },
    {
      image: image10,
      title: "Traditional Wedding Rituals",
      description: "Sacred ceremony spaces with traditional elements and professional lighting for wedding rituals",
      alt: "YGR Function Hall traditional wedding ritual with elegant white and gold theme decorations"
    },
    {
      image: image11,
      title: "Romantic Engagement Moments",
      description: "Intimate engagement ceremonies with sophisticated red and gold floral arrangements",
      alt: "YGR Function Hall romantic engagement ceremony with red floral arch and elegant staging"
    },
    {
      image: image12,
      title: "Grand Group Celebrations",
      description: "Perfect for large group celebrations and community events with spacious staging area",
      alt: "YGR Function Hall large group celebration with golden stage backdrop and community gathering"
    },
    {
      image: image13,
      title: "Contemporary Event Spaces",
      description: "Modern and versatile event space perfect for contemporary celebrations and gatherings",
      alt: "YGR Function Hall contemporary event space with modern staging and elegant group gathering"
    }
  ];

  return (
    <section id="gallery" className="py-20 luxury-gradient">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-deep-navy" data-testid="gallery-title">
            Our <span className="text-champagne">Premium</span> Event Gallery
          </h2>
          <div className="w-32 h-1 bg-champagne mx-auto mb-8"></div>
          <p className="text-xl text-navy-light max-w-4xl mx-auto leading-relaxed" data-testid="gallery-subtitle">
            Step into a world of elegance and sophistication. Our venue has hosted countless memorable celebrations, 
            from intimate engagements to grand weddings, cultural festivals to corporate gatherings. Each event is 
            crafted with five-star attention to detail and luxury service.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryItems.map((item, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-xl premium-shadow hover:scale-105 transition-all duration-500 bg-marble-white"
              data-testid={`gallery-item-${index}`}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.alt}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/90 via-deep-navy/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-lg font-playfair font-semibold mb-2" data-testid={`gallery-title-${index}`}>
                  {item.title}
                </h3>
                <p className="text-sm text-cream-light opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100" data-testid={`gallery-description-${index}`}>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Premium Features */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-8 bg-marble-white rounded-xl premium-shadow">
            <div className="w-16 h-16 bg-champagne rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-deep-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
            <h3 className="text-xl font-playfair font-semibold mb-3 text-deep-navy">Premium Décor</h3>
            <p className="text-navy-light">Luxury decorations and custom themes tailored to your celebration</p>
          </div>
          
          <div className="text-center p-8 bg-marble-white rounded-xl premium-shadow">
            <div className="w-16 h-16 bg-champagne rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-deep-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-playfair font-semibold mb-3 text-deep-navy">Professional Photography</h3>
            <p className="text-navy-light">Perfect lighting and staging for capturing your special moments</p>
          </div>
          
          <div className="text-center p-8 bg-marble-white rounded-xl premium-shadow">
            <div className="w-16 h-16 bg-champagne rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-deep-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-playfair font-semibold mb-3 text-deep-navy">Spacious Capacity</h3>
            <p className="text-navy-light">Accommodates intimate gatherings to grand celebrations with ease</p>
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <p className="text-xl text-navy-light mb-8 font-light">
            Ready to create your own unforgettable celebration?
          </p>
          <button 
            onClick={() => {
              const element = document.getElementById('booking');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
            className="bg-champagne hover:bg-champagne-dark text-deep-navy px-12 py-4 rounded-lg font-semibold transition-colors duration-300 premium-shadow"
            data-testid="button-book-gallery"
          >
            Reserve Your Premium Event
          </button>
        </div>
      </div>
    </section>
  );
}