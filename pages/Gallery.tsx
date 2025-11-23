import React from 'react';

const IMAGES = [
  'https://images.unsplash.com/photo-1599351431202-1e0f0137d9c8?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1503951914875-452162b7f304?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1593702295094-aea8c5c13586?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1512690459411-b9245aed8ad6?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=800&auto=format&fit=crop',
];

const Gallery = () => {
  return (
    <div className="pb-20">
      <div className="bg-dark-800 py-20 px-4 mb-12">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-4">Gallery</h1>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            A showcase of our finest work. 
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {IMAGES.map((src, index) => (
            <div key={index} className="group relative aspect-square overflow-hidden cursor-pointer">
              <img 
                src={src} 
                alt={`Gallery ${index + 1}`} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                 <div className="border border-white/30 p-4">
                    <span className="text-white font-serif italic text-lg">View Style</span>
                 </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-20 bg-zinc-900 border border-white/5 p-8 md:p-12">
           <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1">
                 <h2 className="text-3xl font-serif text-white mb-4">Transformation</h2>
                 <p className="text-zinc-400 mb-6">See the difference a professional cut makes. Slide to compare before and after looks.</p>
                 <div className="flex gap-8 text-sm uppercase tracking-widest text-gold-500">
                    <span>Before</span>
                    <span>After</span>
                 </div>
              </div>
              <div className="flex-1 relative h-64 w-full">
                 <div className="absolute inset-0 flex">
                    <img src="https://images.unsplash.com/photo-1517832207067-4db24a2ae47b?q=80&w=600&auto=format&fit=crop" className="w-1/2 h-full object-cover border-r border-white" alt="Before" />
                    <img src="https://images.unsplash.com/photo-1520338661084-680395057c93?q=80&w=600&auto=format&fit=crop" className="w-1/2 h-full object-cover" alt="After" />
                 </div>
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-lg">
                    <div className="w-2 h-2 bg-black rounded-full"></div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;