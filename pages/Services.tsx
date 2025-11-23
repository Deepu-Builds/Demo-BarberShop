import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../constants';
import { Clock, Check } from 'lucide-react';

const Services = () => {
  return (
    <div className="pb-20">
      <div className="bg-dark-800 py-20 px-4 mb-12">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-4">Our Services</h1>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            From classic cuts to hot towel shaves, we offer a full range of grooming services designed to make you look and feel your best.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {SERVICES.map((service) => (
            <div key={service.id} className="flex flex-col sm:flex-row bg-dark-900 border border-white/5 hover:border-gold-500/30 transition-colors group overflow-hidden">
              <div className="w-full sm:w-2/5 h-64 sm:h-auto relative">
                <img 
                  src={service.image} 
                  alt={service.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-serif text-white font-bold">{service.name}</h3>
                    <span className="text-gold-500 font-bold text-xl">${service.price}</span>
                  </div>
                  <div className="flex items-center gap-2 text-zinc-500 text-sm mb-4">
                    <Clock size={14} /> <span>{service.duration} minutes</span>
                  </div>
                  <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
                    {service.description}
                  </p>
                </div>
                
                <Link 
                  to={`/booking?serviceId=${service.id}`}
                  className="inline-block text-center w-full bg-white/5 hover:bg-gold-500 hover:text-dark-900 text-white border border-white/10 hover:border-transparent py-3 font-medium uppercase text-sm tracking-wider transition-all"
                >
                  Book Service
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Packages Section */}
        <div className="mt-24">
          <h2 className="text-3xl font-serif text-white text-center mb-12">Membership & Packages</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {/* Bronze */}
             <div className="bg-dark-800 p-8 border border-white/10 text-center">
                <h3 className="text-gold-500 font-bold uppercase tracking-widest mb-2">Essential</h3>
                <div className="text-4xl font-serif text-white mb-6">$60<span className="text-base font-sans text-zinc-500">/mo</span></div>
                <ul className="text-left space-y-4 mb-8 text-zinc-400 text-sm">
                  <li className="flex items-center gap-3"><Check size={16} className="text-gold-500"/> 2 Haircuts per month</li>
                  <li className="flex items-center gap-3"><Check size={16} className="text-gold-500"/> Complimentary beverages</li>
                  <li className="flex items-center gap-3"><Check size={16} className="text-gold-500"/> 5% Product discount</li>
                </ul>
                <button className="w-full py-3 border border-zinc-600 text-white hover:border-gold-500 hover:text-gold-500 transition-colors uppercase text-sm font-bold">Inquire</button>
             </div>
             
             {/* Gold */}
             <div className="bg-dark-900 p-8 border border-gold-500 relative transform md:-translate-y-4 shadow-2xl shadow-black">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold-500 text-dark-900 px-4 py-1 text-xs font-bold uppercase">Best Value</div>
                <h3 className="text-gold-500 font-bold uppercase tracking-widest mb-2">Executive</h3>
                <div className="text-4xl font-serif text-white mb-6">$120<span className="text-base font-sans text-zinc-500">/mo</span></div>
                <ul className="text-left space-y-4 mb-8 text-zinc-300 text-sm">
                  <li className="flex items-center gap-3"><Check size={16} className="text-gold-500"/> Unlimited Haircuts</li>
                  <li className="flex items-center gap-3"><Check size={16} className="text-gold-500"/> 2 Beard Trims or Shaves</li>
                  <li className="flex items-center gap-3"><Check size={16} className="text-gold-500"/> Priority Booking</li>
                  <li className="flex items-center gap-3"><Check size={16} className="text-gold-500"/> 15% Product discount</li>
                </ul>
                <button className="w-full py-3 bg-gold-500 text-dark-900 hover:bg-gold-400 transition-colors uppercase text-sm font-bold">Inquire</button>
             </div>

             {/* Platinum */}
             <div className="bg-dark-800 p-8 border border-white/10 text-center">
                <h3 className="text-gold-500 font-bold uppercase tracking-widest mb-2">Royal</h3>
                <div className="text-4xl font-serif text-white mb-6">$200<span className="text-base font-sans text-zinc-500">/mo</span></div>
                <ul className="text-left space-y-4 mb-8 text-zinc-400 text-sm">
                  <li className="flex items-center gap-3"><Check size={16} className="text-gold-500"/> Unlimited Services</li>
                  <li className="flex items-center gap-3"><Check size={16} className="text-gold-500"/> Guest Pass (1/mo)</li>
                  <li className="flex items-center gap-3"><Check size={16} className="text-gold-500"/> Free Products Kit</li>
                </ul>
                <button className="w-full py-3 border border-zinc-600 text-white hover:border-gold-500 hover:text-gold-500 transition-colors uppercase text-sm font-bold">Inquire</button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;