"use client";

import { motion } from "framer-motion";
import { MapPin, CalendarDays } from "lucide-react";

export default function EventDetails() {
  return (
    <section className="relative w-full py-20 bg-black-deep flex flex-col items-center">
      {/* Event Date Ribbon */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="w-full max-w-4xl h-16 bg-gradient-to-r from-transparent via-gold/20 to-transparent border-y border-gold/40 flex items-center justify-center mb-24 overflow-hidden relative"
      >
         {/* Shine effect */}
        <motion.div 
          animate={{ x: ["-100%", "300%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
          className="absolute top-0 bottom-0 w-32 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-30deg]" 
        />
        <p className="font-cinzel text-xl md:text-2xl text-gold-light tracking-widest relative z-10">
          27th <span className="text-gold/60 mx-2 text-sm">to</span> 29th March 2026
        </p>
      </motion.div>

      <div className="max-w-6xl mx-auto px-4 w-full flex flex-col md:flex-row gap-12 justify-center items-stretch">
        
        {/* Save The Date Card */}
        <motion.div 
          whileHover={{ y: -10 }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative group w-full md:w-[400px] rounded-2xl p-[1px] bg-gradient-to-b from-gold/60 to-gold/10 overflow-hidden"
        >
          <div className="w-full h-full bg-black-deep/90 backdrop-blur-xl rounded-2xl p-8 flex flex-col items-center text-center relative z-10">
            <CalendarDays className="w-12 h-12 text-gold mb-6 opacity-80 group-hover:scale-110 transition-transform duration-500" />
            <h3 className="font-script text-5xl text-white mb-2">Save the Date</h3>
            <p className="font-cinzel text-3xl text-gold-light my-4 tracking-wider">29th March</p>
            <div className="w-16 h-[1px] bg-gold/30 my-4"></div>
            <p className="font-poppins text-sm uppercase tracking-[0.2em] text-white/60">
              Entry by Pass Only
            </p>
          </div>
          
          {/* Card Hover Glow */}
          <div className="absolute inset-0 bg-gold/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl z-0 pointer-events-none"></div>
        </motion.div>

        {/* Venue Card */}
        <motion.div 
          whileHover={{ y: -10 }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative group w-full md:w-[400px] rounded-2xl p-[1px] bg-gradient-to-b from-gold/60 to-gold/10 overflow-hidden"
        >
          <div className="w-full h-full bg-black-deep/90 backdrop-blur-xl rounded-2xl p-8 flex flex-col items-center text-center relative z-10">
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <MapPin className="w-12 h-12 text-gold mb-6 opacity-80 group-hover:text-gold-light transition-colors" />
            </motion.div>
            <h3 className="font-cinzel text-2xl text-gold-light mb-4 tracking-widest leading-none">Venue</h3>
            <p className="font-poppins text-sm md:text-base text-white/80 leading-relaxed mb-6 mt-2">
              Ragendra Swarup Knowledge City<br/>
              Kanpur Lucknow NH-27
            </p>
            <div className="mt-auto">
              <span className="inline-block text-xs uppercase tracking-[0.2em] text-gold border-b border-gold/30 pb-1 cursor-pointer hover:text-white hover:border-white transition-colors">
                Get Directions
              </span>
            </div>
          </div>
          
          {/* Card Hover Glow */}
          <div className="absolute inset-0 bg-gold/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl z-0 pointer-events-none"></div>
        </motion.div>

      </div>
    </section>
  );
}
