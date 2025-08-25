// Using text-based logo for better reliability

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="mb-4" data-testid="footer-logo">
              <div className="flex flex-col font-bold text-gold-400" style={{fontFamily: 'Cinzel, serif', fontWeight: '700'}}>
                <div className="text-4xl leading-tight">YGR</div>
                <div className="text-xl leading-tight">Function Hall</div>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed" data-testid="footer-description">
              Where every celebration becomes an unforgettable memory. Experience elegance, professionalism, and exceptional service at Coimbatore's premier function hall.
            </p>
            <div className="flex space-x-4" data-testid="footer-social-links">
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors" data-testid="footer-facebook">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors" data-testid="footer-instagram">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.621 5.367 11.987 11.988 11.987s11.987-5.366 11.987-11.987C24.004 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.35-1.052-2.35-2.35 0-1.297 1.053-2.35 2.35-2.35s2.351 1.053 2.351 2.35c0 1.298-1.054 2.35-2.351 2.35zm3.568 0c-1.297 0-2.35-1.052-2.35-2.35 0-1.297 1.053-2.35 2.35-2.35s2.351 1.053 2.351 2.35c0 1.298-1.054 2.35-2.351 2.35zm3.568 0c-1.297 0-2.35-1.052-2.35-2.35 0-1.297 1.053-2.35 2.35-2.35s2.351 1.053 2.351 2.35c0 1.298-1.054 2.35-2.351 2.35z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors" data-testid="footer-twitter">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors" data-testid="footer-youtube">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gold-400" data-testid="footer-quick-links-title">Quick Links</h4>
            <ul className="space-y-2" data-testid="footer-quick-links">
              <li><button onClick={() => scrollToSection('home')} className="text-gray-400 hover:text-gold-400 transition-colors text-left" data-testid="footer-link-home">Home</button></li>
              <li><button onClick={() => scrollToSection('about')} className="text-gray-400 hover:text-gold-400 transition-colors text-left" data-testid="footer-link-about">About Us</button></li>
              <li><button onClick={() => scrollToSection('facilities')} className="text-gray-400 hover:text-gold-400 transition-colors text-left" data-testid="footer-link-facilities">Facilities</button></li>
              <li><button onClick={() => scrollToSection('gallery')} className="text-gray-400 hover:text-gold-400 transition-colors text-left" data-testid="footer-link-gallery">Gallery</button></li>
              <li><button onClick={() => scrollToSection('events')} className="text-gray-400 hover:text-gold-400 transition-colors text-left" data-testid="footer-link-events">Events</button></li>
              <li><button onClick={() => scrollToSection('contact')} className="text-gray-400 hover:text-gold-400 transition-colors text-left" data-testid="footer-link-contact">Contact</button></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gold-400" data-testid="footer-contact-title">Contact Info</h4>
            <div className="space-y-3 text-gray-400" data-testid="footer-contact-info">
              <div className="flex items-center">
                <svg className="w-4 h-4 mr-3 text-gold-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
                <span data-testid="footer-phone">097873 32953</span>
              </div>
              <div className="flex items-center">
                <svg className="w-4 h-4 mr-3 text-gold-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                <span data-testid="footer-email">info@ygrfunctionhall.com</span>
              </div>
              <div className="flex items-start">
                <svg className="w-4 h-4 mr-3 text-gold-400 mt-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                <span className="text-sm" data-testid="footer-address">Campus Shankara, Saravanampatti, Coimbatore - 641035</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p data-testid="footer-copyright">&copy; 2024 YGR Function Hall. All rights reserved. | Designed with ❤️ for memorable celebrations</p>
        </div>
      </div>
    </footer>
  );
}
