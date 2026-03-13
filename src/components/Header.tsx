"use client";

import { motion } from "framer-motion";

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="fixed top-0 left-0 right-0 z-40 bg-black-deep/80 backdrop-blur-md"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        {/* Left: VSGOI Logo */}
        <div className="flex items-center gap-3 w-1/3">
          <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/50 flex items-center justify-center text-gold font-cinzel font-bold text-xs shadow-[0_0_10px_rgba(212,175,55,0.2)]">
            V
          </div>
          <span className="hidden sm:block font-cinzel text-gold text-sm tracking-widest">VSGOI</span>
        </div>

        {/* Center: Dr. Virendra Swarup Group of Institutions */}
        <div className="w-1/3 flex justify-center text-center">
          <h1 className="font-cinzel text-gold-light text-xs sm:text-sm md:text-base lg:text-lg tracking-widest hidden md:block w-max">
            Dr. Virendra Swarup Group of Institutions
          </h1>
        </div>

        {/* Right: Secondary Logo / Placeholder */}
        <div className="w-1/3 flex justify-end">
           <div className="w-10 h-10 rounded-full bg-white/5 border border-white/20 flex items-center justify-center text-white/50 text-[8px] uppercase font-bold text-center leading-tight tracking-widest">
            Est<br />2026
          </div>
        </div>
      </div>
      
      {/* Thin glowing gold divider line below header */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-gold to-transparent opacity-70 shadow-[0_0_8px_var(--color-gold)]"></div>
    </motion.header>
  );
}
