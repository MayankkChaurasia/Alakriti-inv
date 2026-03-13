"use client";

import { motion, Variants } from "framer-motion";

const events = [
  "Sur Sangram",
  "Rangmanch Raas",
  "Rangotsav",
  "Gyan Manthan",
  "Ad Mad Show",
  "Battle of Confab",
  "Ready To Eat",
  "Nail & Face Art",
  "Story Telling Competition",
  "Rangoli"
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export default function EventHighlights() {
  return (
    <section className="w-full py-24 bg-black-deep relative">
      <div className="max-w-6xl mx-auto px-4">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 relative"
        >
          <h2 className="font-cinzel text-3xl md:text-5xl text-gold-light tracking-widest mb-6">
            Event Highlights
          </h2>
          <div className="w-24 h-[1px] bg-gold/50 mx-auto"></div>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-wrap justify-center gap-4 md:gap-6"
        >
          {events.map((event, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.05 }}
              className="group relative px-6 py-4 rounded-lg bg-white/5 border border-gold/30 hover:border-gold/80 hover:bg-gold/10 transition-all duration-300 cursor-default shadow-[0_4px_20px_rgba(0,0,0,0.5)] overflow-hidden"
            >
               {/* Shine effect on hover */}
               <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 ease-in-out"></div>
              
              <span className="font-poppins text-sm md:text-base text-white/90 group-hover:text-gold-light font-light uppercase tracking-wider relative z-10 transition-colors">
                {event}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
