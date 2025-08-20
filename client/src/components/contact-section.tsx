import { MapPin, Phone, Mail } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-black text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4" data-testid="contact-title">
            Get In <span className="text-gold-400">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gold-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto" data-testid="contact-subtitle">
            Visit us, call us, or reach out through your preferred channel
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-playfair font-semibold mb-6 text-gold-400" data-testid="contact-info-title">
                Contact Information
              </h3>
              <div className="space-y-6">
                <div className="flex items-start" data-testid="contact-address">
                  <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <MapPin className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Address</h4>
                    <p className="text-gray-300 leading-relaxed">
                      Campus Shankara, SF NO 329/2A1B,2A1C<br />
                      Nr Krishnaswamy Nagar Nr, College Rd<br />
                      CHIL SEZ IT Park, Saravanampatti<br />
                      Coimbatore, Tamil Nadu 641035
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start" data-testid="contact-phone">
                  <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <Phone className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Phone</h4>
                    <p className="text-gray-300">
                      <a href="tel:+919787332953" className="hover:text-gold-400 transition-colors" data-testid="link-phone">
                        097873 32953
                      </a>
                    </p>
                    <p className="text-sm text-gray-400 mt-1">Available: 9:00 AM - 8:00 PM</p>
                  </div>
                </div>
                
                <div className="flex items-start" data-testid="contact-email">
                  <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <Mail className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Email</h4>
                    <p className="text-gray-300">
                      <a href="mailto:info@ygrfunctionhall.com" className="hover:text-gold-400 transition-colors" data-testid="link-email">
                        info@ygrfunctionhall.com
                      </a>
                    </p>
                    <p className="text-sm text-gray-400 mt-1">Response within 24 hours</p>
                  </div>
                </div>
                
                <div className="flex items-start" data-testid="contact-whatsapp">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.531 3.325"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">WhatsApp</h4>
                    <p className="text-gray-300">
                      <a href="https://wa.me/919787332953" className="hover:text-gold-400 transition-colors" data-testid="link-whatsapp">
                        097873 32953
                      </a>
                    </p>
                    <p className="text-sm text-gray-400 mt-1">Instant booking & queries</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Social Media */}
            <div>
              <h4 className="font-semibold mb-4 text-gold-400" data-testid="social-media-title">Follow Us</h4>
              <div className="flex space-x-4" data-testid="social-media-links">
                <a href="#" className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors" data-testid="link-facebook">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" className="w-12 h-12 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-700 transition-colors" data-testid="link-instagram">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.621 5.367 11.987 11.988 11.987s11.987-5.366 11.987-11.987C24.004 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.35-1.052-2.35-2.35 0-1.297 1.053-2.35 2.35-2.35s2.351 1.053 2.351 2.35c0 1.298-1.054 2.35-2.351 2.35zm3.568 0c-1.297 0-2.35-1.052-2.35-2.35 0-1.297 1.053-2.35 2.35-2.35s2.351 1.053 2.351 2.35c0 1.298-1.054 2.35-2.351 2.35zm3.568 0c-1.297 0-2.35-1.052-2.35-2.35 0-1.297 1.053-2.35 2.35-2.35s2.351 1.053 2.351 2.35c0 1.298-1.054 2.35-2.351 2.35z"/>
                  </svg>
                </a>
                <a href="#" className="w-12 h-12 bg-blue-400 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors" data-testid="link-twitter">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
                <a href="#" className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors" data-testid="link-youtube">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          
          {/* Google Map */}
          <div className="bg-gray-900 rounded-2xl p-8">
            <h3 className="text-2xl font-playfair font-semibold mb-6 text-gold-400" data-testid="map-title">
              Find Us
            </h3>
            <div className="aspect-video bg-gray-800 rounded-xl overflow-hidden" data-testid="google-map">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.2666382886493!2d76.9947!3d11.0168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDAyJzAwLjAiTiA3NsKwNTknNDEuMCJF!5e0!3m2!1sen!2sin!4v1647875533000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }}
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="YGR Function Hall Location"
              />
            </div>
            <div className="mt-6 flex justify-center">
              <a 
                href="https://maps.google.com/?q=Campus Shankara, SF NO 329/2A1B,2A1C Nr Krishnaswamy Nagar Nr, College Rd, CHIL SEZ IT Park, Saravanampatti, Coimbatore, Tamil Nadu 641035" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gold-500 hover:bg-gold-600 text-black px-6 py-3 rounded-lg font-semibold transition-colors duration-300 flex items-center"
                data-testid="button-get-directions"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M21.71 11.29l-9-9a.996.996 0 00-1.41 0l-9 9a1.003 1.003 0 001.42 1.42L8 8.41V20a1 1 0 001 1h6a1 1 0 001-1V8.41l4.29 4.29a1.003 1.003 0 001.42-1.41z"/>
                </svg>
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
