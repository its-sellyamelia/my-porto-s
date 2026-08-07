"use client";

import { useEffect, useRef, useState } from "react";

/* ── Reusable scroll-reveal hook ── */
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

export default function Contact() {
  const contactItems = [
    { icon: "📍", label: "Location", value: "Jakarta, Indonesia" },
    { icon: "✅", label: "Status", value: "Fresh graduate open to work & collaborate.", accent: true },
  ];

  const socialLinks = [
    {
      name: "Whatsapp",
      href: "https://wa.me/+6281374621641",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.031 0C5.385 0 0 5.385 0 12.031c0 2.115.552 4.143 1.6 5.96L0 24l6.19-1.624C7.946 23.322 9.954 23.9 12.031 23.9 18.677 23.9 24 18.515 24 11.869 24 5.223 18.677 0 12.031 0zm7.164 17.067c-.296.837-1.464 1.57-2.062 1.642-.516.062-1.155.12-3.411-.814-2.738-1.135-4.512-3.923-4.646-4.103-.133-.18-1.11-1.478-1.11-2.822 0-1.343.69-2.003.934-2.261.244-.258.532-.323.709-.323.177 0 .354 0 .509.008.163.008.384-.06.592.438.214.516.732 1.79.799 1.924.066.134.11.291.022.468-.088.177-.133.286-.265.441-.133.155-.278.337-.399.468-.133.143-.274.298-.118.566.155.268.69 1.139 1.482 1.844.981.874 1.82 1.144 2.107 1.287.288.143.454.12.624-.075.17-.195.732-.852.926-1.144.194-.292.388-.243.654-.148.266.095 1.684.793 1.972.937.288.143.477.214.544.334.066.12.066.696-.23 1.532z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/sellyamelia",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/imelzzzz/",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
      ),
    },
    {
      name: "GitHub",
      href: "https://github.com/its-sellyamelia",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path
            fillRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
  ];

  /* ── Section reveal refs ── */
  const heading   = useInView(0.2);
  const emailBtn  = useInView(0.2);
  const cards     = useInView(0.15);
  const socials   = useInView(0.1);

  return (
    <>
      <style>{`
        @keyframes floatA {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50%       { transform: translate(18px, -22px) scale(1.06); }
        }
        @keyframes floatB {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50%       { transform: translate(-14px, 20px) scale(1.08); }
        }
        @keyframes emailShine {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes dotBounce {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-5px); }
        }
      `}</style>

      <section id="contact" className="py-20 md:py-32 bg-white relative overflow-hidden">

        {/* ── Animated background blobs ── */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute top-16 left-[8%] w-72 h-72 bg-accent-teal/15 rounded-full filter blur-3xl"
            style={{ animation: "floatA 7s ease-in-out infinite" }}
          />
          <div
            className="absolute bottom-20 right-[6%] w-80 h-80 bg-brand-rosyGranite/10 rounded-full filter blur-3xl"
            style={{ animation: "floatB 9s ease-in-out infinite" }}
          />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-green-50 rounded-full filter blur-3xl opacity-40"
            style={{ animation: "floatA 11s ease-in-out infinite reverse" }}
          />
        </div>

        <div className="section-container relative z-10">
          <div className="max-w-4xl mx-auto text-center">

            {/* ── Heading ── */}
            <div
              ref={heading.ref}
              style={{
                transform: heading.inView ? "translateY(0)" : "translateY(32px)",
                opacity: heading.inView ? 1 : 0,
                transition: "transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94), opacity 0.8s ease",
              }}
            >
              {/* "What's Next?" label with animated dots */}
              <div className="flex items-center justify-center gap-1.5 mb-4">
                {["W","h","a","t","'","s"," ","N","e","x","t","?"].map((ch, i) => (
                  <span
                    key={i}
                    className="text-sm font-mono text-accent-teal uppercase tracking-widest font-bold"
                    style={
                      heading.inView
                        ? { animation: `dotBounce 1.2s ease ${i * 40}ms infinite`, display: "inline-block" }
                        : {}
                    }
                  >
                    {ch === " " ? "\u00a0" : ch}
                  </span>
                ))}
              </div>

              <h2 className="font-display font-black text-4xl md:text-6xl lg:text-7xl leading-tight mb-6 text-brand-black">
                Let&apos;s Work Together<span className="text-accent-teal">.</span>
              </h2>
              <p className="text-base md:text-xl text-brand-dimGrey leading-relaxed mb-12 font-body max-w-2xl mx-auto">
                I am always open to discussing relevant opportunities, new projects, creative ideas, or potential collaborations. Feel free to reach out.
              </p>
            </div>

            {/* ── Email Button ── */}
            <div
              ref={emailBtn.ref}
              className="flex justify-center items-center mb-16"
              style={{
                transform: emailBtn.inView ? "scale(1) translateY(0)" : "scale(0.88) translateY(20px)",
                opacity: emailBtn.inView ? 1 : 0,
                transition: "transform 0.65s cubic-bezier(0.34,1.56,0.64,1) 0.15s, opacity 0.6s ease 0.15s",
              }}
            >
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=sellyamelia.work@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-4 px-3 py-3 pr-6 md:px-4 md:py-4 md:pr-8 bg-brand-platinum border border-brand-alabasterGrey rounded-full text-brand-black hover:border-accent-teal hover:bg-accent-tealLight transition-all duration-300 shadow-sm hover:shadow-lg hover:-translate-y-0.5"
              >
                {/* Icon with spin on hover */}
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white flex items-center justify-center shadow-sm text-accent-teal group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300 flex-shrink-0">
                  <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="font-mono text-sm md:text-base lg:text-lg tracking-wide font-bold group-hover:text-accent-teal transition-colors duration-300">
                  sellyamelia.work@gmail.com
                </span>
              </a>
            </div>

            {/* ── Info Cards ── */}
            <div
              ref={cards.ref}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 max-w-2xl mx-auto mb-16"
            >
              {contactItems.map((item, i) => (
                <div
                  key={item.label}
                  className={`flex flex-col items-center p-6 rounded-3xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
                    item.accent
                      ? "bg-accent-tealLight border-accent-teal/30"
                      : "bg-brand-platinum border-brand-alabasterGrey"
                  }`}
                  style={{
                    transform: cards.inView ? "translateY(0)" : "translateY(30px)",
                    opacity: cards.inView ? 1 : 0,
                    transition: `transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94) ${i * 120}ms, opacity 0.5s ease ${i * 120}ms`,
                  }}
                >
                  {/* Icon with subtle bounce on appear */}
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center text-2xl mb-4 bg-white shadow-sm"
                    style={
                      cards.inView
                        ? { animation: `dotBounce 2.5s ease ${600 + i * 200}ms infinite` }
                        : {}
                    }
                  >
                    {item.icon}
                  </div>
                  <p className="text-xs text-brand-rosyGranite font-mono uppercase tracking-widest mb-1">{item.label}</p>
                  <p className="text-sm md:text-base font-bold text-brand-black text-center">{item.value}</p>
                </div>
              ))}
            </div>

            {/* ── Social Links ── */}
            <div
              ref={socials.ref}
              className="pt-10 border-t border-brand-alabasterGrey max-w-3xl mx-auto"
              style={{
                transform: socials.inView ? "translateY(0)" : "translateY(24px)",
                opacity: socials.inView ? 1 : 0,
                transition: "transform 0.7s ease 0.1s, opacity 0.7s ease 0.1s",
              }}
            >
              <p className="text-xs font-mono text-brand-rosyGranite uppercase tracking-widest mb-6">
                Let&apos;s Connect on Social Media
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                {socialLinks.map((s, i) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-brand-alabasterGrey bg-white text-sm font-mono text-brand-dimGrey hover:border-accent-teal hover:text-accent-teal hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group"
                    style={{
                      transform: socials.inView ? "translateY(0) scale(1)" : "translateY(16px) scale(0.9)",
                      opacity: socials.inView ? 1 : 0,
                      transition: `transform 0.5s cubic-bezier(0.34,1.56,0.64,1) ${i * 80}ms, opacity 0.4s ease ${i * 80}ms`,
                    }}
                  >
                    <span className="text-brand-dimGrey group-hover:text-accent-teal group-hover:scale-110 transition-all duration-300 flex items-center justify-center">
                      {s.icon}
                    </span>
                    <span className="font-semibold">{s.name}</span>
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
