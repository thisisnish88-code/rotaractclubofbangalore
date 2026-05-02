import React from 'react';
import { RotateCcw, Instagram, Linkedin, Facebook } from 'lucide-react';

// X (Twitter) Icon Component
const XIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const Footer: React.FC = () => {
  return (
    <footer className="w-full px-8 py-12" 
            style={{ 
              marginTop: '80px',
              background: 'linear-gradient(to right, #0e0e0e 0%, #1a1a1a 100%)'
            }}>
      <div className="w-full max-w-none">
        {/* Main Footer Content - Full Width Left-Right Layout */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-8 px-2 sm:px-4">
          {/* Logo & Description */}
          <div className="space-y-4 max-w-sm">
            <div className="flex items-center space-x-3">
              <img 
                src="https://i.postimg.cc/ZRn87cS5/Whats-App-Image-2025-07-31-at-23-15-07-45fd9ed7-croped.png"
                alt="Rotaract Club of Bangalore"
                className="w-auto h-12 sm:h-16 object-contain brightness-100 contrast-125"
                style={{ 
                  width: 'auto',
                  height: '48px',
                  objectFit: 'contain',
                  opacity: '1 !important',
                  display: 'block',
                  mixBlendMode: 'normal !important',
                  filter: 'brightness(1) contrast(1.25) !important',
                  isolation: 'isolate',
                  backgroundColor: 'transparent'
                }}
                onError={(e) => {
                  console.error('Footer logo image failed to load:', e);
                  e.currentTarget.style.display = 'none';
                }}
                onLoad={() => {
                  console.log('Footer logo image loaded successfully');
                }}
              />
            </div>
            <p className="leading-relaxed max-w-sm text-xs sm:text-sm text-gray-300">
              Because in the one where you change the world        - YOU are the MAIN Character.
            </p>
          </div>

          {/* Social Icons & Join Us - Right Side */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 w-full lg:w-auto">
            {/* Social Icons */}
            <div className="flex flex-wrap gap-3 sm:space-x-4">
              <a href="https://www.instagram.com/rotaractclubofbangalore?igsh=aTh4czY4c3lzZTF5" target="_blank" rel="noopener noreferrer" className="social-icon">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="social-icon" title="Coming Soon">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="social-icon" title="Coming Soon">
                <XIcon className="w-5 h-5" />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="social-icon" title="Coming Soon">
                <Facebook className="w-5 h-5" />
              </a>
            </div>

            {/* Join Us Button */}
            <div className="flex-shrink-0 w-full sm:w-auto">
              <a href="/join" className="btn-primary px-4 sm:px-6 py-2 text-xs sm:text-sm no-underline w-full sm:w-auto text-center">
                Join Us
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#99004d]/20 pt-4 sm:pt-6 mt-4 sm:mt-6 px-2 sm:px-4">
          <div className="text-center space-y-2">
            <p className="text-xs sm:text-xs text-gray-300 opacity-60">
              © 2026 Rotaract Club of Bangalore. All rights reserved.
            </p>
            <p className="text-xs sm:text-xs text-gray-300 opacity-60">
              Built with ❤️ by <span className="text-magenta-400" style={{ color: '#99004d' }}>Team Uttishtha</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;