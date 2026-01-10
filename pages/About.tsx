
import React from 'react';
import { Coffee, Users, Leaf, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <div className="pb-32 bg-background text-primary selection:bg-primary/10">

      {/* Hero: Split Screen Storytelling */}
      <section className="min-h-[90vh] flex flex-col lg:flex-row overflow-hidden pt-20 lg:pt-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="w-full lg:w-1/2 min-h-[50vh] lg:h-auto overflow-hidden relative p-4 lg:p-8"
        >
          <div className="w-full h-full rounded-[3rem] overflow-hidden relative shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=1000"
              alt="The Crema garden and community"
              className="w-full h-full object-cover scale-105"
            />
            <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-24 bg-background"
        >
          <div className="max-w-xl">
            <div className="flex items-center gap-4 mb-8">
              <span className="h-[1px] w-12 bg-primary/30"></span>
              <span className="text-primary/50 font-bold uppercase tracking-[0.3em] text-xs">Our Roots</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-10 leading-[0.9] tracking-tight text-primary">
              Brewing Hope <br />
              <span className="font-light italic text-primary/70">in Musanze.</span>
            </h1>
            <p className="text-xl font-light leading-relaxed mb-10 text-primary/70">
              "Every cup we pour is a bridge between tradition and the bright, innovative future of Rwanda."
            </p>
            <div className="h-1 w-20 bg-primary/10 rounded-full mb-10"></div>
            <p className="text-primary/60 leading-relaxed text-lg font-light">
              Since our doors opened in 2017, Crema has been Musanze's beating heart. We serve more than
              exceptional specialty coffee; we provide a sanctuary for gorilla trekkers, digital nomads,
              and local creatives alike.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Impact & Mission */}
      <section className="py-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-primary tracking-tight">More Than A Cafe</h2>
            <p className="text-primary/60 text-lg leading-relaxed mb-6 font-light">
              Nestled in a lush garden oasis near Volcanoes National Park, Crema is committed to
              showcasing Rwanda's rising innovation. We focus heavily on youth empowerment—providing
              training, high-quality jobs, and a platform for young Rwandans to foster their
              entrepreneurial spirits.
            </p>
            <div className="grid grid-cols-2 gap-12 mt-12">
              <div className="border-l border-primary/20 pl-6">
                <h4 className="font-bold text-primary text-5xl mb-2">25+</h4>
                <p className="text-primary/40 uppercase text-xs tracking-widest font-bold">Youth Jobs Created</p>
              </div>
              <div className="border-l border-primary/20 pl-6">
                <h4 className="font-bold text-primary text-5xl mb-2">100%</h4>
                <p className="text-primary/40 uppercase text-xs tracking-widest font-bold">Rwandan Sourced</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative p-12 bg-white rounded-[2.5rem] shadow-xl border border-primary/5">
              <div className="absolute top-10 right-10 w-20 h-20 bg-[#F9F7F2] rounded-full flex items-center justify-center">
                <Heart size={32} className="text-accent" />
              </div>
              <div className="mt-8">
                <h3 className="text-2xl font-bold mb-6 uppercase tracking-widest text-primary/80">Our Community Heart</h3>
                <p className="text-primary/60 leading-relaxed italic text-lg font-serif">
                  "We believe in the power of a shared space. Crema is where connections are forged,
                  where ideas grow under the shade of ancient trees, and where the world meets
                  the incredible hospitality of Musanze."
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Visual Values Grid */}
      <section className="py-20 px-6">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Coffee, title: "Specialty Focus", text: "Freshly ground Rwandan beans, prepared with surgical precision and artistic soul." },
            { icon: Leaf, title: "Garden Sanctuary", text: "A peaceful outdoor retreat designed for reflection and connection with nature." },
            { icon: Users, title: "Creative Hub", text: "A stage for Rwanda's innovative future, from art to entrepreneurship." }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-[#F9F7F2] p-10 rounded-[2rem] hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group cursor-default"
            >
              <div className="mb-8 inline-block p-4 bg-white rounded-2xl shadow-sm group-hover:scale-110 transition-transform">
                <item.icon size={28} className="text-primary/80" />
              </div>
              <h4 className="text-lg font-bold mb-4 uppercase tracking-widest text-primary">{item.title}</h4>
              <p className="text-primary/60 font-light leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
