
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="bg-[#F5F5F4] text-[#1a1a1a] min-h-screen pt-32 pb-20 px-6 lg:px-12">
      <div className="max-w-[1600px] mx-auto">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16 lg:mb-24">
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl uppercase tracking-tighter mb-4 text-black">
                The Artist
            </h1>
            <div className="h-[1px] w-24 bg-black/10"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
            
            {/* Image Section */}
            <div className="lg:col-span-5 order-2 lg:order-1">
                <div className="relative aspect-[3/4] overflow-hidden bg-gray-200">
                    <img 
                        src="https://images.unsplash.com/photo-1554048612-387768052bf7?q=80&w=2535&auto=format&fit=crop" 
                        alt="Paul Griego" 
                        loading="lazy"
                        className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-1000"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/50 to-transparent">
                        <span className="font-display text-white text-2xl uppercase tracking-wide">Paul Griego</span>
                    </div>
                </div>
                
                <div className="mt-8 flex justify-between items-center border-t border-black/10 pt-4">
                     <span className="font-sans text-[10px] uppercase tracking-widest text-gray-500">Based in New Mexico</span>
                     <span className="font-sans text-[10px] uppercase tracking-widest text-gray-500">Est. 2015</span>
                </div>
            </div>

            {/* Text Section */}
            <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center h-full pt-8 lg:pt-20">
                <h3 className="font-display text-3xl md:text-4xl lg:text-5xl uppercase leading-tight mb-8">
                    Capturing over <span className="underline decoration-1 underline-offset-4 decoration-black/30">$5 Billion</span> in Real Estate Value.
                </h3>
                
                <div className="space-y-6 lg:space-y-8 font-sans font-light text-sm md:text-base leading-relaxed text-gray-700 max-w-2xl">
                    <p>
                        In the world of luxury real estate, perception is reality. The first impression a property makes doesn't happen at the front door—it happens on a screen. My mission is to control that narrative, ensuring every listing commands the attention and value it deserves.
                    </p>
                    <p>
                        With a portfolio spanning thousands of properties, I don't just document spaces; I curate atmospheres. My approach blends architectural precision with cinematic storytelling, transforming brick and mortar into a lifestyle that buyers aspire to possess.
                    </p>
                    <p>
                        I understand that for agents and developers, photography isn't an expense—it's an investment in your brand's reputation. Whether it's a modern masterpiece in the foothills or a historic estate in the North Valley, I bring a refined eye and technical mastery to every shoot.
                    </p>
                </div>

                <div className="mt-12 lg:mt-16">
                    <h4 className="font-sans text-[10px] uppercase tracking-[0.2em] font-bold mb-6 text-gray-400">Trusted By</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-50 grayscale">
                        {/* Placeholder Logos - Text for now */}
                        <div className="h-12 border border-black/10 flex items-center justify-center font-display uppercase tracking-wider text-sm">Sotheby's</div>
                        <div className="h-12 border border-black/10 flex items-center justify-center font-display uppercase tracking-wider text-sm">Coldwell</div>
                        <div className="h-12 border border-black/10 flex items-center justify-center font-display uppercase tracking-wider text-sm">Keller Williams</div>
                        <div className="h-12 border border-black/10 flex items-center justify-center font-display uppercase tracking-wider text-sm">Remax</div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default About;