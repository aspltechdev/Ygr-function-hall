export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Rajesh & Priya",
      eventType: "Wedding Ceremony",
      rating: 5,
      content: "YGR Function Hall made our wedding day absolutely perfect. The staff was incredibly professional, the venue was beautifully decorated, and every detail was handled with care. Our guests are still talking about the amazing experience!",
      initial: "R"
    },
    {
      name: "Anitha Krishnan",
      eventType: "Corporate Event",
      rating: 5,
      content: "We hosted our company's annual conference at YGR and it exceeded all expectations. The audio-visual setup was flawless, the space was perfect for our 300 attendees, and the catering was exceptional. Highly recommended!",
      initial: "A"
    },
    {
      name: "Suresh Kumar",
      eventType: "Birthday Celebration",
      rating: 5,
      content: "My daughter's 18th birthday celebration was magical at YGR. The team helped us create the perfect theme, the decorations were stunning, and the young guests loved the dance floor. Thank you for making it memorable!",
      initial: "S"
    },
    {
      name: "Vikram & Meera",
      eventType: "Engagement Ceremony",
      rating: 5,
      content: "Our engagement ceremony was beautifully arranged at YGR. The romantic ambiance, floral decorations, and intimate seating arrangement created the perfect setting for our special moment. Truly professional service!",
      initial: "V"
    },
    {
      name: "Lakshmi Narayanan",
      eventType: "Cultural Program",
      rating: 5,
      content: "The cultural program we organized was a huge success thanks to YGR's excellent facilities. The stage setup was professional, the sound system was crystal clear, and the audience seating was comfortable. Perfect venue for cultural events!",
      initial: "L"
    },
    {
      name: "Karthik & Divya",
      eventType: "Reception Party",
      rating: 5,
      content: "From booking to the end of our reception, the YGR team was exceptional. They handled every detail, coordinated with our vendors perfectly, and ensured our guests had a wonderful time. Five stars!",
      initial: "K"
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4" data-testid="testimonials-title">
            What Our <span className="text-gold-500">Clients Say</span>
          </h2>
          <div className="w-24 h-1 bg-gold-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="testimonials-subtitle">
            Real experiences from families who celebrated at YGR Function Hall
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
              data-testid={`testimonial-${index}`}
            >
              <div className="text-gold-500 text-4xl mb-4">"</div>
              <p className="text-gray-600 mb-6 leading-relaxed" data-testid={`testimonial-content-${index}`}>
                {testimonial.content}
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold" data-testid={`testimonial-initial-${index}`}>
                    {testimonial.initial}
                  </span>
                </div>
                <div>
                  <div className="font-semibold" data-testid={`testimonial-name-${index}`}>
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-500" data-testid={`testimonial-event-${index}`}>
                    {testimonial.eventType}
                  </div>
                  <div className="text-gold-500 text-sm" data-testid={`testimonial-rating-${index}`}>
                    {'★'.repeat(testimonial.rating)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
