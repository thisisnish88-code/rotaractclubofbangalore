import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { RotateCcw } from 'lucide-react';
import rotaractLogo from '../assets/Rotaract.png';

const Navbar: React.FC = () => {
  const location = useLocation();
  const [showGlowBox, setShowGlowBox] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  
    const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const heroHeight = window.innerHeight; // Hero section is full viewport height
      
      // Determine if we're in hero section or past it
      const inHeroSection = currentScrollY <= heroHeight * 0.8;
      const pastHero = !inHeroSection;
      
      // Glow box logic
      setShowGlowBox(pastHero);
      
      // Visibility logic
      if (inHeroSection) {
        // Always show navbar in hero section
        setIsVisible(true);
      } else {
        // Past hero section - hide/show based on scroll direction
        if (currentScrollY > lastScrollY) {
          // Scrolling down past hero - hide navbar
          setIsVisible(false);
        } else {
          // Scrolling up past hero - show navbar with glow box
          setIsVisible(true);
        }
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  return (
    <nav 
      className={`fixed top-0 w-full z-50 bg-transparent backdrop-blur-sm p-4 transition-transform duration-300 ease-in-out ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className={`navbar-glow-container ${showGlowBox ? 'show-glow' : 'hide-glow'}`}>
        <div className="mx-auto px-4 sm:px-6 py-4" style={{ paddingBlock: '10px', maxWidth: '95%' }}>
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 no-underline">
              <div className="flex items-center">
                <img 
                  src="https://i.postimg.cc/ZRn87cS5/Whats-App-Image-2025-07-31-at-23-15-07-45fd9ed7-croped.png"
                  alt="Rotaract Club of Bangalore"
                  className="h-[40px] sm:h-[50px] w-auto object-contain"
                  style={{ 
                    height: '40px',
                    width: 'auto',
                    objectFit: 'contain',
                    opacity: '1 !important',
                    display: 'block',
                    mixBlendMode: 'normal !important',
                    filter: 'none !important',
                    isolation: 'isolate'
                  }}
                  onError={(e) => {
                    console.error('Cropped logo image failed to load:', e);
                    e.currentTarget.style.display = 'none';
                  }}
                  onLoad={() => {
                    console.log('Cropped logo image loaded successfully');
                  }}
                />
              </div>
            </Link>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-4 lg:space-x-8">
              <Link 
                to="/" 
                className={`hover:text-magenta-500 transition-colors duration-300 font-medium no-underline text-sm lg:text-base ${
                  isActive('/') ? 'text-magenta-500' : 'text-white'
                }`}
                style={{ color: isActive('/') ? '#99004d' : '#ffffff' }}
              >
                Home
              </Link>
              <Link 
                to="/about" 
                className={`hover:text-magenta-500 transition-colors duration-300 font-medium no-underline text-sm lg:text-base ${
                  isActive('/about') ? 'text-magenta-500' : 'text-white'
                }`}
                style={{ color: isActive('/about') ? '#99004d' : '#ffffff' }}
              >
                About
              </Link>
              <Link 
                to="/projects" 
                className={`hover:text-magenta-500 transition-colors duration-300 font-medium no-underline text-sm lg:text-base ${
                  isActive('/projects') ? 'text-magenta-500' : 'text-white'
                }`}
                style={{ color: isActive('/projects') ? '#99004d' : '#ffffff' }}
              >
                Projects
              </Link>
              <Link 
                to="/events" 
                className={`hover:text-magenta-500 transition-colors duration-300 font-medium no-underline text-sm lg:text-base ${
                  isActive('/events') ? 'text-magenta-500' : 'text-white'
                }`}
                style={{ color: isActive('/events') ? '#99004d' : '#ffffff' }}
              >
                Events
              </Link>
              <Link 
                to="/newsletter" 
                className={`hover:text-magenta-500 transition-colors duration-300 font-medium no-underline text-sm lg:text-base ${
                  isActive('/newsletter') ? 'text-magenta-500' : 'text-white'
                }`}
                style={{ color: isActive('/newsletter') ? '#99004d' : '#ffffff' }}
              >
                Newsletter
              </Link>
              <a 
                href="https://temp.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-magenta-500 transition-colors duration-300 font-medium no-underline text-white text-sm lg:text-base"
                style={{ color: '#ffffff' }}
              >
                Donate
              </a>
            
              {/* Join Us Button */}
              <Link to="/join" className="btn-primary navbar-join-btn no-underline text-sm lg:text-base px-4 lg:px-6">
                Join Us
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-2">
              <Link to="/join" className="btn-primary text-xs px-3 py-2 no-underline">
                Join
              </Link>
              <button 
                className="text-white"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMenuOpen && (
          <div 
            className="md:hidden w-full overflow-hidden transition-all duration-300"
            style={{ background: 'rgba(0,0,0,0.95)' }}
          >
            <div className="flex flex-col py-4">
              <Link to="/" className="text-white px-6 py-3 block text-base no-underline border-b border-white/5" onClick={closeMenu}>Home</Link>
              <Link to="/about" className="text-white px-6 py-3 block text-base no-underline border-b border-white/5" onClick={closeMenu}>About</Link>
              <Link to="/projects" className="text-white px-6 py-3 block text-base no-underline border-b border-white/5" onClick={closeMenu}>Projects</Link>
              <Link to="/events" className="text-white px-6 py-3 block text-base no-underline border-b border-white/5" onClick={closeMenu}>Events</Link>
              <Link to="/newsletter" className="text-white px-6 py-3 block text-base no-underline border-b border-white/5" onClick={closeMenu}>Newsletter</Link>
              <a href="https://temp.com" target="_blank" rel="noopener noreferrer" className="text-white px-6 py-3 block text-base no-underline" onClick={closeMenu}>Donate</a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;