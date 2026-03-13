"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-black-deep pt-20">
      {/* Parallax Background */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-gold-dark)_0%,_transparent_60%)] opacity-20"></div>
        {/* Particles placeholder (CSS based) */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 animate-parallax"></div>
        
        {/* Stage Lighting Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-gold/20 blur-[120px] rounded-full pointer-events-none"></div>
      </motion.div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 w-full flex flex-col items-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.9, y: 30 }}
           animate={{ opacity: 1, scale: 1, y: 0 }}
           transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
           className="mb-8"
        >
          <h1 className="font-cinzel text-5xl md:text-7xl lg:text-[10rem] font-bold text-transparent bg-clip-text bg-gradient-to-b from-[#FFF8D6] via-gold to-[#8A6A1C] drop-shadow-[0_0_20px_rgba(212,175,55,0.4)] tracking-widest leading-none">
            VOLAKRANTI
          </h1>
          <span className="block text-2xl md:text-4xl lg:text-5xl mt-4 tracking-[0.5em] font-light text-gold-light/90">
            2026
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <p className="font-script text-4xl md:text-6xl lg:text-7xl text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.4)] tracking-wide">
            Exhilaration Unlimited
          </p>
        </motion.div>
      </div>

      {/* Silhouette crowd / bottom edge */}
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-black-deep via-black-deep/80 to-transparent z-10 pointer-events-none"></div>
    </section>
  );
}
