import Image from "next/image";

const brands = [
  { name: "Front End Developer", icon: "💻" },
  { name: "Back End Developer", icon: "⚙️" },
  { name: "Performance & Testing", icon: "⚡" },
  { name: "Data Analyst", icon: "📈" },
  { name: "Data Engineer", icon: "🗄️" },
  { name: "Database Administrator", icon: "🖥️" },
  { name: "Dashboard & Report Analyst", icon: "📊" },
  { name: "UI/UX Design", icon: "🎨" },
];

export default function Hero() {
  return (
    <section id="profile" className="pt-10 md:pt-16 pb-0 overflow-hidden relative">
      <div className="section-container relative z-10">
        {/* Mobile Badge */}
        <div className="flex justify-center lg:hidden mb-10">
          <div className="inline-flex items-center gap-2.5 bg-accent-tealLight border border-accent-teal/30 px-5 py-2.5 rounded-full">
            <span className="w-2.5 h-2.5 rounded-full bg-accent-teal animate-pulse" />
            <span className="text-[10px] sm:text-xs font-mono font-bold text-accent-teal uppercase tracking-widest">Hi, Welcome to my portfolio</span>
          </div>
        </div>

        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left: Minimal Text */}
          <div className="flex-1 text-center lg:text-left w-full mt-4 lg:mt-0">
            <div className="hidden lg:inline-flex items-center gap-2.5 bg-accent-tealLight border border-accent-teal/30 px-5 py-2.5 rounded-full mb-8">
              <span className="w-2.5 h-2.5 rounded-full bg-accent-teal animate-pulse" />
              <span className="text-xs font-mono font-bold text-accent-teal uppercase tracking-widest">Hi, Welcome to my portfolio </span>
            </div>

            <h1 className="font-display font-black text-[2.75rem] leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem] text-brand-black tracking-tight mb-4 md:mb-5">
              Selly
              <br />
              Amelia<span className="text-accent-teal">.</span>
            </h1>

            <p className="font-display font-medium text-base sm:text-lg md:text-xl text-brand-dimGrey mb-6 md:mb-8 max-w-xl mx-auto lg:mx-0">IT Programmer & Data Analyst</p>

            <div className="flex flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-10 w-full max-w-sm mx-auto lg:mx-0 lg:max-w-none">
              <a href="#projects" className="btn-primary flex justify-center items-center py-3.5 px-4 sm:px-8 text-sm sm:text-base flex-1 lg:flex-none text-center rounded-full whitespace-nowrap">
                View Project
              </a>
              <a
                href="#contact"
                className="btn-outline flex justify-center items-center py-3.5 px-4 sm:px-8 text-sm sm:text-base flex-1 lg:flex-none text-center rounded-full hover:bg-brand-black hover:text-white hover:border-brand-black transition-colors duration-300 whitespace-nowrap"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* Right: Full Image */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[280px] sm:max-w-[360px] lg:max-w-[400px] xl:max-w-[440px] aspect-[4/5] flex-shrink-0 mx-auto lg:mx-0">
              {/* Decorative backgrounds */}
              <div className="absolute inset-0 bg-brand-alabasterGrey rounded-3xl translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 transition-transform duration-700"></div>
              <div className="absolute inset-0 border-2 border-accent-teal rounded-3xl -translate-x-2 -translate-y-2 sm:-translate-x-3 sm:-translate-y-3"></div>

              {/* Main Image */}
              <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-xl bg-brand-platinum">
                <Image src="/my-poto.png" alt="Selly Amelia" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 440px" className="object-cover object-top hover:scale-105 transition-transform duration-700 ease-out" priority />
              </div>

              {/* Floating badges */}
              <div
                className="absolute -bottom-4 -left-2 sm:-bottom-6 sm:-left-6 md:-bottom-8 md:-left-10 bg-white/95 backdrop-blur-md px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl shadow-xl border border-brand-alabasterGrey flex items-center gap-2.5 sm:gap-3 animate-bounce"
                style={{ animationDuration: "3s" }}
              >
                <span className="text-xl sm:text-2xl md:text-3xl">💻</span>
                <div>
                  <p className="text-[9px] sm:text-[10px] md:text-xs font-mono text-brand-dimGrey uppercase tracking-wider">Tech</p>
                  <p className="font-bold font-display text-xs sm:text-sm text-brand-black">Enthusiast</p>
                </div>
              </div>

              <div
                className="absolute top-6 -right-2 sm:top-10 sm:-right-6 md:top-16 md:-right-8 bg-white/95 backdrop-blur-md px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl shadow-xl border border-brand-alabasterGrey flex items-center gap-2.5 sm:gap-3 animate-bounce"
                style={{ animationDuration: "4s", animationDelay: "1s" }}
              >
                <span className="text-xl sm:text-2xl md:text-3xl">📊</span>
                <div>
                  <p className="text-[9px] sm:text-[10px] md:text-xs font-mono text-brand-dimGrey uppercase tracking-wider">Data</p>
                  <p className="font-bold font-display text-xs sm:text-sm text-brand-black">Driven</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skills Marquee - Attractive Chips */}
      <div className="mt-24 md:mt-32 xl:mt-40 w-full bg-brand-platinum/50 border-y border-brand-alabasterGrey py-8 md:py-10 overflow-hidden relative">
        {/* Gradient overlays for smooth fading edges */}
        <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        <div className="flex gap-4 md:gap-6 animate-marquee whitespace-nowrap items-center w-max" style={{ animationDuration: "25s" }}>
          {Array(4)
            .fill(brands)
            .flat()
            .map((b, i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-6 py-3 md:px-8 md:py-4 bg-white border border-brand-alabasterGrey rounded-full shadow-sm hover:shadow-md hover:border-accent-teal/40 hover:bg-accent-tealLight/50 transition-all duration-300 cursor-default group flex-shrink-0"
              >
                <span className="text-xl md:text-2xl lg:text-3xl group-hover:scale-110 transition-transform duration-300 drop-shadow-sm">{b.icon}</span>
                <span className="font-display font-bold text-sm md:text-base lg:text-lg text-brand-dimGrey group-hover:text-brand-black transition-colors tracking-wide uppercase">{b.name}</span>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
