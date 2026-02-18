import aboutImage1 from "@assets/1000318829_1755663069066.jpg";
import aboutImage2 from "@assets/1000320010_1755663069064.jpg";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-marble-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4 text-deep-navy" data-testid="about-title">
              About <span className="text-champagne">YGR Function Hall</span>
            </h2>
            <div className="w-32 h-1 bg-champagne mx-auto mb-6"></div>
            <p className="text-xl text-navy-light max-w-4xl mx-auto leading-relaxed" data-testid="about-subtitle">
              Coimbatore's most prestigious event venue, where five-star luxury meets authentic hospitality
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-3xl font-playfair font-semibold mb-6 text-deep-navy" data-testid="about-story-title">
                Premier Event Destination
              </h3>
              <p className="text-navy-light mb-6 leading-relaxed text-lg" data-testid="about-story-p1">
                YGR Function Hall represents the pinnacle of luxury event hosting in Coimbatore. Our magnificent venue
                combines traditional Tamil hospitality with contemporary five-star amenities, creating an unparalleled
                setting for life's most significant celebrations.
              </p>
              <p className="text-navy-light mb-6 leading-relaxed text-lg" data-testid="about-story-p2">
                From intimate engagement ceremonies to grand wedding receptions, cultural festivals to corporate galas,
                we curate each event with meticulous attention to detail. Our team of hospitality professionals ensures
                every moment is perfectly orchestrated to exceed your highest expectations.
              </p>
              <p className="text-navy-light mb-0 leading-relaxed text-lg" data-testid="about-story-p3">
                Experience the difference that true luxury makes. At YGR Function Hall, your celebration becomes
                a masterpiece of elegance, sophistication, and unforgettable memories.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img
                src={aboutImage1}
                alt="YGR Function Hall interior view"
                className="rounded-lg shadow-lg aspect-[4/3] object-cover w-full"
                data-testid="about-image-1"
              />
              <img
                src={aboutImage2}
                alt="YGR Function Hall event setup"
                className="rounded-lg shadow-lg aspect-[4/3] object-cover w-full"
                data-testid="about-image-2"
              />
            </div>
          </div>

          <div className="flex justify-center w-full">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-5xl mx-auto w-full">
              <div className="flex flex-col items-center justify-center text-center p-6 bg-white rounded-lg premium-shadow border border-pearl-gray hover:shadow-xl transition-all duration-300 min-h-[120px] w-full group hover:-translate-y-1">
                <div className="text-3xl md:text-4xl font-bold text-deep-navy mb-2 leading-none group-hover:text-champagne transition-colors" data-testid="stat-years">15+</div>
                <div className="text-sm text-navy-light font-medium text-center leading-tight">Years<br />Excellence</div>
              </div>
              <div className="flex flex-col items-center justify-center text-center p-6 bg-white rounded-lg premium-shadow border border-pearl-gray hover:shadow-xl transition-all duration-300 min-h-[120px] w-full group hover:-translate-y-1">
                <div className="text-3xl md:text-4xl font-bold text-deep-navy mb-2 leading-none group-hover:text-champagne transition-colors" data-testid="stat-events">2500+</div>
                <div className="text-sm text-navy-light font-medium text-center leading-tight">Premium<br />Events</div>
              </div>
              <div className="flex flex-col items-center justify-center text-center p-6 bg-white rounded-lg premium-shadow border border-pearl-gray hover:shadow-xl transition-all duration-300 min-h-[120px] w-full group hover:-translate-y-1">
                <div className="text-3xl md:text-4xl font-bold text-deep-navy mb-2 leading-none group-hover:text-champagne transition-colors" data-testid="stat-satisfaction">98%</div>
                <div className="text-sm text-navy-light font-medium text-center leading-tight">Client<br />Satisfaction</div>
              </div>
              <div className="flex flex-col items-center justify-center text-center p-6 bg-white rounded-lg premium-shadow border border-pearl-gray hover:shadow-xl transition-all duration-300 min-h-[120px] w-full group hover:-translate-y-1">
                <div className="text-3xl md:text-4xl font-bold text-deep-navy mb-2 leading-none group-hover:text-champagne transition-colors" data-testid="stat-capacity">500+</div>
                <div className="text-sm text-navy-light font-medium text-center leading-tight">Guest<br />Capacity</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
