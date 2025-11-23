import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { SERVICES, BARBERS, TIME_SLOTS } from '../constants';
import { BookingState } from '../types';
import { Check, Calendar, User, Scissors, Clock, CreditCard, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';

const Booking = () => {
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  // Initialize from URL params if present
  const initialServiceId = searchParams.get('serviceId');
  const initialBarberId = searchParams.get('barberId');

  const [bookingData, setBookingData] = useState<BookingState>({
    serviceId: initialServiceId || null,
    barberId: initialBarberId || null,
    date: null,
    time: null,
    customerName: '',
    customerEmail: '',
    customerPhone: '',
  });

  // Simple date generator for the next 7 days
  const generateDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      dates.push({
        fullDate: d.toISOString().split('T')[0],
        dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
        dayNumber: d.getDate(),
        isToday: i === 0
      });
    }
    return dates;
  };
  const dates = generateDates();

  // Scroll to top on step change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  // Update step based on URL params init
  useEffect(() => {
    if (initialServiceId && !bookingData.serviceId) {
      setBookingData(prev => ({ ...prev, serviceId: initialServiceId }));
    }
    if (initialBarberId && !bookingData.barberId) {
      setBookingData(prev => ({ ...prev, barberId: initialBarberId }));
    }
  }, [initialServiceId, initialBarberId]);

  const handleNext = () => {
    if (step < 5) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setConfirmed(true);
    }, 2000);
  };

  const selectedService = SERVICES.find(s => s.id === bookingData.serviceId);
  const selectedBarber = BARBERS.find(b => b.id === bookingData.barberId);

  // Render Functions for Steps
  const renderStepIndicator = () => (
    <div className="flex justify-between mb-12 relative max-w-2xl mx-auto">
      <div className="absolute top-1/2 left-0 w-full h-0.5 bg-dark-700 -z-10 transform -translate-y-1/2"></div>
      {[1, 2, 3, 4].map((s) => (
        <div key={s} className={`flex flex-col items-center bg-dark-900 px-2`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors duration-300 ${
            step >= s ? 'bg-gold-500 text-dark-900' : 'bg-dark-700 text-zinc-500'
          }`}>
            {step > s ? <Check size={14} /> : s}
          </div>
          <span className="hidden md:block text-[10px] uppercase tracking-wider mt-2 text-zinc-500">
            {s === 1 ? 'Service' : s === 2 ? 'Barber' : s === 3 ? 'Time' : 'Details'}
          </span>
        </div>
      ))}
    </div>
  );

  if (confirmed) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-4 bg-dark-900 flex items-center justify-center">
        <div className="max-w-md w-full bg-dark-800 border border-gold-500/30 p-8 text-center animate-fade-in-up">
          <div className="w-20 h-20 bg-gold-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="text-gold-500" size={40} />
          </div>
          <h2 className="text-3xl font-serif text-white mb-2">Booking Confirmed!</h2>
          <p className="text-zinc-400 mb-8">
            Thank you, {bookingData.customerName}. Your appointment for a {selectedService?.name} with {selectedBarber?.name} has been scheduled.
          </p>
          <div className="bg-dark-900 p-6 mb-8 border border-white/5 rounded text-left">
            <div className="flex justify-between mb-2">
              <span className="text-zinc-500 text-sm">Date</span>
              <span className="text-white text-sm">{bookingData.date}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-zinc-500 text-sm">Time</span>
              <span className="text-white text-sm">{bookingData.time}</span>
            </div>
            <div className="flex justify-between border-t border-white/10 pt-2 mt-2">
              <span className="text-zinc-500 text-sm">Total</span>
              <span className="text-gold-500 font-bold">${selectedService?.price}</span>
            </div>
          </div>
          <p className="text-xs text-zinc-500 mb-6">A confirmation email has been sent to {bookingData.customerEmail}</p>
          <Link to="/" className="inline-block w-full bg-gold-500 text-dark-900 py-3 font-bold uppercase tracking-wider hover:bg-gold-400 transition-colors">
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-4 bg-dark-900 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-serif text-white text-center mb-8">Book Appointment</h1>
        
        {renderStepIndicator()}

        <div className="bg-dark-800 border border-white/5 p-6 md:p-10 min-h-[500px] flex flex-col relative">
          
          {/* STEP 1: SERVICES */}
          {step === 1 && (
            <div className="animate-fade-in">
              <h2 className="text-2xl text-white font-serif mb-6 flex items-center gap-2"><Scissors className="text-gold-500" size={24} /> Select Service</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {SERVICES.map((service) => (
                  <div 
                    key={service.id}
                    onClick={() => setBookingData({ ...bookingData, serviceId: service.id })}
                    className={`p-4 border cursor-pointer transition-all flex gap-4 ${
                      bookingData.serviceId === service.id 
                        ? 'border-gold-500 bg-gold-500/5' 
                        : 'border-white/10 hover:border-white/30 bg-dark-900'
                    }`}
                  >
                    <img src={service.image} alt={service.name} className="w-20 h-20 object-cover grayscale" />
                    <div className="flex-grow">
                      <div className="flex justify-between items-start">
                        <h3 className="text-white font-bold">{service.name}</h3>
                        <span className="text-gold-500 font-bold">${service.price}</span>
                      </div>
                      <p className="text-zinc-500 text-xs mt-1">{service.description}</p>
                      <div className="flex items-center gap-1 text-zinc-400 text-xs mt-2">
                        <Clock size={12} /> {service.duration} min
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: BARBER */}
          {step === 2 && (
            <div className="animate-fade-in">
              <h2 className="text-2xl text-white font-serif mb-6 flex items-center gap-2"><User className="text-gold-500" size={24} /> Select Barber</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                 {/* Option for Any Barber */}
                 <div 
                    onClick={() => setBookingData({ ...bookingData, barberId: 'any' })}
                    className={`p-6 border cursor-pointer transition-all text-center group ${
                      bookingData.barberId === 'any' 
                        ? 'border-gold-500 bg-gold-500/5' 
                        : 'border-white/10 hover:border-white/30 bg-dark-900'
                    }`}
                  >
                    <div className="w-24 h-24 rounded-full bg-dark-800 border-2 border-dashed border-zinc-600 mx-auto mb-4 flex items-center justify-center group-hover:border-gold-500">
                      <Scissors className="text-zinc-500 group-hover:text-gold-500" />
                    </div>
                    <h3 className="text-white font-bold">Any Available</h3>
                    <p className="text-zinc-500 text-xs mt-1">Next available professional</p>
                  </div>

                {BARBERS.map((barber) => (
                  <div 
                    key={barber.id}
                    onClick={() => setBookingData({ ...bookingData, barberId: barber.id })}
                    className={`p-6 border cursor-pointer transition-all text-center ${
                      bookingData.barberId === barber.id 
                        ? 'border-gold-500 bg-gold-500/5' 
                        : 'border-white/10 hover:border-white/30 bg-dark-900'
                    }`}
                  >
                    <img src={barber.image} alt={barber.name} className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-2 border-zinc-700" />
                    <h3 className="text-white font-bold">{barber.name}</h3>
                    <p className="text-zinc-500 text-xs mt-1">{barber.role}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: TIME */}
          {step === 3 && (
            <div className="animate-fade-in">
              <h2 className="text-2xl text-white font-serif mb-6 flex items-center gap-2"><Calendar className="text-gold-500" size={24} /> Select Time</h2>
              
              <div className="mb-8">
                <label className="text-zinc-400 text-sm mb-2 block uppercase tracking-wide">Date</label>
                <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-thin">
                  {dates.map((d) => (
                    <button
                      key={d.fullDate}
                      onClick={() => setBookingData({ ...bookingData, date: d.fullDate })}
                      className={`flex-shrink-0 w-24 p-4 rounded border text-center transition-all ${
                        bookingData.date === d.fullDate
                          ? 'border-gold-500 bg-gold-500 text-dark-900'
                          : 'border-white/10 bg-dark-900 text-zinc-400 hover:border-gold-500/50'
                      }`}
                    >
                      <div className="text-xs uppercase font-bold mb-1">{d.dayName}</div>
                      <div className="text-2xl font-serif font-bold">{d.dayNumber}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-zinc-400 text-sm mb-2 block uppercase tracking-wide">Available Slots</label>
                {!bookingData.date ? (
                  <p className="text-zinc-500 italic">Please select a date first.</p>
                ) : (
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                    {TIME_SLOTS.map((time) => (
                      <button
                        key={time}
                        onClick={() => setBookingData({ ...bookingData, time: time })}
                        className={`py-2 px-1 rounded text-sm font-medium border transition-all ${
                          bookingData.time === time
                            ? 'border-gold-500 bg-gold-500 text-dark-900'
                            : 'border-white/10 bg-dark-900 text-zinc-300 hover:border-gold-500/50'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 4: DETAILS & PAYMENT */}
          {step === 4 && (
            <div className="animate-fade-in h-full">
              <h2 className="text-2xl text-white font-serif mb-6 flex items-center gap-2"><CreditCard className="text-gold-500" size={24} /> Confirm Details</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <form className="space-y-4">
                   <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-500 mb-1">Full Name</label>
                    <input 
                      type="text" 
                      required
                      value={bookingData.customerName}
                      onChange={(e) => setBookingData({...bookingData, customerName: e.target.value})}
                      className="w-full bg-dark-900 border border-white/10 text-white p-3 focus:border-gold-500 outline-none" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-500 mb-1">Email</label>
                    <input 
                      type="email" 
                      required
                      value={bookingData.customerEmail}
                      onChange={(e) => setBookingData({...bookingData, customerEmail: e.target.value})}
                      className="w-full bg-dark-900 border border-white/10 text-white p-3 focus:border-gold-500 outline-none" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-500 mb-1">Phone</label>
                    <input 
                      type="tel" 
                      required
                      value={bookingData.customerPhone}
                      onChange={(e) => setBookingData({...bookingData, customerPhone: e.target.value})}
                      className="w-full bg-dark-900 border border-white/10 text-white p-3 focus:border-gold-500 outline-none" 
                    />
                  </div>
                  
                  <div className="pt-4">
                     <label className="block text-xs uppercase tracking-wider text-zinc-500 mb-2">Payment Method</label>
                     <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                           <input type="radio" name="payment" className="accent-gold-500" defaultChecked />
                           <span className="text-white text-sm">Pay at Venue</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                           <input type="radio" name="payment" className="accent-gold-500" disabled />
                           <span className="text-zinc-500 text-sm">Online (Coming Soon)</span>
                        </label>
                     </div>
                  </div>
                </form>

                <div className="bg-dark-900 p-6 border border-gold-500/20 h-fit">
                  <h3 className="text-white font-serif text-xl mb-4">Summary</h3>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-zinc-400">Service</span>
                      <span className="text-white text-right">{selectedService?.name}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-zinc-400">Barber</span>
                      <span className="text-white text-right">{bookingData.barberId === 'any' ? 'First Available' : selectedBarber?.name}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-zinc-400">Date</span>
                      <span className="text-white text-right">{bookingData.date}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-zinc-400">Time</span>
                      <span className="text-white text-right">{bookingData.time}</span>
                    </div>
                  </div>
                  <div className="border-t border-white/10 pt-4 flex justify-between items-center">
                    <span className="text-white font-bold">Total</span>
                    <span className="text-2xl text-gold-500 font-bold font-serif">${selectedService?.price}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="mt-auto pt-8 flex justify-between border-t border-white/5">
            <button 
              onClick={handleBack}
              disabled={step === 1 || loading}
              className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors ${step === 1 ? 'opacity-0' : 'text-zinc-400 hover:text-white'}`}
            >
              <ChevronLeft size={16} /> Back
            </button>

            {step === 4 ? (
              <button 
                onClick={handleSubmit}
                disabled={loading || !bookingData.customerName || !bookingData.customerEmail}
                className={`bg-gold-500 text-dark-900 px-8 py-3 font-bold uppercase tracking-widest hover:bg-gold-400 transition-all flex items-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {loading ? 'Processing...' : 'Confirm Booking'}
              </button>
            ) : (
              <button 
                onClick={handleNext}
                disabled={
                  (step === 1 && !bookingData.serviceId) ||
                  (step === 2 && !bookingData.barberId) ||
                  (step === 3 && (!bookingData.date || !bookingData.time))
                }
                className="bg-white text-dark-900 px-8 py-3 font-bold uppercase tracking-widest hover:bg-zinc-200 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next Step <ChevronRight size={16} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;