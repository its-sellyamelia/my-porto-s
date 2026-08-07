export default function Footer() {
  return (
    <footer className="relative bg-white py-10 md:py-16 overflow-hidden border-t border-brand-alabasterGrey/50">
      {/* Subtle Bottom Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-40 bg-accent-teal/5 blur-[80px] rounded-t-full pointer-events-none"></div>

      <div className="section-container relative z-10 flex justify-center items-center">
        {/* Premium Copyright Badge */}
        <div className="w-[90%] sm:w-auto inline-flex items-center justify-center p-[1px] rounded-3xl sm:rounded-full bg-gradient-to-r from-transparent via-accent-teal/40 to-transparent overflow-hidden group hover:via-accent-teal/70 transition-all duration-700 hover:shadow-lg hover:shadow-accent-teal/10 cursor-default mx-auto text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 px-6 py-4 sm:px-10 sm:py-4 bg-white/95 backdrop-blur-md rounded-3xl sm:rounded-full border border-white/50 w-full">
            {/* Blinking Dot */}
            <div className="relative flex items-center justify-center flex-shrink-0 mb-1 sm:mb-0">
              <span className="absolute w-3 h-3 rounded-full bg-accent-teal opacity-40 animate-ping"></span>
              <span className="relative w-1.5 h-1.5 rounded-full bg-accent-teal"></span>
            </div>
            
            {/* Text */}
            <p className="text-[10px] sm:text-xs md:text-sm font-mono text-brand-dimGrey tracking-widest uppercase text-center leading-relaxed">
              <span className="font-bold text-brand-black">© 2026</span> Portfolio by <span className="font-bold font-display text-accent-teal group-hover:text-brand-black transition-colors duration-500 block sm:inline mt-1 sm:mt-0">Selly Amelia</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
