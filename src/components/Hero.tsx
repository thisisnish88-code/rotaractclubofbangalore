import React from 'react';
import { ArrowRight, Sparkles, ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToNext = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative">
      <div className="container mx-auto px-6 text-center">
        {/* Content Container */}
        <div className="space-y-12 fade-in-up">
          {/* Top Tagline */}
          <div className="space-y-4">
            <p className="text-lg font-medium tracking-wide uppercase" 
               style={{ color: '#99004d', letterSpacing: '0.2em' }}>
              The Rise That Unites
            </p>
          </div>

          {/* Main Heading */}
          <div className="space-y-8">
            <h1 className="text-2xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl leading-tight uppercase text-center"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              <span className="text-white" style={{ fontWeight: '500', fontSize: '1.1em' }}>ROTARACT CLUB OF </span>
              <span style={{ 
                background: 'linear-gradient(135deg, #99004d 0%, #6b1d4a 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontWeight: '600', 
                letterSpacing: '0.05em',
                fontSize: '1.1em'
              }}>BANGALORE</span>
            </h1>
            
            {/* Subheading with Animation */}
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-light text-gray-300 tracking-wide px-4 flex items-center justify-center gap-3">
              <span className="text-white font-medium">TEAM</span>
              <span className="inline-block overflow-hidden h-8 sm:h-10 md:h-12 lg:h-16 align-middle">
                <span className="block animate-slide-words">
                  <span className="block h-8 sm:h-10 md:h-12 lg:h-16 flex items-center">UTTISHTHA</span>
                  <span className="block h-8 sm:h-10 md:h-12 lg:h-16 flex items-center">ಉತ್ತಿಷ್ಠ</span>
                </span>
              </span>
            </h2>

          {/* Description */}
          <div className="max-w-2xl mx-auto mt-8">
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-400 leading-relaxed font-light text-center px-4 sm:px-6 md:px-8">
              <span className="block w-full text-center mb-2">
                Because in the one where you change the world -
              </span>
              <span className="block w-full text-center">
                <span style={{ 
                  background: 'linear-gradient(135deg, #99004d 0%, #6b1d4a 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  fontWeight: '600'
                }}>YOU</span> are the <span style={{ 
                  background: 'linear-gradient(135deg, #99004d 0%, #6b1d4a 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  fontWeight: '600'
                }}>MAIN</span> Character.
              </span>
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-6 justify-center items-center pt-12 px-4">
            <a 
              href="/projects" 
              className="btn-primary flex items-center justify-center space-x-3 text-lg px-8 py-4 w-full sm:w-auto sm:min-w-[200px] no-underline"
            >
              <span>Explore Our Work</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};

export default Hero;