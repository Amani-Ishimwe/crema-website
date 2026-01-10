
import React, { useState } from 'react';
import { GALLERY_IMAGES } from '../constants';
import { X, ZoomIn } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <div className="pb-32 bg-background text-primary selection:bg-primary/10 min-h-screen">

      {/* Editorial Header */}
      <section className="pt-32 pb-20 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <span className="text-xs uppercase tracking-[0.3em] font-bold text-primary/40 block mb-6">
            The Visual Diary
          </span>
          <h1 className="text-5xl md:text-8xl font-bold mb-8 tracking-tighter text-primary">
            Atmosphere
          </h1>
          <p className="text-xl font-light text-primary/60 max-w-lg mx-auto leading-relaxed">
            Capture the soul of Rwanda, one sip at a time.
            Moments of quiet, community, and craft.
          </p>
        </motion.div>
      </section>

      {/* Masonry Grid */}
      <section className="container mx-auto px-4 md:px-8">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
          {GALLERY_IMAGES.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8, ease: "easeOut" }}
              className="break-inside-avoid relative group cursor-pointer overflow-hidden rounded-[2rem] shadow-sm hover:shadow-2xl transition-all duration-700"
              onClick={() => setSelectedImage(image.id)}
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-auto object-cover transform transition-transform duration-1000 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-6 text-center backdrop-blur-sm">
                <div className="bg-white/90 p-4 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <ZoomIn size={24} className="text-primary" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer Text */}
      <section className="mt-32 py-20 text-center overflow-hidden border-t border-primary/5">
        <div className="flex justify-center items-center gap-4 text-primary/10">
          <span className="font-bold text-6xl md:text-9xl uppercase tracking-tighter">Musanze</span>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[#2C1810]/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-6 right-6 p-3 bg-white/10 rounded-full text-white hover:bg-white/20 transition-all"
              onClick={() => setSelectedImage(null)}
            >
              <X size={24} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-5xl max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={GALLERY_IMAGES.find(img => img.id === selectedImage)?.url}
                alt="Gallery Preview"
                className="w-full h-full object-contain rounded-lg shadow-2xl"
              />
              <p className="mt-4 text-center text-white/60 tracking-widest uppercase text-xs font-medium">
                {GALLERY_IMAGES.find(img => img.id === selectedImage)?.alt}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
