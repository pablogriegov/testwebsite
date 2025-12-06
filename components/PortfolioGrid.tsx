
import React, { useState } from 'react';
import { PortfolioItem } from '../types';
import { Play, X, ArrowUpRight } from 'lucide-react';

// Static Data Definitions
const VIDEO_PROJECTS: PortfolioItem[] = [
  { 
    id: 'v1', 
    title: 'The Tuscan Residence', 
    category: 'video', 
    imageUrl: 'https://vumbnail.com/1120959532.jpg', 
    description: 'Albuquerque Acres',
    videoUrl: 'https://player.vimeo.com/video/1120959532?autoplay=1&title=0&byline=0&portrait=0'
  },
  { 
    id: 'v2', 
    title: 'North Valley Hacienda', 
    category: 'video', 
    imageUrl: 'https://vumbnail.com/1115566895.jpg', 
    description: 'North Valley',
    videoUrl: 'https://player.vimeo.com/video/1115566895?autoplay=1&title=0&byline=0&portrait=0'
  },
  { 
    id: 'v3', 
    title: 'Acres Contemporary', 
    category: 'video', 
    imageUrl: 'https://vumbnail.com/1057857151.jpg', 
    description: 'Albuquerque Acres',
    videoUrl: 'https://player.vimeo.com/video/1057857151?autoplay=1&title=0&byline=0&portrait=0'
  },
  { 
    id: 'v4', 
    title: 'The Artisan Estate', 
    category: 'video', 
    imageUrl: 'https://vumbnail.com/1129925798.jpg', 
    description: 'Albuquerque Acres',
    videoUrl: 'https://player.vimeo.com/video/1129925798?autoplay=1&title=0&byline=0&portrait=0'
  },
  { 
    id: 'v5', 
    title: 'Petroglyph Sanctuary', 
    category: 'video', 
    imageUrl: 'https://vumbnail.com/1094466551.jpg', 
    description: 'Petroglyph Estates',
    videoUrl: 'https://player.vimeo.com/video/1094466551?autoplay=1&title=0&byline=0&portrait=0'
  },
  { 
    id: 'v6', 
    title: 'Black Farms Modern', 
    category: 'video', 
    imageUrl: 'https://vumbnail.com/1130893573.jpg', 
    description: 'Black Farms Estates',
    videoUrl: 'https://player.vimeo.com/video/1130893573?autoplay=1&title=0&byline=0&portrait=0'
  }
];

const PHOTO_PROJECTS: PortfolioItem[] = [
  { 
    id: 'p1', 
    title: 'The Summit Estate', 
    category: 'exterior', 
    imageUrl: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=2670&auto=format&fit=crop', 
    description: 'Twilight Exterior' 
  },
  { 
    id: 'p2', 
    title: 'Summit Living', 
    category: 'interior', 
    imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2670&auto=format&fit=crop', 
    description: 'Modern Living Area' 
  },
  { 
    id: 'p3', 
    title: 'Summit Kitchen', 
    category: 'interior', 
    imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2670&auto=format&fit=crop', 
    description: 'Gourmet Kitchen' 
  },
  { 
    id: 'p4', 
    title: 'Desert Modern', 
    category: 'exterior', 
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-a479a875975c?q=80&w=2675&auto=format&fit=crop', 
    description: 'Sunset Elevation' 
  },
  { 
    id: 'p5', 
    title: 'Garden Estate', 
    category: 'interior', 
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop', 
    description: 'Green Wall Feature' 
  },
  { 
    id: 'p6', 
    title: 'Garden Kitchen', 
    category: 'interior', 
    imageUrl: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6b3?q=80&w=2670&auto=format&fit=crop', 
    description: 'Custom Cabinetry' 
  },
  { 
    id: 'p7', 
    title: 'Onyx Residence', 
    category: 'exterior', 
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2670&auto=format&fit=crop', 
    description: 'Dramatic Twilight' 
  },
  { 
    id: 'p8', 
    title: 'Onyx Spa', 
    category: 'interior', 
    imageUrl: 'https://images.unsplash.com/photo-1600566752355-35792bedcfe1?q=80&w=2670&auto=format&fit=crop', 
    description: 'Master Bath' 
  },
];

