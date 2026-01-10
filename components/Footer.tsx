
import React from 'react';
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F9F7F2] pt-24 pb-12 border-t border-primary/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-24">

          {/* Brand - Span 4 */}
          <div className="lg:col-span-4 flex flex-col items-start pr-8">
            <Link to="/" className="inline-block mb-8 group">
              <span className="text-3xl font-bold tracking-tight text-primary font-display">
                CREMA
              </span>
              <span className="block text-[10px] tracking-[0.3em] uppercase font-medium text-primary/40 mt-1">
                Musanze · Rwanda
              </span>
            </Link>
            <p className="text-primary/60 leading-relaxed mb-8 text-sm font-light max-w-sm">
              We believe in the quiet power of a garden.
              A sanctuary where specialty coffee meets the fresh,
              vibrant spirit of the Virunga mountains.
            </p>
            <div className="flex space-x-3">
              {[Instagram, Facebook, Twitter].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="p-3 bg-white rounded-full shadow-sm hover:shadow-md transition-all duration-300 text-primary/40 hover:text-primary hover:scale-105 border border-primary/5"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Spacer */}
          <div className="hidden lg:block lg:col-span-1"></div>

          {/* Explore - Span 2 */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-8 text-primary/40">Explore</h4>
            <ul className="space-y-4 text-primary/70 text-sm font-medium">
              <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/menu" className="hover:text-primary transition-colors">Our Menu</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">Our Story</Link></li>
              <li><Link to="/gallery" className="hover:text-primary transition-colors">Gallery</Link></li>
            </ul>
          </div>

          {/* Visit - Span 2 */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-8 text-primary/40">Visit</h4>
            <ul className="space-y-4 text-primary/70 text-sm font-medium">
              <li><Link to="/contact" className="hover:text-primary transition-colors">Reservations</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Events</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Location</Link></li>
            </ul>
          </div>

          {/* Contact - Span 3 */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-8 text-primary/40">Contact</h4>
            <ul className="space-y-6 text-primary/70 text-sm">
              <li className="flex items-start gap-4">
                <div className="p-2 bg-white rounded-full shadow-sm shrink-0">
                  <MapPin size={14} className="text-primary/60" />
                </div>
                <span className="leading-relaxed font-light">RN4 RD Plot 62,<br />Musanze, Northern Province</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="p-2 bg-white rounded-full shadow-sm shrink-0">
                  <Phone size={14} className="text-primary/60" />
                </div>
                <span className="font-light">+250 784 882 189</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-primary/5 flex flex-col md:flex-row justify-between items-center text-[10px] text-primary/30 uppercase tracking-widest space-y-4 md:space-y-0 font-medium">
          <p>© 2026 Crema Café. Crafted in Rwanda.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-primary/60 transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary/60 transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
