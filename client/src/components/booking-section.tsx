import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function BookingSection() {
  return (
    <section id="booking" className="py-20 bg-black text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4" data-testid="booking-title">
            Contact <span className="text-gold-400">Us</span>
          </h2>
          <div className="w-24 h-1 bg-gold-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto" data-testid="booking-subtitle">
            Get in touch with YGR Function Hall for your special event
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Contact Information */}
            <div className="bg-gray-900 rounded-2xl p-8">
              <h3 className="text-2xl font-playfair font-semibold mb-6 text-gold-400" data-testid="contact-info-title">
                Contact Information
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4" data-testid="contact-phone">
                  <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Phone</div>
                    <div className="text-gold-400 font-bold">097873 32953</div>
                  </div>
                </div>

                <div className="flex items-center space-x-4" data-testid="contact-email">
                  <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Email</div>
                    <div className="text-gold-400">info@ygrfunctionhall.com</div>
                  </div>
                </div>

                <div className="flex items-center space-x-4" data-testid="contact-location">
                  <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Location</div>
                    <div className="text-gold-400">Coimbatore, Tamil Nadu</div>
                  </div>
                </div>

                <div className="flex items-center space-x-4" data-testid="contact-hours">
                  <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Business Hours</div>
                    <div className="text-gold-400">9:00 AM - 8:00 PM</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-gray-800 rounded-xl">
                <h4 className="text-lg font-semibold text-gold-400 mb-3">Available Events</h4>
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-300">
                  <div>• Weddings</div>
                  <div>• Receptions</div>
                  <div>• Corporate Events</div>
                  <div>• Birthday Parties</div>
                  <div>• Engagement</div>
                  <div>• Cultural Programs</div>
                </div>
              </div>
            </div>
            
            {/* Quick Contact Options */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-playfair font-semibold mb-6 text-gold-400" data-testid="quick-contact-title">
                  Quick Contact
                </h3>
                <div className="space-y-6">
                  <a 
                    href="https://wa.me/919787332953" 
                    className="flex items-center p-6 bg-green-600 rounded-xl hover:bg-green-700 transition-colors duration-300 group"
                    data-testid="link-whatsapp-booking"
                  >
                    <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-4">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.531 3.325"/>
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold">WhatsApp</div>
                      <div className="text-sm opacity-80">Chat with us instantly</div>
                      <div className="text-sm font-bold">097873 32953</div>
                    </div>
                  </a>
                  
                  <a 
                    href="tel:+919787332953" 
                    className="flex items-center p-6 bg-gold-500 rounded-xl hover:bg-gold-600 transition-colors duration-300 group"
                    data-testid="link-call-directly"
                  >
                    <div className="w-12 h-12 bg-black bg-opacity-20 rounded-full flex items-center justify-center mr-4">
                      <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold text-black">Call Now</div>
                      <div className="text-sm text-black opacity-80">Speak to our team</div>
                      <div className="text-sm font-bold text-black">097873 32953</div>
                    </div>
                  </a>

                  <div className="p-6 bg-gray-800 rounded-xl">
                    <h4 className="font-semibold text-gold-400 mb-2">Visit Us</h4>
                    <p className="text-sm text-gray-300">
                      Experience our beautiful venue in person. Schedule a visit to see our facilities and discuss your event requirements.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}