
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MENU_ITEMS } from '../constants';
import { Coffee, Utensils, Zap, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Menu: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'coffee' | 'food' | 'specials'>('coffee');

  const filteredItems = MENU_ITEMS.filter(item => item.category === activeTab);

  return (
    <div className="pb-32 bg-background text-primary selection:bg-primary/10 min-h-screen">

      {/* Editorial Hero Header */}
      <section className="relative h-[60vh] flex flex-col items-center justify-center overflow-hidden pt-20">
        <div className="absolute top-0 w-full h-full opacity-5 pointer-events-none">
          {/* Grain texture could go here */}
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-primary/50 font-bold uppercase tracking-[0.5em] text-xs block mb-6"
          >
            The Selection
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-6xl md:text-9xl font-bold text-primary mb-8 tracking-tighter"
          >
            Taste The <br /> <span className="font-light italic text-primary/70">Terroir.</span>
          </motion.h1>
          {/* <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-xl font-light text-primary/60 max-w-xl mx-auto"
          >
            Small batches. Thoughtful sourcing. <br /> Simplicity on a plate.
          </motion.p> */}
        </div>
      </section>

      {/* Interactive Floating Tabs */}
      <section className="sticky top-[80px] z-30 py-6 pointer-events-none">
        <div className="container mx-auto px-6 flex justify-center">
          <div className="bg-white/80 backdrop-blur-xl border border-primary/5 rounded-full p-2 shadow-xl pointer-events-auto flex space-x-2">
            {[
              { id: 'coffee', label: 'Coffee', icon: <Coffee size={16} /> },
              { id: 'food', label: 'Food', icon: <Utensils size={16} /> },
              { id: 'specials', label: 'Specials', icon: <Zap size={16} /> }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-all relative ${activeTab === tab.id
                  ? 'text-white'
                  : 'text-primary/40 hover:text-primary/80'
                  }`}
              >
                <span className="relative z-10 flex items-center gap-2">
                  {tab.icon} {tab.label}
                </span>
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primary rounded-full shadow-md"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="container mx-auto px-6 md:px-12 py-20 min-h-[600px]">
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12"
        >
          <AnimatePresence mode='popLayout'>
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group flex flex-col md:flex-row items-center bg-white p-6 rounded-[2.5rem] hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 cursor-default border border-primary/5"
              >
                <div className="w-full md:w-48 h-48 flex-shrink-0 overflow-hidden relative rounded-[2rem] shadow-md mb-6 md:mb-0 md:mr-8 group-hover:scale-105 transition-transform duration-500">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-grow text-center md:text-left w-full">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-2xl font-bold text-primary tracking-tight">{item.name}</h3>
                    <span className="text-primary font-medium text-lg bg-[#F9F7F2] px-4 py-1 rounded-full">{item.price}</span>
                  </div>
                  <p className="text-primary/50 text-base font-light mb-4 line-clamp-2">
                    {item.description}
                  </p>
                  <div className="flex justify-center md:justify-start items-center space-x-2">
                    {[1, 2, 3, 4, 5].map(i => <Star key={i} size={12} className="text-primary/20 fill-primary/20" />)}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Legend & Specials CTA */}
      <section className="py-24 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-primary/40 text-sm uppercase tracking-widest font-bold mb-10 leading-relaxed">
            All ingredients sourced from local Musanze cooperatives. <br />
            Vegetarian and gluten-free options available.
          </p>
          <Link
            to="/contact"
            className="px-10 py-4 bg-white text-primary uppercase tracking-widest font-bold shadow-xl hover:shadow-2xl hover:scale-105 hover:bg-primary hover:text-white transition-all duration-300 inline-block rounded-full border border-primary/10"
          >
            Visit Us For Daily Specials
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Menu;
