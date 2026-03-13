"use client";

import { motion } from "framer-motion";
import { Phone, Globe, MessageCircle } from "lucide-react";

export default function BookingContact() {
  return (
    <section className="relative w-full py-20 bg-black-deep border-t border-gold/20">
      <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16">
        
        {/* QR Booking */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center text-center p-8 rounded-2xl bg-white/[0.02] border border-white/5 shadow-[0_0_30px_rgba(212,175,55,0.05)]"
        >
          <h3 className="font-cinzel text-xl md:text-2xl text-gold-light mb-8 tracking-widest">
            Book Your Seat
          </h3>
          
          <div className="relative p-1 rounded-xl bg-gradient-to-br from-gold/50 to-gold/10 group mb-8">
            <div className="absolute inset-0 bg-gold/20 blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>
            <div className="relative w-48 h-48 bg-white/5 backdrop-blur-sm rounded-lg flex items-center justify-center p-2 z-10">
              {/* QR Code Placeholder */}
              <div className="w-full h-full border-2 border-gold/40 border-dashed flex items-center justify-center bg-transparent group-hover:border-gold transition-colors duration-300">
                <span className="font-poppins text-[10px] text-white/40 uppercase font-bold tracking-widest text-center group-hover:text-gold/80 transition-colors">QR Code<br/>Placeholder</span>
              </div>
              
              {/* Corner brackets */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-gold rounded-tl-lg pointer-events-none"></div>
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-gold rounded-tr-lg pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-gold rounded-bl-lg pointer-events-none"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-gold rounded-br-lg pointer-events-none"></div>
            </div>
          </div>
          
          <p className="font-poppins text-sm text-white/50 tracking-wider">
            Scan to book your pass now.
          </p>
        </motion.div>

        {/* Contact Info */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col justify-center gap-8 pl-0 md:pl-10"
        >
          <div className="mb-4">
            <h3 className="font-cinzel text-2xl md:text-3xl text-white tracking-widest mb-4 inline-block">
              Get In Touch
            </h3>
            <div className="w-20 h-[1px] bg-gold/50"></div>
          </div>
          
          <div className="space-y-8">
            <div className="flex items-center gap-6 group">
              <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center group-hover:bg-gold/20 transition-colors shadow-[0_0_15px_rgba(212,175,55,0.1)] group-hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                <Phone className="w-5 h-5 text-gold-light" />
              </div>
              <div className="flex flex-col gap-1 text-left">
                <a href="tel:9919904500" className="font-poppins text-white/70 hover:text-gold-light text-sm md:text-lg tracking-wider transition-colors">+91 99199 04500</a>
                <a href="tel:7311105831" className="font-poppins text-white/70 hover:text-gold-light text-sm md:text-lg tracking-wider transition-colors">+91 73111 05831</a>
              </div>
            </div>

            <div className="flex items-center gap-6 group">
              <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center group-hover:bg-gold/20 transition-colors shadow-[0_0_15px_rgba(212,175,55,0.1)] group-hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                <Globe className="w-5 h-5 text-gold-light" />
              </div>
              <div className="text-left">
                <a href="https://www.vsgoi.in" target="_blank" rel="noopener noreferrer" className="font-poppins text-white/70 hover:text-gold-light transition-colors text-sm md:text-lg tracking-wider">
                  www.vsgoi.in
                </a>
              </div>
            </div>

            <div className="flex items-center gap-6 group cursor-pointer pt-2">
               <motion.div 
                 whileHover={{ scale: 1.1 }}
                 className="w-12 h-12 rounded-full bg-[#25D366]/20 border border-[#25D366]/50 flex items-center justify-center shadow-[0_0_15px_rgba(37,211,102,0.2)]"
               >
                 <MessageCircle className="w-5 h-5 text-[#25D366]" />
               </motion.div>
               <span className="font-poppins text-white/70 group-hover:text-white tracking-widest text-xs md:text-sm uppercase transition-colors">Chat on WhatsApp</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
