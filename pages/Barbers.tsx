import React from 'react';
import { Link } from 'react-router-dom';
import { BARBERS } from '../constants';
import { Instagram, Twitter } from 'lucide-react';

const Barbers = () => {
  return (
    <div className="pb-20">
      <div className="bg-dark-800 py-20 px-4 mb-12">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-4">The Team</h1>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Meet the master craftsmen behind the chair. Each barber brings years of experience and their own unique style.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {BARBERS.map((barber) => (
            <div key={barber.id} className="group bg-dark-900 border border-white/5 overflow-hidden">
              <div className="aspect-[3/4] overflow-hidden relative">
                <img 
                  src={barber.image} 
                  alt={barber.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                   <div className="flex gap-4">
                      <a href="#" className="bg-white/10 hover:bg-gold-500 hover:text-dark-900 text-white p-2 rounded-full transition-colors"><Instagram size={20}/></a>
                      <a href="#" className="bg-white/10 hover:bg-gold-500 hover:text-dark-900 text-white p-2 rounded-full transition-colors"><Twitter size={20}/></a>
                   </div>
                </div>
              </div>
              <div className="p-8 text-center">
                <h3 className="text-2xl font-serif text-white font-bold mb-1">{barber.name}</h3>
                <p className="text-gold-500 text-sm uppercase tracking-wider mb-4">{barber.role}</p>
                <p className="text-zinc-400 text-sm mb-6 leading-relaxed min-h-[60px]">
                  {barber.bio}
                </p>
                
                <div className="mb-6 flex flex-wrap justify-center gap-2">
                   {barber.specialties.map(spec => (
                     <span key={spec} className="text-[10px] bg-dark-800 text-zinc-300 px-2 py-1 uppercase tracking-wide border border-white/5">{spec}</span>
                   ))}
                </div>

                <Link 
                  to={`/booking?barberId=${barber.id}`}
                  className="inline-block border-b border-gold-500 text-gold-500 pb-1 text-sm font-bold uppercase tracking-widest hover:text-white hover:border-white transition-colors"
                >
                  Book Appointment
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Barbers;