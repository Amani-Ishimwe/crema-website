
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-in-out ${isScrolled
            ? 'bg-white/80 backdrop-blur-md border-b border-primary/5 py-4'
            : 'bg-transparent py-8'
          }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo - Left */}
          <Link
            to="/"
            className="group relative z-50"
            onClick={() => setIsOpen(false)}
          >
            <div className="flex flex-col items-start">
              <span className={`text-2xl md:text-3xl font-bold tracking-tight transition-colors duration-500 font-display ${isScrolled || isOpen ? 'text-primary' : 'text-primary'}`}>
                CREMA
              </span>
              <span className={`text-[10px] tracking-[0.3em] uppercase font-medium transition-colors duration-500 ${isScrolled || isOpen ? 'text-primary/60' : 'text-primary/60'}`}>
                Musanze · Rwanda
              </span>
            </div>
          </Link>

          {/* Desktop Navigation - Right */}
          <nav className="hidden md:flex items-center space-x-10">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.href.replace('#', '') || (location.pathname === '/' && link.href === '#/');
              return (
                <Link
                  key={link.name}
                  to={link.href.replace('#', '')}
                  className="relative group py-2"
                >
                  <span className={`text-sm font-medium tracking-wide transition-colors duration-300 ${isActive ? 'text-primary' : 'text-primary/70 hover:text-primary'
                    }`}>
                    {link.name}
                  </span>
                  <span className={`absolute bottom-0 left-0 w-full h-[1px] bg-primary transform origin-left transition-transform duration-500 ease-out ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`} />
                </Link>
              );
            })}

            <Link
              to="/contact"
              className="px-8 py-3 rounded-full bg-primary text-white text-xs font-bold uppercase tracking-widest hover:bg-primary/90 transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5"
            >
              Reservations
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden relative z-50 p-2 focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? (
              <X className="w-6 h-6 text-primary" />
            ) : (
              <Menu className="w-6 h-6 text-primary" />
            )}
          </button>
        </div>

        {/* Luxury Mobile Navigation Overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="fixed inset-0 bg-[#FDFBF7]/95 backdrop-blur-xl z-40 flex flex-col justify-center items-center"
            >
              <nav className="flex flex-col items-center space-y-10">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 + 0.2, duration: 0.5, ease: "easeOut" }}
                  >
                    <Link
                      to={link.href.replace('#', '')}
                      className="text-4xl font-light text-primary hover:text-accent transition-colors tracking-tight block"
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: NAV_LINKS.length * 0.1 + 0.3 }}
                  className="mt-12"
                >
                  <Link
                    to="/contact"
                    className="px-10 py-4 bg-primary text-white rounded-full font-bold uppercase tracking-widest text-sm shadow-xl hover:scale-105 transition-transform inline-block"
                    onClick={() => setIsOpen(false)}
                  >
                    Book Table
                  </Link>
                </motion.div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Navbar;
