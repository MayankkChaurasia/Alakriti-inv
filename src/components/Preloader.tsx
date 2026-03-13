"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 4000); // 4 seconds intro
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black-deep"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-gold-dark)_0%,_transparent_70%)] opacity-20 animate-pulse"></div>

      <div className="relative text-center z-10 px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-gold-light font-cinzel text-xl md:text-3xl lg:text-4xl tracking-widest mb-6 leading-relaxed"
        >
          Dr. Virendra Swarup Group of Institutions
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="text-white/60 font-poppins text-sm md:text-lg tracking-[0.4em] uppercase"
        >
          Presents
        </motion.p>
      </div>
    </motion.div>
  );
}
