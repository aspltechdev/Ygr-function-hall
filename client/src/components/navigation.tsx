import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMenuOpen(false);
    }
  };

  const isActive = (path: string) => {
    // Only highlight the actual current page/route
    return location === path;
  };

  const getNavItemClass = (path: string) => {
    const baseClass = "transition-colors";
    const activeClass = "text-gold-400 font-semibold";
    const inactiveClass = "hover:text-gold-400";
    
    return isActive(path) 
      ? `${baseClass} ${activeClass}` 
      : `${baseClass} ${inactiveClass}`;
  };

  return (
    <nav className="bg-black text-white fixed w-full z-50 shadow-lg" data-testid="navigation">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-2xl font-playfair font-bold text-gold-400" data-testid="logo">
          YGR Function Hall
        </div>
        
        <div className="hidden md:flex space-x-8">
          <Link href="/" className={getNavItemClass("/")} data-testid="nav-home">
            Home
          </Link>
          <button onClick={() => scrollToSection('about')} className="hover:text-gold-400 transition-colors" data-testid="nav-about">
            About
          </button>
          <button onClick={() => scrollToSection('facilities')} className="hover:text-gold-400 transition-colors" data-testid="nav-facilities">
            Facilities
          </button>
          <button onClick={() => scrollToSection('gallery')} className="hover:text-gold-400 transition-colors" data-testid="nav-gallery">
            Gallery
          </button>
          <button onClick={() => scrollToSection('events')} className="hover:text-gold-400 transition-colors" data-testid="nav-events">
            Events
          </button>
          <Link href="/catering-services" className={getNavItemClass("/catering-services")} data-testid="nav-catering">
            YGR Caterings
          </Link>
          <button onClick={() => scrollToSection('pricing')} className="hover:text-gold-400 transition-colors" data-testid="nav-pricing">
            Pricing
          </button>
          <button onClick={() => scrollToSection('contact')} className="hover:text-gold-400 transition-colors" data-testid="nav-contact">
            Contact
          </button>
        </div>
        
        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gold-400"
            data-testid="mobile-menu-button"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-black border-t border-gold-500" data-testid="mobile-menu">
          <div className="px-4 py-2 space-y-2">
            <Link href="/" className={`block py-2 w-full text-left ${getNavItemClass("/")}`} data-testid="mobile-nav-home" onClick={() => setIsMenuOpen(false)}>
              Home
            </Link>
            <button onClick={() => scrollToSection('about')} className="block py-2 hover:text-gold-400 transition-colors w-full text-left" data-testid="mobile-nav-about">
              About
            </button>
            <button onClick={() => scrollToSection('facilities')} className="block py-2 hover:text-gold-400 transition-colors w-full text-left" data-testid="mobile-nav-facilities">
              Facilities
            </button>
            <button onClick={() => scrollToSection('gallery')} className="block py-2 hover:text-gold-400 transition-colors w-full text-left" data-testid="mobile-nav-gallery">
              Gallery
            </button>
            <button onClick={() => scrollToSection('events')} className="block py-2 hover:text-gold-400 transition-colors w-full text-left" data-testid="mobile-nav-events">
              Events
            </button>
            <Link href="/catering-services" className={`block py-2 w-full text-left ${getNavItemClass("/catering-services")}`} data-testid="mobile-nav-catering" onClick={() => setIsMenuOpen(false)}>
              YGR Caterings
            </Link>
            <button onClick={() => scrollToSection('pricing')} className="block py-2 hover:text-gold-400 transition-colors w-full text-left" data-testid="mobile-nav-pricing">
              Pricing
            </button>
            <button onClick={() => scrollToSection('contact')} className="block py-2 hover:text-gold-400 transition-colors w-full text-left" data-testid="mobile-nav-contact">
              Contact
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