const PortfolioGrid: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const filteredPhotos = filter === 'all' 
    ? PHOTO_PROJECTS 
    : PHOTO_PROJECTS.filter(item => item.category === filter);

  const categories = ['all', 'interior', 'exterior'];

  return (
    <div className="bg-black relative selection:bg-white selection:text-black w-full overflow-hidden">
      {/* Cinematic Background Noise/Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-900/30 via-black to-black pointer-events-none" />

      {/* --- SECTION 1: ARCHITECTURE --- */}
      <div className="max-w-[1800px] mx-auto px-6 lg:px-12 py-32 lg:py-48 relative z-10">
        
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row justify-between items-end mb-24 lg:mb-32 border-b border-white/10 pb-8">
            <h2 className="font-display text-[5rem] md:text-[8rem] lg:text-[10rem] text-white uppercase tracking-tighter leading-[0.85] opacity-90">
                Archi<br/>
                <span className="text-neutral-600 transition-colors duration-500 hover:text-white">tecture</span>
            </h2>
            
            <div className="flex flex-col items-end gap-8 mt-12 lg:mt-0">
               <span className="font-mono text-xs text-neutral-500 uppercase tracking-widest text-right">
                  Selected Works<br/>
                  2024 Collection
               </span>

               {/* Filters */}
               <div className="flex space-x-8">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setFilter(cat)}
                      className={`font-sans text-[11px] uppercase tracking-[0.2em] py-2 transition-all duration-300 relative group ${
                        filter === cat ? 'text-white' : 'text-neutral-600 hover:text-white'
                      }`}
                    >
                      {cat}
                      <span className={`absolute -bottom-2 right-0 h-[1px] bg-white transform origin-right transition-all duration-500 ${
                        filter === cat ? 'w-full' : 'w-0 group-hover:w-1/2'
                      }`}></span>
                    </button>
                  ))}
               </div>
            </div>
        </div>

        {/* Photography Grid - Taller, Cleaner, More Editorial */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-24">
            {filteredPhotos.map((item, index) => (
              <div 
                key={item.id}
                className="group relative cursor-pointer flex flex-col"
              >
                {/* Image Container */}
                <div className="relative w-full aspect-[3/4] overflow-hidden bg-neutral-900 mb-8">
                    <img 
                      src={item.imageUrl} 
                      alt={item.title} 
                      loading="lazy"
                      className="w-full h-full object-cover transition-all duration-[1.2s] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105 opacity-80 group-hover:opacity-100 grayscale-[20%] group-hover:grayscale-0"
                    />
                    
                    {/* Minimal Interactive Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                    <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform -translate-y-2 group-hover:translate-y-0">
                        <ArrowUpRight className="text-white w-8 h-8 opacity-80" strokeWidth={1} />
                    </div>
                </div>

                {/* Typography - Swiss/Minimal Style */}
                <div className="flex flex-col items-start border-l-2 border-transparent group-hover:border-white pl-0 group-hover:pl-5 transition-all duration-500 ease-out">
                    <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-500 mb-2 group-hover:text-white/60 transition-colors">
                        {item.category}
                    </span>
                    <h3 className="font-display text-4xl text-white uppercase tracking-tight leading-none group-hover:tracking-normal transition-all duration-500">
                        {item.title}
                    </h3>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* --- SECTION 2: CINEMATOGRAPHY --- */}
      <div className="bg-neutral-950 border-t border-white/5 py-32 lg:py-48 relative z-10">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
            
            {/* Cinematic Section Header */}
            <div className="flex items-center gap-6 lg:gap-12 mb-24 overflow-hidden">
                <h2 className="font-display text-6xl md:text-8xl text-white uppercase tracking-tighter shrink-0">Motion</h2>
                <div className="h-[1px] w-full bg-white/10 relative">
                    <div className="absolute inset-0 bg-white/30 w-0 animate-[shimmer_2s_infinite]"></div>
                </div>
                <span className="font-mono text-xs uppercase tracking-widest shrink-0 text-neutral-500 hidden md:block">
                    Cinematography
                </span>
            </div>

            {/* Video Grid - Even & Cinematic */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
                {VIDEO_PROJECTS.map((item) => (
                    <div 
                        key={item.id}
                        onClick={() => setSelectedVideo(item.videoUrl || null)}
                        className="group relative cursor-pointer"
                    >
                        {/* Frame */}
                        <div className="relative aspect-video overflow-hidden bg-neutral-900 border border-white/5 group-hover:border-white/20 transition-colors duration-500">
                            <img 
                                src={item.imageUrl} 
                                alt={item.title} 
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105 opacity-70 group-hover:opacity-100"
                            />
                            
                            {/* Glass Play Button */}
                            <div className="absolute inset-0 flex items-center justify-center z-20">
                                <div className="group/btn relative w-24 h-24 flex items-center justify-center">
                                    <div className="absolute inset-0 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 transition-all duration-500 group-hover:scale-110 group-hover:bg-white/20"></div>
                                    <Play className="relative w-8 h-8 text-white fill-white ml-1 opacity-90" />
                                </div>
                            </div>

                            {/* Cinematic Gradient Overlay (Reveals on Hover) */}
                            <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black via-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-10">
                                <h3 className="font-display text-4xl text-white uppercase tracking-wide leading-none mb-2">
                                    {item.title}
                                </h3>
                                <div className="flex items-center gap-4">
                                     <span className="w-8 h-[1px] bg-white/50"></span>
                                     <p className="font-sans text-[10px] text-white/70 uppercase tracking-[0.2em]">
                                        {item.description}
                                     </p>
                                </div>
                            </div>

                            {/* Tech Badges */}
                            <div className="absolute top-4 left-4 z-20 flex gap-2">
                                <span className="px-2 py-1 bg-black/50 backdrop-blur text-[8px] font-mono text-white uppercase border border-white/10">4K</span>
                                <span className="px-2 py-1 bg-black/50 backdrop-blur text-[8px] font-mono text-white uppercase border border-white/10">RAW</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12 animate-in fade-in duration-300">
            <button 
                onClick={() => setSelectedVideo(null)}
                className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors z-50 p-4 group"
            >
                <X className="w-8 h-8 group-hover:rotate-90 transition-transform duration-500" strokeWidth={1} />
            </button>
            
            <div className="w-full h-auto max-h-full max-w-[1600px] aspect-video relative shadow-[0_0_50px_rgba(0,0,0,0.5)] ring-1 ring-white/10 bg-black">
                <iframe 
                    src={selectedVideo} 
                    className="w-full h-full" 
                    frameBorder="0" 
                    allow="autoplay; fullscreen; picture-in-picture" 
                    allowFullScreen
                    title="Project Video"
                ></iframe>
            </div>
        </div>
      )}
    </div>
  );
};

export default PortfolioGrid;
