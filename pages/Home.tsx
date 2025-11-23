import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES, REVIEWS } from '../constants';
import { Star, ArrowRight, Clock, Award, Shield, Scissors } from 'lucide-react';

const Hero = () => (
  <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1503951914875-452162b7f304?q=80&w=2000&auto=format&fit=crop" 
        alt="Barber Shop Interior" 
        className="w-full h-full object-cover opacity-40 grayscale"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/60 to-transparent"></div>
    </div>
    
    <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
      <span className="block text-gold-500 tracking-[0.3em] text-sm uppercase font-bold mb-4 animate-fade-in-up">Premium Grooming</span>
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 leading-tight animate-fade-in-up delay-100">
        Sharp Looks <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-200 to-zinc-500">Legendary Style</span>
      </h1>
      <p className="text-zinc-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light animate-fade-in-up delay-200">
        Experience the art of traditional barbering in a modern, luxurious setting. 
        Where every cut is a masterpiece.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-300">
        <Link 
          to="/booking" 
          className="bg-gold-500 text-dark-900 px-8 py-4 font-bold uppercase tracking-wider hover:bg-gold-400 transition-colors"
        >
          Book Appointment
        </Link>
        <Link 
          to="/services" 
          className="border border-white/20 text-white px-8 py-4 font-bold uppercase tracking-wider hover:bg-white/5 transition-colors"
        >
          View Services
        </Link>
      </div>
    </div>
  </section>
);

const Features = () => (
  <section className="py-20 bg-dark-800">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div className="p-8 border border-white/5 bg-dark-900 hover:border-gold-500/30 transition-colors group">
          <div className="w-16 h-16 bg-dark-800 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-gold-500/10">
            <Clock className="text-gold-500" size={32} />
          </div>
          <h3 className="text-xl font-serif text-white mb-3">Time Honored</h3>
          <p className="text-zinc-500">We respect your time and ours. Appointments run on schedule, every time.</p>
        </div>
        <div className="p-8 border border-white/5 bg-dark-900 hover:border-gold-500/30 transition-colors group">
          <div className="w-16 h-16 bg-dark-800 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-gold-500/10">
            <Award className="text-gold-500" size={32} />
          </div>
          <h3 className="text-xl font-serif text-white mb-3">Master Barbers</h3>
          <p className="text-zinc-500">Our team consists of award-winning stylists with years of experience.</p>
        </div>
        <div className="p-8 border border-white/5 bg-dark-900 hover:border-gold-500/30 transition-colors group">
          <div className="w-16 h-16 bg-dark-800 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-gold-500/10">
            <Shield className="text-gold-500" size={32} />
          </div>
          <h3 className="text-xl font-serif text-white mb-3">Premium Products</h3>
          <p className="text-zinc-500">We only use top-tier grooming products for your hair and skin.</p>
        </div>
      </div>
    </div>
  </section>
);

const ServicePreview = () => (
  <section className="py-24 bg-dark-900">
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16">
        <div>
          <span className="text-gold-500 uppercase tracking-widest text-sm font-bold">Our Menu</span>
          <h2 className="text-4xl font-serif text-white mt-2">Popular Services</h2>
        </div>
        <Link to="/services" className="hidden md:flex items-center gap-2 text-zinc-400 hover:text-gold-500 transition-colors">
          View All Services <ArrowRight size={16} />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {SERVICES.slice(0, 3).map((service) => (
          <div key={service.id} className="group relative h-[400px] overflow-hidden cursor-pointer">
            <img 
              src={service.image} 
              alt={service.name} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8">
              <h3 className="text-2xl font-serif text-white mb-2">{service.name}</h3>
              <p className="text-zinc-300 mb-4 line-clamp-2">{service.description}</p>
              <div className="flex justify-between items-center border-t border-white/20 pt-4">
                <span className="text-gold-500 font-bold text-xl">${service.price}</span>
                <span className="text-zinc-400 text-sm flex items-center gap-1"><Clock size={14} /> {service.duration}m</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 text-center md:hidden">
         <Link to="/services" className="inline-flex items-center gap-2 text-gold-500 font-medium">
          View All Services <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  </section>
);

const Reviews = () => (
  <section className="py-24 bg-dark-800 relative overflow-hidden">
    <div className="absolute top-0 left-0 text-white/5 font-serif text-[200px] leading-none -translate-y-1/2 translate-x-10 select-none pointer-events-none">"</div>
    <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
      <h2 className="text-3xl font-serif text-white mb-16">Client Testimonials</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {REVIEWS.map((review) => (
          <div key={review.id} className="bg-dark-900 p-8 border border-white/5 relative">
            <div className="flex justify-center gap-1 mb-6 text-gold-500">
              {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <p className="text-zinc-400 italic mb-6">"{review.comment}"</p>
            <h4 className="text-white font-serif font-bold">{review.name}</h4>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Home = () => {
  return (
    <>
      <Hero />
      <Features />
      <ServicePreview />
      <Reviews />
      
      {/* Floating CTA for Mobile */}
      <div className="fixed bottom-6 right-6 z-40 md:hidden">
        <Link 
          to="/booking" 
          className="bg-gold-500 text-dark-900 w-16 h-16 rounded-full flex items-center justify-center shadow-lg shadow-gold-500/20 hover:scale-105 transition-transform"
        >
          <Scissors size={24} />
        </Link>
      </div>
    </>
  );
};

export default Home;