
import React, { useState } from 'react';
import { Send, MapPin, Phone, Mail, Clock, ExternalLink, Calendar, Users as UsersIcon } from 'lucide-react';
import { ContactFormData } from '../types';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
   const [formData, setFormData] = useState<ContactFormData>({
      name: '',
      email: '',
      date: '',
      time: '',
      guests: '2',
      message: ''
   });
   const [submitted, setSubmitted] = useState(false);

   const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
   };

   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
   };

   return (
      <div className="bg-background text-primary selection:bg-primary/10 min-h-screen">
         {/* Simple Editorial Hero */}
         <section className="relative h-[40vh] flex items-end justify-center pb-20 overflow-hidden">
            <div className="absolute inset-0 bg-[#F2EFE9]" />
            {/* Abstract shape */}
            <div className="absolute top-[-20%] right-[-10%] w-[50vh] h-[50vh] bg-primary/5 rounded-full blur-[100px]" />

            <div className="relative z-10 text-center px-6">
               <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="block text-primary/40 text-xs font-bold uppercase tracking-[0.4em] mb-6"
               >
                  Reservations
               </motion.span>
               <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-6xl md:text-8xl font-bold font-display text-primary tracking-tighter"
               >
                  Find Your Oasis
               </motion.h1>
            </div>
         </section>

         {/* Main Interaction Area */}
         <section className="container mx-auto px-6 md:px-12 relative z-30 mb-32 -mt-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">

               {/* Reservation Form */}
               <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="lg:col-span-7 bg-white shadow-2xl shadow-primary/5 p-8 md:p-14 rounded-[3rem]"
               >
                  <h2 className="text-3xl font-bold mb-8 text-primary tracking-tight">Book Your Escape</h2>
                  <p className="text-primary/60 text-lg mb-12 leading-relaxed font-light">
                     Secure your spot in the garden. Whether it's for coffee, work, or a celebration,
                     we'll have your table ready.
                  </p>

                  {submitted ? (
                     <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-[#F2EFE9] p-12 text-center rounded-[2rem] border border-primary/5"
                     >
                        <h3 className="text-primary text-2xl font-bold mb-2">Request Sent.</h3>
                        <p className="text-primary/60">We'll confirm your table shortly.</p>
                     </motion.div>
                  ) : (
                     <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                           <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40">Full Name</label>
                           <input
                              type="text" required name="name" value={formData.name} onChange={handleChange}
                              className="w-full bg-[#F9F7F2] rounded-2xl border border-transparent focus:border-primary/20 hover:bg-[#F2EFE9] p-4 text-primary outline-none transition-all placeholder-primary/20"
                              placeholder="Name"
                           />
                        </div>
                        <div className="space-y-3">
                           <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40">Email Address</label>
                           <input
                              type="email" required name="email" value={formData.email} onChange={handleChange}
                              className="w-full bg-[#F9F7F2] rounded-2xl border border-transparent focus:border-primary/20 hover:bg-[#F2EFE9] p-4 text-primary outline-none transition-all placeholder-primary/20"
                              placeholder="Email"
                           />
                        </div>
                        <div className="space-y-3">
                           <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40 flex items-center gap-2">
                              Date
                           </label>
                           <input
                              type="date" required name="date" value={formData.date} onChange={handleChange}
                              className="w-full bg-[#F9F7F2] rounded-2xl border border-transparent focus:border-primary/20 hover:bg-[#F2EFE9] p-4 text-primary outline-none transition-all"
                           />
                        </div>
                        <div className="space-y-3">
                           <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40 flex items-center gap-2">
                              Time
                           </label>
                           <input
                              type="time" required name="time" value={formData.time} onChange={handleChange}
                              className="w-full bg-[#F9F7F2] rounded-2xl border border-transparent focus:border-primary/20 hover:bg-[#F2EFE9] p-4 text-primary outline-none transition-all"
                           />
                        </div>
                        <div className="space-y-3 md:col-span-2">
                           <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40 flex items-center gap-2">
                              Guests
                           </label>
                           <select
                              name="guests" value={formData.guests} onChange={handleChange}
                              className="w-full bg-[#F9F7F2] rounded-2xl border border-transparent focus:border-primary/20 hover:bg-[#F2EFE9] p-4 text-primary outline-none transition-all cursor-pointer appearance-none"
                           >
                              {[1, 2, 3, 4, 5, 6, 8, 10, '12+'].map(v => <option key={v} value={v}>{v} Guests</option>)}
                           </select>
                        </div>
                        <div className="space-y-3 md:col-span-2">
                           <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40">Message</label>
                           <textarea
                              name="message" rows={3} value={formData.message} onChange={handleChange}
                              className="w-full bg-[#F9F7F2] rounded-2xl border border-transparent focus:border-primary/20 hover:bg-[#F2EFE9] p-4 text-primary outline-none transition-all resize-none placeholder-primary/20"
                              placeholder="Any special requests?"
                           />
                        </div>
                        <div className="md:col-span-2 pt-4">
                           <button
                              type="submit"
                              className="w-full bg-primary text-white py-5 rounded-[1.5rem] uppercase tracking-[0.2em] font-bold shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all flex items-center justify-center gap-4 group"
                           >
                              <span>Confirm Reservation</span>
                              <Send size={16} className="transform group-hover:translate-x-1 transition-transform" />
                           </button>
                        </div>
                     </form>
                  )}
               </motion.div>

               {/* Info Cards */}
               <div className="lg:col-span-5 space-y-6 pt-12 lg:pt-0">
                  {[
                     { icon: MapPin, title: "Location", content: "Muhoza Sector, Near RN4 RD Plot 62\nMusanze, Rwanda", link: "https://www.google.com/maps/dir/?api=1", linkText: "Get Directions" },
                     { icon: Clock, title: "Hours", content: "Mon — Sun\n7:00 — 20:00", sub: "Open Holidays" },
                     { icon: Phone, title: "Contact", content: "+250 784 882 189\ninfo@cremarwanda.com" }
                  ].map((item, i) => (
                     <motion.div
                        key={i}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + (i * 0.1) }}
                        className="bg-white p-8 rounded-[2rem] border border-primary/5 hover:border-primary/10 transition-all shadow-sm hover:shadow-md"
                     >
                        <div className="flex items-center gap-4 mb-4">
                           <div className="w-10 h-10 bg-[#F9F7F2] rounded-full flex items-center justify-center text-primary">
                              <item.icon size={18} />
                           </div>
                           <h4 className="font-bold uppercase tracking-widest text-xs text-primary/60">{item.title}</h4>
                        </div>
                        <div className="text-primary font-medium mb-4 whitespace-pre-line leading-relaxed text-lg">{item.content}</div>
                        {item.link && (
                           <a
                              href={item.link}
                              target="_blank" rel="noopener noreferrer"
                              className="text-accent font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:opacity-70 transition-opacity"
                           >
                              <span>{item.linkText}</span>
                              <ExternalLink size={12} />
                           </a>
                        )}
                        {item.sub && <p className="text-[10px] text-primary/40 font-bold uppercase tracking-widest mt-2">{item.sub}</p>}
                     </motion.div>
                  ))}
               </div>
            </div>
         </section>

         {/* Map Section */}
         <section className="h-[60vh] w-full relative grayscale-[0.5] hover:grayscale-0 transition-all duration-1000">
            <iframe
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3987.5!2d29.631!3d-1.504!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19dc53d4f1648a73%3A0x7d6c57f0f1648a73!2sCrema!5e0!3m2!1sen!2srw!4v1710345600000"
               width="100%"
               height="100%"
               style={{ border: 0 }}
               allowFullScreen={true}
               loading="lazy"
               title="Crema Musanze Map"
               className="w-full h-full"
            />
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background to-transparent pointer-events-none"></div>
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none"></div>
         </section>
      </div>
   );
};

export default Contact;
