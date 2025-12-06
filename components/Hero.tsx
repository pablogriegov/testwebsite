
import React from 'react';
import { ArrowDown } from 'lucide-react';

interface HeroProps {
  onCtaClick: () => void;
  onBookClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick, onBookClick }) => {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[177.77vh] min-w-full min-h-[56.25vw] h-full">
            <iframe 
                src="https://player.vimeo.com/video/1000622721?background=1&autoplay=1&loop=1&byline=0&title=0&muted=1" 
                className="w-full h-full pointer-events-none opacity-60"
                allow="autoplay; fullscreen; picture-in-picture" 
                title="Hero Video"
            ></iframe>
        </div>
        {/* Cinematic Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30 z-10"></div>
        <div className="absolute inset-0 bg-black/20 z-10"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 w-full max-w-[1800px] mx-auto px-6 lg:px-12 flex flex-col justify-center h-full">
        <div className="flex flex-col items-center justify-center text-center">
            
            {/* Location Tag */}
            <div className="mb-8 lg:mb-12 opacity-0 animate-[fadeIn_1.5s_ease-out_0.5s_forwards]">
                <span className="font-sans text-white/70 text-[10px] tracking-[0.4em] uppercase border-b border-white/20 pb-2">
                    New Mexico, USA
                </span>
            </div>
            
            {/* Main Title - Redefined */}
            <h1 className="flex flex-col items-center font-display text-white uppercase tracking-tighter opacity-0 animate-[slideUp_1s_ease-out_0.2s_forwards] mix-blend-overlay">
                <span className="text-xl md:text-4xl lg:text-5xl font-light tracking-[0.2em] mb-4 md:mb-6 text-white/90">
                    Real Estate Media
                </span>
                <span className="text-5xl md:text-8xl lg:text-9xl font-medium leading-none">
                    Redefined
                </span>
            </h1>
            
            {/* Subtext */}
            <div className="mt-8 lg:mt-12 opacity-0 animate-[fadeIn_1.5s_ease-out_1s_forwards] max-w-xl mx-auto px-4">
                <p className="font-sans text-white/80 text-xs md:text-base leading-relaxed font-light tracking-wide">
                    Elevating property marketing through cinematic storytelling and architectural precision.
                </p>
                
                <div className="mt-8 lg:mt-12 flex flex-col md:flex-row items-center justify-center gap-4 lg:gap-6">
                  <button 
                    onClick={onBookClick}
                    className="group relative px-8 py-3 lg:px-10 lg:py-4 bg-white hover:bg-gray-200 transition-all duration-300 min-w-[180px]"
                  >
                    <span className="relative z-10 font-sans text-[10px] lg:text-[11px] font-bold text-black uppercase tracking-[0.2em]">
                      Book Now
                    </span>
                  </button>

                  <button 
                    onClick={onCtaClick}
                    className="group relative px-8 py-3 lg:px-10 lg:py-4 bg-transparent border border-white hover:bg-white/10 transition-all duration-300 min-w-[180px]"
                  >
                    <span className="relative z-10 font-sans text-[10px] lg:text-[11px] font-bold text-white uppercase tracking-[0.2em]">
                      View Portfolio
                    </span>
                  </button>
                </div>
            </div>

            {/* Stats Bar */}
            <div className="mt-16 lg:mt-24 flex justify-center opacity-0 animate-[fadeIn_1.5s_ease-out_1.5s_forwards] border-t border-white/10 pt-8 md:pt-0 md:border-t-0">
                <div className="flex flex-col items-center">
                    <span className="font-display text-3xl lg:text-5xl text-white font-light mb-2">$5 Billion+</span>
                    <span className="font-sans text-[10px] text-white/60 uppercase tracking-[0.3em]">Real Estate Value Shot</span>
                </div>
            </div>

        </div>
      </div>

      {/* Minimal Scroll Indicator */}
      <div className="absolute bottom-8 lg:bottom-12 left-1/2 transform -translate-x-1/2 z-20 opacity-0 animate-[fadeIn_1s_ease-out_2s_forwards]">
         <div className="flex flex-col items-center animate-bounce duration-[2000ms]">
            <span className="font-sans text-[9px] text-white/40 uppercase tracking-[0.3em] mb-2">Scroll</span>
            <ArrowDown className="h-4 w-4 text-white/40" />
         </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(40px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default Hero;
