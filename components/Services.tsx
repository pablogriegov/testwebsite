
import React, { useState } from 'react';
import { ArrowUpRight, Check, Star, Award } from 'lucide-react';

// --- TYPES ---

interface ServicePackage {
  id: string;
  title: string;
  subtitle: string;
  basePrice: number;
  features: string[];
  badge?: string;
  badgeColor?: 'black' | 'stone'; // black = black bg, white text; stone = stone bg, black text
}

// --- DATA ---

const SIZE_INCREMENTS = [
  { label: 'Up to 1,500', extraCost: 0 },
  { label: '1,501 - 2,500', extraCost: 40 },
  { label: '2,501 - 3,500', extraCost: 80 },
  { label: '3,501 - 4,500', extraCost: 120 },
  { label: '4,501 - 5,500', extraCost: 160 },
  { label: '5,501 - 6,500', extraCost: 200 },
  { label: '6,501 - 7,500', extraCost: 240 },
  { label: '7,501 - 8,500', extraCost: 280 },
  { label: '8,501 - 10,000', extraCost: 320 },
];

const PACKAGES: ServicePackage[] = [
  {
    id: 'photos',
    title: 'Photography',
    subtitle: 'Standard Listing Photos',
    basePrice: 125,
    badgeColor: undefined,
    features: [
      'Interior & Exterior Photos',
      'Blue Sky Replacement',
      'Print & MLS Quality',
      'Marketing Kit'
    ]
  },
  {
    id: 'photos-floorplan',
    title: 'Photos + Floor Plan',
    subtitle: 'Photos & Schematic',
    basePrice: 150,
    badgeColor: undefined,
    features: [
      'Interior & Exterior Photos',
      'LiDAR Floor Plan',
      'Blue Sky Replacement',
      'Print & MLS Quality',
      'Marketing Kit'
    ]
  },
  {
    id: 'virtual-tour',
    title: 'Virtual Tour Package',
    subtitle: 'Photos + Zillow 3D Tour',
    basePrice: 225,
    badge: 'Most Popular',
    badgeColor: 'black',
    features: [
      'Interior & Exterior Photos',
      'Zillow 3D Tour',
      'LiDAR Floor Plan',
      'Dedicated Property Website',
      'Blue Sky Replacement',
      'Marketing Kit'
    ]
  },
  {
    id: 'social-media',
    title: 'Social Media Package',
    subtitle: 'Photos + Vertical Video',
    basePrice: 349,
    badge: 'Best Value',
    badgeColor: 'stone',
    features: [
      'Interior & Exterior Photos',
      'Social Media Highlight Reel',
      'Zillow 3D Tour',
      'LiDAR Floor Plan',
      'Dedicated Property Website',
      'Blue Sky Replacement',
      'Marketing Kit'
    ]
  },
  {
    id: 'standalone-video',
    title: 'Cinematic Video',
    subtitle: 'Video Only (No Photos)',
    basePrice: 275,
    badgeColor: undefined,
    features: [
      'Cinematic Property Film (Horizontal)',
      'Professional Color Grading'
    ]
  },
  {
    id: 'cinematic',
    title: 'The Works',
    subtitle: 'Photo, Video, Drone & 3D',
    basePrice: 599,
    badge: 'Everything Included',
    badgeColor: 'black',
    features: [
      'Interior & Exterior Photos',
      'Cinematic Property Film (Horizontal)',
      'Social Media Highlight Reel (Vertical)',
      '5-7 Aerial Drone Photos',
      'Zillow 3D Tour',
      'LiDAR Floor Plan',
      'Dedicated Property Website',
      'Blue Sky Replacement',
      'Marketing Kit'
    ]
  }
];

