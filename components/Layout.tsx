import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  Scissors,
  Instagram,
  Facebook,
  Twitter,
  Phone,
  MapPin,
} from "lucide-react";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Barbers", path: "/barbers" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed w-full z-50 bg-dark-900/95 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-gold-500 p-2 rounded-lg text-dark-900 transition-transform group-hover:rotate-12">
                <Scissors size={24} fill="currentColor" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-xl tracking-wider text-white">
                  DEMO
                </span>
                <span className="text-[10px] text-gold-500 tracking-[0.2em] uppercase">
                  Est. 2023
                </span>
              </div>
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    isActive(link.path)
                      ? "text-gold-500"
                      : "text-zinc-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/booking"
                className="bg-gold-500 text-dark-900 hover:bg-gold-400 px-6 py-2.5 rounded-none font-bold text-sm uppercase tracking-wider transition-all transform hover:-translate-y-0.5"
              >
                Book Now
              </Link>
            </div>
          </div>

          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-zinc-400 hover:text-white hover:bg-white/10 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-dark-900 border-b border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-4 rounded-md text-base font-medium border-l-2 ${
                  isActive(link.path)
                    ? "border-gold-500 text-white bg-white/5"
                    : "border-transparent text-zinc-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/booking"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center bg-gold-500 text-dark-900 font-bold uppercase tracking-widest py-4 mt-4"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-900 border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Scissors className="text-gold-500" size={24} />
              <span className="font-serif font-bold text-xl text-white">
                DEMO
              </span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed mb-6">
              Premium grooming experiences for the modern gentleman. We combine
              traditional techniques with contemporary styling.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-zinc-400 hover:text-gold-500 transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="text-zinc-400 hover:text-gold-500 transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="text-zinc-400 hover:text-gold-500 transition-colors"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-serif text-lg mb-6">Explore</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/services"
                  className="text-zinc-500 hover:text-gold-500 text-sm"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/barbers"
                  className="text-zinc-500 hover:text-gold-500 text-sm"
                >
                  Our Team
                </Link>
              </li>
              <li>
                <Link
                  to="/gallery"
                  className="text-zinc-500 hover:text-gold-500 text-sm"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  to="/booking"
                  className="text-zinc-500 hover:text-gold-500 text-sm"
                >
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-serif text-lg mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin
                  className="text-gold-500 mt-1 flex-shrink-0"
                  size={16}
                />
                <span className="text-zinc-500 text-sm">
                  123 Barber Street, <br />
                  Downtown District, NY 10001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-gold-500 flex-shrink-0" size={16} />
                <span className="text-zinc-500 text-sm">+1 (555) 123-4567</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-serif text-lg mb-6">Hours</h3>
            <ul className="space-y-2">
              <li className="flex justify-between text-sm text-zinc-500">
                <span>Mon - Fri</span>{" "}
                <span className="text-zinc-300">9:00 AM - 8:00 PM</span>
              </li>
              <li className="flex justify-between text-sm text-zinc-500">
                <span>Saturday</span>{" "}
                <span className="text-zinc-300">10:00 AM - 6:00 PM</span>
              </li>
              <li className="flex justify-between text-sm text-zinc-500">
                <span>Sunday</span>{" "}
                <span className="text-gold-500">Closed</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-600 text-xs">
            © 2025 Arthzone Technologies Ratlam. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-zinc-600 hover:text-zinc-400 text-xs">
              Privacy Policy
            </a>
            <a href="#" className="text-zinc-600 hover:text-zinc-400 text-xs">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <div className="min-h-screen bg-dark-900 text-zinc-100 flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">{children}</main>
      <Footer />
    </div>
  );
};
