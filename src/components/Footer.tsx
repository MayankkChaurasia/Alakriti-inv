export default function Footer() {
  return (
    <footer className="w-full bg-[#030303] py-8 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="flex flex-col items-center md:items-start">
          <p className="font-cinzel text-white/40 text-sm tracking-widest mb-2">
            © Volakranti 2026
          </p>
          <p className="font-poppins text-white/30 text-[10px] md:text-xs tracking-wider uppercase text-center md:text-left">
            Dr. Virendra Swarup Group of Institutions
          </p>
        </div>

        <div>
          <a href="https://www.vsgoi.in" target="_blank" rel="noopener noreferrer" className="font-poppins text-gold/60 hover:text-gold text-xs tracking-[0.2em] transition-colors border-b border-transparent hover:border-gold/30 pb-1">
            VISIT WEBSITE
          </a>
        </div>
      </div>
    </footer>
  );
}
