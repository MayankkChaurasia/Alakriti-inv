"use client";

import { motion } from "framer-motion";

export default function FeaturedArtist() {
  return (
    <section className="relative w-full py-24 bg-black-deep overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-[radial-gradient(circle_at_right_center,_var(--color-gold-dark)_0%,_transparent_50%)] opacity-20 pointer-events-none"></div>
      
      {/* Light rays */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-gold-light/10 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 flex flex-col md:flex-row items-center justify-between">
        
        {/* Text Area */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="w-full md:w-1/2 mb-12 md:mb-0 z-20"
        >
          <h2 className="font-poppins text-gold text-lg md:text-xl uppercase tracking-[0.3em] mb-4">
            Live Performance By
          </h2>
          <h3 className="font-script text-6xl md:text-8xl lg:text-9xl text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]">
            Mohd. Danish
          </h3>
          <p className="mt-8 text-white/70 font-poppins text-sm md:text-base max-w-md leading-relaxed tracking-wide">
            Experience an unforgettable musical night filled with soul-stirring melodies and unbridled energy. The ultimate crescendo of Volakranti 2026.
          </p>
        </motion.div>

        {/* Image Area */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="w-full md:w-1/2 relative flex justify-center md:justify-end"
        >
          {/* Main Portrait Placeholder */}
          <div className="relative w-72 h-[450px] md:w-96 md:h-[600px] rounded-t-full border border-gold/40 bg-gradient-to-b from-black-deep/40 to-black overflow-hidden shadow-[0_0_50px_rgba(212,175,55,0.15)] group">
            {/* Dark Placeholder Image gradient */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black-deep via-[#1a1505] to-[#26210f] opacity-80 z-0"></div>
            {/* Silouhette Placeholder instead of missing image */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[90%] bg-gradient-to-t from-black-deep to-white/10 rounded-t-full z-10 [mask-image:linear-gradient(to_bottom,black_60%,transparent)]"></div>
            
            {/* Inner Glow */}
            <div className="absolute inset-0 shadow-[inset_0_0_50px_rgba(0,0,0,0.8)] z-20 pointer-events-none"></div>

            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black-deep to-transparent z-30 pointer-events-none"></div>
          </div>
          
          {/* Floating animated particles around the image */}
          <motion.div 
            animate={{ y: [0, -20, 0] }} 
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 right-10 w-3 h-3 bg-gold rounded-full shadow-[0_0_10px_var(--color-gold)]" 
          />
          <motion.div 
            animate={{ y: [0, 30, 0] }} 
            transition={{ duration: 5, delay: 1, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-1/3 left-10 w-2 h-2 bg-gold-light rounded-full shadow-[0_0_8px_var(--color-gold-light)]" 
          />
           <motion.div 
            animate={{ y: [0, -15, 0], x: [0, 10, 0] }} 
            transition={{ duration: 6, delay: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 right-32 w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_5px_white]" 
          />
        </motion.div>
      </div>
    </section>
  );
}