const Services: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number>(1); // Default to 1501-2500 range
  const currentSize = SIZE_INCREMENTS[selectedIndex];

  // Helper to get price for current size
  const getPrice = (basePrice: number) => {
    return basePrice + currentSize.extraCost;
  };

  return (
    <div className="bg-[#F5F5F4] text-[#1a1a1a] py-20 lg:py-32 px-6 lg:px-12 border-t border-black/5">
      
      {/* HEADER */}
      <div className="max-w-[1400px] mx-auto mb-12 lg:mb-20 flex flex-col items-center text-center">
        <h2 className="font-display text-4xl md:text-5xl lg:text-7xl uppercase tracking-tighter mb-4 lg:mb-6 text-black">
          Packages & Pricing
        </h2>
        <p className="font-sans text-[10px] md:text-sm text-gray-600 uppercase tracking-widest max-w-xl leading-relaxed">
          Select your property size below to update pricing.
        </p>
      </div>

      {/* --- SIZE SLIDER (Sticky) --- */}
      <div className="sticky top-20 lg:top-24 z-30 bg-[#F5F5F4]/95 backdrop-blur-md border-y border-black/5 mb-12 lg:mb-16 shadow-sm -mx-6 lg:-mx-12 px-6 lg:px-12 py-8">
        <div className="max-w-3xl mx-auto">
            <div className="flex flex-col items-center">
                
                {/* Visual Label */}
                <div className="flex flex-col items-center gap-1 mb-8 animate-in fade-in duration-300">
                     <span className="font-sans text-[9px] text-gray-400 uppercase tracking-widest font-bold">Property Size</span>
                     <h3 className="font-display text-4xl md:text-5xl text-black leading-none">
                        {currentSize.label} <span className="text-xl md:text-2xl text-gray-400 font-sans font-light">sq ft</span>
                     </h3>
                </div>

                {/* Slider Input */}
                <div className="w-full relative h-8 flex items-center group">
                    {/* Custom Track Background */}
                    <div className="absolute w-full h-1 bg-gray-300 rounded-full overflow-hidden">
                        <div 
                            className="h-full bg-black transition-all duration-150 ease-out" 
                            style={{ width: `${(selectedIndex / (SIZE_INCREMENTS.length - 1)) * 100}%` }}
                        ></div>
                    </div>

                    {/* Tick Marks */}
                    <div className="absolute w-full flex justify-between px-[10px] pointer-events-none">
                        {SIZE_INCREMENTS.map((_, idx) => (
                             <div 
                                key={idx} 
                                className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${idx <= selectedIndex ? 'bg-black' : 'bg-gray-400'}`}
                             ></div>
                        ))}
                    </div>
                    
                    {/* Range Input */}
                    <input 
                        id="size-slider"
                        type="range" 
                        min="0" 
                        max={SIZE_INCREMENTS.length - 1} 
                        step="1"
                        value={selectedIndex}
                        onChange={(e) => setSelectedIndex(parseInt(e.target.value))}
                        className="w-full absolute inset-0 h-full opacity-0 cursor-pointer"
                        aria-label="Select property size"
                    />

                    {/* Custom Thumb (Visual only, follows hidden input) */}
                    <div 
                        className="absolute h-6 w-6 bg-black rounded-full border-[3px] border-white shadow-lg pointer-events-none transition-all duration-150 ease-out group-hover:scale-110"
                        style={{ 
                            left: `calc(${(selectedIndex / (SIZE_INCREMENTS.length - 1)) * 100}% - 12px)`
                        }}
                    ></div>
                </div>
                
                <div className="flex justify-between w-full mt-4 px-1">
                     <span className="text-[9px] text-gray-400 uppercase tracking-widest font-medium">Small</span>
                     <span className="text-[9px] text-gray-400 uppercase tracking-widest font-medium">Large Estate</span>
                </div>
            </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto">
        
        {/* --- PACKAGES GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 justify-center">
            {PACKAGES.map((pkg) => {
                const isBlackBadge = pkg.badgeColor === 'black';
                
                return (
                <div 
                    key={pkg.id} 
                    className={`
                        relative flex flex-col p-6 lg:p-8 transition-all duration-300 group
                        bg-white hover:shadow-2xl border border-black/5
                        ${pkg.badge ? 'ring-1 ring-black/10 shadow-xl scale-[1.02] z-10' : ''}
                    `}
                >
                    {pkg.badge && (
                        <div className={`
                            absolute top-0 right-0 px-4 py-1.5 text-[9px] uppercase tracking-[0.2em] font-bold flex items-center gap-1
                            ${isBlackBadge ? 'bg-black text-white' : 'bg-[#E5E5E5] text-black'}
                        `}>
                            {pkg.id === 'virtual-tour' ? <Star className="w-3 h-3" /> : <Award className="w-3 h-3" />}
                            <span>{pkg.badge}</span>
                        </div>
                    )}

                    <div className="mb-8 lg:mb-10 text-center pt-4">
                        <h3 className="font-display text-2xl lg:text-3xl uppercase tracking-wide mb-2 h-auto lg:h-16 flex items-center justify-center">{pkg.title}</h3>
                        <p className="font-sans text-[10px] text-gray-500 uppercase tracking-widest mb-6 lg:mb-8 border-b border-black/5 pb-6">{pkg.subtitle}</p>
                        <div className="flex items-baseline justify-center gap-1 animate-in fade-in duration-300">
                            <span className="text-xl lg:text-2xl font-light align-top mt-2">$</span>
                            <span className="font-display text-6xl lg:text-7xl text-black tracking-tight">{getPrice(pkg.basePrice)}</span>
                        </div>
                        <p className="font-sans text-[9px] text-gray-400 mt-3 uppercase tracking-wide">
                             {currentSize.label} Sq Ft
                        </p>
                    </div>

                    <div className="flex-grow mb-8 lg:mb-10">
                        <ul className="space-y-4">
                            {pkg.features.map((feature, i) => (
                                <li key={i} className="flex items-start text-xs font-sans font-light text-gray-800 border-b border-black/5 pb-2 last:border-0">
                                    <Check className="w-3 h-3 mr-3 text-black flex-shrink-0 mt-0.5" />
                                    <span className="leading-relaxed uppercase tracking-wide">{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <a 
                        href={`mailto:paul@paulgriegophoto.com?subject=Booking Request: ${pkg.title} (${currentSize.label} sq ft)`}
                        className={`
                            w-full py-4 lg:py-5 flex items-center justify-center gap-3 transition-all uppercase text-[10px] tracking-[0.25em] font-bold
                            ${pkg.id === 'cinematic' 
                                ? 'bg-black text-white hover:bg-gray-800' 
                                : 'border border-black text-black hover:bg-black hover:text-white'}
                        `}
                    >
                        <span>Select Package</span>
                        <ArrowUpRight className="w-3 h-3" />
                    </a>
                </div>
            )})}
        </div>
        
        {/* --- SERVICE AREAS --- */}
        <div className="max-w-[1000px] mx-auto mt-20 lg:mt-32 pt-12 lg:pt-20 border-t border-black/5">
            <div className="flex flex-col items-center text-center">
                <h3 className="font-display text-3xl uppercase tracking-wide mb-10">Service Coverage</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 w-full">
                    {/* Primary */}
                    <div className="flex flex-col items-center">
                         <div className="w-12 h-[1px] bg-black mb-6"></div>
                         <span className="font-sans text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-3">
                            Standard Service Area
                         </span>
                         <p className="font-display text-xl lg:text-2xl uppercase tracking-wide leading-relaxed text-black/80">
                            Albuquerque<br/>Rio Rancho<br/>Los Lunas<br/>Belen
                         </p>
                         <span className="mt-4 inline-block px-3 py-1 bg-black/5 text-[9px] font-sans uppercase tracking-widest rounded-full text-black/60 font-medium">
                            No Travel Fee
                         </span>
                    </div>

                    {/* Extended */}
                    <div className="flex flex-col items-center">
                         <div className="w-12 h-[1px] bg-black mb-6"></div>
                         <span className="font-sans text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-3">
                            Extended Coverage
                         </span>
                         <p className="font-display text-xl lg:text-2xl uppercase tracking-wide leading-relaxed text-black/80">
                            Santa Fe
                         </p>
                         <span className="mt-4 inline-block px-3 py-1 bg-black text-white text-[9px] font-sans uppercase tracking-widest rounded-full">
                            $35 Travel Fee
                         </span>
                    </div>
                </div>

                {/* --- COOL MAP SECTION --- */}
                <div className="w-full max-w-[800px] mt-20 relative">
                     <div className="aspect-[4/5] md:aspect-[16/9] bg-white rounded-xl overflow-hidden shadow-sm border border-black/5 relative">
                        {/* Subtle Grid Background */}
                        <div className="absolute inset-0" 
                             style={{ 
                                 backgroundImage: 'linear-gradient(#00000008 1px, transparent 1px), linear-gradient(90deg, #00000008 1px, transparent 1px)', 
                                 backgroundSize: '40px 40px' 
                             }}>
                        </div>
                        
                        <div className="absolute inset-0 flex items-center justify-center p-8 md:p-12">
                            <svg viewBox="0 0 400 450" className="w-full h-full drop-shadow-xl select-none">
                                {/* NM State Outline - Stylized Geometric */}
                                <path 
                                    d="M 50 20 L 350 20 L 350 380 L 120 380 L 120 430 L 50 430 Z" 
                                    fill="#F5F5F4" 
                                    stroke="#000000" 
                                    strokeWidth="1.5"
                                    strokeOpacity="0.1"
                                />

                                {/* --- STANDARD ZONE (ABQ Area) --- */}
                                {/* Visual blob coverage */}
                                <ellipse cx="170" cy="195" rx="40" ry="50" fill="currentColor" className="text-black/5" />
                                
                                <g className="group">
                                    {/* Rio Rancho */}
                                    <circle cx="168" cy="165" r="3" fill="black" />
                                    <text x="155" y="168" textAnchor="end" className="font-sans text-[8px] uppercase tracking-widest fill-black/60 font-medium">Rio Rancho</text>
                                    <line x1="168" y1="165" x2="158" y2="168" stroke="black" strokeWidth="0.5" strokeOpacity="0.2" />
                                    
                                    {/* ABQ */}
                                    <circle cx="170" cy="180" r="4" fill="black" />
                                    <text x="155" y="183" textAnchor="end" className="font-display text-[10px] uppercase tracking-widest font-bold fill-black">Albuquerque</text>
                                    <line x1="170" y1="180" x2="158" y2="183" stroke="black" strokeWidth="0.5" strokeOpacity="0.2" />
                                    
                                    {/* Los Lunas */}
                                    <circle cx="172" cy="205" r="3" fill="black" />
                                    <text x="158" y="208" textAnchor="end" className="font-sans text-[8px] uppercase tracking-widest fill-black/60 font-medium">Los Lunas</text>
                                    <line x1="172" y1="205" x2="161" y2="208" stroke="black" strokeWidth="0.5" strokeOpacity="0.2" />
                                    
                                    {/* Belen */}
                                    <circle cx="174" cy="220" r="3" fill="black" />
                                    <text x="160" y="223" textAnchor="end" className="font-sans text-[8px] uppercase tracking-widest fill-black/60 font-medium">Belen</text>
                                    <line x1="174" y1="220" x2="163" y2="223" stroke="black" strokeWidth="0.5" strokeOpacity="0.2" />
                                </g>

                                {/* --- EXTENDED ZONE (Santa Fe) --- */}
                                {/* Dashed radius for extended */}
                                <circle cx="210" cy="140" r="25" fill="#ef4444" fillOpacity="0.05" stroke="#ef4444" strokeWidth="0.5" strokeDasharray="4 2" />
                                
                                {/* Santa Fe */}
                                <circle cx="210" cy="140" r="4" fill="#ef4444" />
                                <text x="225" y="143" textAnchor="start" className="font-display text-[10px] uppercase tracking-widest font-bold fill-red-600">Santa Fe</text>
                                <line x1="210" y1="140" x2="222" y2="143" stroke="#ef4444" strokeWidth="0.5" strokeOpacity="0.4" />
                            </svg>
                        </div>

                         {/* Legend */}
                        <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur border border-black/5 p-4 rounded shadow-sm">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="w-3 h-3 rounded-full bg-black/10 border border-black/20"></div>
                                <span className="text-[9px] uppercase tracking-widest text-gray-500">Standard Area</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 rounded-full bg-red-500/10 border border-red-500/50 dashed-border"></div>
                                <span className="text-[9px] uppercase tracking-widest text-red-500">Extended (+ Travel)</span>
                            </div>
                        </div>
                     </div>
                </div>

                <p className="mt-16 font-sans text-[10px] text-gray-400 uppercase tracking-widest">
                    * Travel fees apply for locations beyond these specific zones.
                </p>
            </div>
       </div>

        <div className="mt-16 text-center">
             <a 
                href="mailto:paul@paulgriegophoto.com?subject=General Inquiry"
                className="inline-block mt-6 lg:mt-8 text-xs font-sans uppercase tracking-[0.2em] border-b border-black pb-1 hover:text-gray-600 transition-colors"
             >
                Contact for Custom Quote
             </a>
        </div>

      </div>
    </div>
  );
};

export default Services;
