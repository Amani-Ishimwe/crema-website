
import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Coffee, Leaf, ArrowUpRight, Star } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Home: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div className="overflow-x-hidden bg-background text-primary selection:bg-primary/10">

      {/* Editorial Hero Section */}
      <section ref={heroRef} className="relative min-h-screen w-full flex flex-col pt-32 pb-20 px-6 md:px-12">
        <div className="flex-1 flex flex-col justify-center max-w-[1600px] mx-auto w-full">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Text */}
            <div className="lg:col-span-7 relative z-20">
              <motion.div
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.215, 0.61, 0.355, 1] }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-[1px] w-12 bg-primary/20"></div>
                  <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary/60">Est. 2024</span>
                </div>
                <h1 className="text-[12vw] md:text-[8vw] leading-[0.9] font-bold tracking-tighter mb-8 font-display text-primary">
                  CREMA<br />
                  <span className="font-light italic ml-4 text-primary/80">Garden</span>
                </h1>
                <p className="text-xl md:text-2xl font-light text-primary/70 max-w-lg leading-relaxed mb-12 ml-2 font-display">
                  A sanctuary in Musanze where specialty coffee meets the wild serenity of the Virungas.
                </p>

                <div className="flex flex-wrap gap-6 ml-2">
                  <Link to="/menu" className="group flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-full font-medium tracking-wide transition-all hover:scale-105 hover:shadow-xl">
                    <span>Explore Menu</span>
                    <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link to="/about" className="group flex items-center gap-3 px-8 py-4 border border-primary/10 bg-white/50 backdrop-blur-sm text-primary rounded-full font-medium tracking-wide transition-all hover:bg-white hover:shadow-lg">
                    <span>Our Story</span>
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* Hero Visual - Floating Cards */}
            <div className="lg:col-span-5 relative h-[50vh] lg:h-[80vh] w-full">
              <motion.div style={{ y: heroY }} className="relative w-full h-full">
                {/* Main Image */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.2, delay: 0.2, ease: "circOut" }}
                  className="absolute top-10 right-0 w-[85%] h-[70%] rounded-3xl overflow-hidden shadow-2xl z-10"
                >
                  <img
                    src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=1000"
                    alt="Coffee Pour"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
                </motion.div>

                {/* Secondary Floating Image */}
                <motion.div
                  initial={{ opacity: 0, y: 40, x: -40 }}
                  animate={{ opacity: 1, y: 0, x: 0 }}
                  transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
                  className="absolute bottom-20 left-0 w-[50%] h-[40%] rounded-full overflow-hidden border-4 border-[#FDFBF7] shadow-[0_20px_50px_rgba(0,0,0,0.15)] z-20"
                >
                  <img
                    src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=1000"
                    alt="Garden Vibe"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Decorative Circle */}
                <div className="absolute top-0 right-10 w-32 h-32 rounded-full border border-primary/10 z-0 animate-[spin_10s_linear_infinite]"></div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro / Philosophy */}
      <section className="py-32 px-6 md:px-12 relative">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8">
              We brew for the <span className="italic text-primary/60">dreamers</span>,<br />
              the hikers, and you.
            </h2>
            <p className="text-xl md:text-2xl font-light text-primary/60 leading-relaxed max-w-2xl mx-auto">
              More than just caffeine — Crema is a pause button for your soul.
              Surrounded by lush greenery, we serve single-origin Rwandan coffee
              that honors the soil it grew from.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Floating Menu Grid */}
      <section className="py-32 bg-[#F2EFE9] rounded-[3rem] mx-4 md:mx-8">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-20">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-primary/40 mb-4 block">Selected Menu</span>
              <h3 className="text-5xl font-bold tracking-tight">Our Signatures</h3>
            </div>
            <Link to="/menu" className="hidden md:flex items-center gap-2 text-primary font-medium border-b border-primary pb-1 hover:opacity-60 transition-opacity">
              View Full Menu <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Honey Processed Pour-Over",
                desc: "Floral notes with a citrus finish.",
                price: "4,500 RWF",
                img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1000",
                tag: "Top Pick"
              },
              {
                name: "Avocado Sourdough Toast",
                desc: "Local hass avocado, poached egg, chili flakes.",
                price: "6,500 RWF",
                img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1000",
                tag: "Brunch"
              },
              {
                name: "Virunga Mist Tea",
                desc: "Organic herbs from our own garden.",
                price: "3,000 RWF",
                img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1000",
                tag: "Local"
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group relative bg-[#FDFBF7] p-4 rounded-3xl transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
              >
                <div className="h-[300px] w-full rounded-2xl overflow-hidden mb-6 relative">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">{item.tag}</span>
                </div>
                <div className="px-4 pb-6">
                  <div className="flex justify-between items-baseline mb-2">
                    <h4 className="text-xl font-bold">{item.name}</h4>
                    <span className="font-serif italic text-primary/60">{item.price}</span>
                  </div>
                  <p className="text-primary/50 text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center md:hidden">
            <Link to="/menu" className="inline-flex items-center gap-2 text-primary font-medium border-b border-primary pb-1">
              View Full Menu <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Visual Break */}
      <section className="py-32 px-6">
        <div className="container mx-auto">
          <div className="relative rounded-[3rem] overflow-hidden h-[60vh] md:h-[80vh]">
            <div
              className="absolute inset-0 bg-fixed bg-cover bg-center"
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2000')` }}
            />
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6">
              <Star size={48} className="text-white/80 mb-8" />
              <h3 className="text-4xl md:text-7xl font-display font-bold mb-8 max-w-4xl">
                "The most peaceful corner of Musanze. The coffee is world-class."
              </h3>
              <p className="text-lg uppercase tracking-[0.2em] opacity-80">— A Happy Traveler</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 md:px-12 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 text-primary">
            Visit Us
          </h2>
          <p className="text-xl text-primary/60 mb-12 font-light">
            Open daily from 7:00 AM — 8:00 PM. <br />
            Located just off the main road to Volcanoes National Park.
          </p>
          <Link
            to="/contact"
            className="inline-block px-12 py-5 bg-primary text-white text-lg font-medium rounded-full shadow-2xl hover:bg-primary/90 hover:scale-105 transition-all"
          >
            Reserve A Table
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Home;
