import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pb-20">
      <div className="bg-dark-800 py-20 px-4 mb-12">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-4">Contact Us</h1>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Ready for a fresh cut? Stop by the shop or send us a message.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info & Map */}
          <div className="space-y-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="bg-dark-900 p-6 border border-white/5">
                <MapPin className="text-gold-500 mb-4" size={32} />
                <h3 className="text-white font-bold mb-2">Location</h3>
                <p className="text-zinc-400 text-sm">123 Barber Street<br />Downtown District, NY 10001</p>
              </div>
              <div className="bg-dark-900 p-6 border border-white/5">
                <Phone className="text-gold-500 mb-4" size={32} />
                <h3 className="text-white font-bold mb-2">Phone</h3>
                <p className="text-zinc-400 text-sm">+1 (555) 123-4567<br />+1 (555) 987-6543</p>
              </div>
              <div className="bg-dark-900 p-6 border border-white/5">
                <Mail className="text-gold-500 mb-4" size={32} />
                <h3 className="text-white font-bold mb-2">Email</h3>
                <p className="text-zinc-400 text-sm">info@crownandblade.com<br />bookings@crownandblade.com</p>
              </div>
              <div className="bg-dark-900 p-6 border border-white/5">
                <Clock className="text-gold-500 mb-4" size={32} />
                <h3 className="text-white font-bold mb-2">Hours</h3>
                <p className="text-zinc-400 text-sm">Mon-Fri: 9am - 8pm<br />Sat: 10am - 6pm<br />Sun: Closed</p>
              </div>
            </div>

            {/* Simulated Map */}
            <div className="h-80 w-full bg-dark-800 border border-white/10 relative flex items-center justify-center overflow-hidden">
               <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1200&auto=format&fit=crop" 
                className="absolute inset-0 w-full h-full object-cover opacity-30 grayscale"
                alt="Map Background"
               />
               <div className="relative z-10 bg-dark-900 p-4 border border-gold-500 flex items-center gap-2">
                  <MapPin size={20} className="text-gold-500" />
                  <span className="text-white font-bold">Crown & Blade</span>
               </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-dark-900 p-8 md:p-12 border border-white/5">
            <h2 className="text-2xl font-serif text-white mb-6">Send a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-500 mb-2">First Name</label>
                  <input type="text" className="w-full bg-dark-800 border border-white/10 text-white p-3 focus:border-gold-500 outline-none transition-colors" placeholder="John" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-500 mb-2">Last Name</label>
                  <input type="text" className="w-full bg-dark-800 border border-white/10 text-white p-3 focus:border-gold-500 outline-none transition-colors" placeholder="Doe" />
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-zinc-500 mb-2">Email Address</label>
                <input type="email" className="w-full bg-dark-800 border border-white/10 text-white p-3 focus:border-gold-500 outline-none transition-colors" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-zinc-500 mb-2">Subject</label>
                 <select className="w-full bg-dark-800 border border-white/10 text-white p-3 focus:border-gold-500 outline-none transition-colors">
                    <option>General Inquiry</option>
                    <option>Events / Private Booking</option>
                    <option>Careers</option>
                 </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-zinc-500 mb-2">Message</label>
                <textarea rows={4} className="w-full bg-dark-800 border border-white/10 text-white p-3 focus:border-gold-500 outline-none transition-colors" placeholder="How can we help?"></textarea>
              </div>
              <button className="w-full bg-gold-500 text-dark-900 py-4 font-bold uppercase tracking-widest hover:bg-gold-400 transition-colors">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;