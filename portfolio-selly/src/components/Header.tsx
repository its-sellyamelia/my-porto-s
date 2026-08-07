"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

const navLinks = [
  { label: "Profile", href: "#profile" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("profile");

  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace("#", ""));

    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        {
          rootMargin: "-30% 0px -60% 0px", // triggers when section is roughly in the middle of viewport
          threshold: 0,
        }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-brand-platinum/90 backdrop-blur-md">
      <div className="section-container">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <a href="#profile" className="flex items-center gap-2.5 group flex-shrink-0">
            <div className="w-8 h-8 rounded-full overflow-hidden ring-1 ring-brand-alabasterGrey transition-transform duration-200 group-hover:scale-105">
              <Image src="/my-poto.png" alt="Selly Amelia" width={32} height={32} className="w-full h-full object-cover object-top" />
            </div>
            <span className="font-display font-semibold text-sm tracking-widest uppercase text-brand-black">It's Me</span>
          </a>

          {/* Desktop Nav — center */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-body rounded-full transition-all duration-300 ${
                    isActive ? "text-accent-teal bg-accent-tealLight font-semibold" : "text-brand-dimGrey hover:text-brand-black hover:bg-brand-alabasterGrey/60"
                  }`}
                >
                  {link.label}
                  {/* Active indicator dot */}
                  {isActive && <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent-teal" />}
                </a>
              );
            })}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <a href="#contact" className="hidden md:inline-flex items-center gap-2 bg-brand-black text-white px-5 py-2.5 rounded-full font-display font-semibold text-sm hover:bg-brand-dimGrey transition-colors duration-200">
              Let's Connect
            </a>

            {/* Hamburger — mobile only */}
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5 rounded-full hover:bg-brand-alabasterGrey transition-colors duration-200" aria-label="Toggle menu">
              <span className={`block w-5 h-0.5 bg-brand-black rounded-full transition-all duration-300 origin-center ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block w-5 h-0.5 bg-brand-black rounded-full transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
              <span className={`block w-5 h-0.5 bg-brand-black rounded-full transition-all duration-300 origin-center ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${menuOpen ? "max-h-96 opacity-100 pb-5" : "max-h-0 opacity-0"}`}>
          <div className="border-t border-brand-alabasterGrey pt-4 flex flex-col gap-1">
            {navLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`px-3 py-2.5 text-sm font-body rounded-xl transition-colors ${isActive ? "text-accent-teal bg-accent-tealLight font-semibold" : "text-brand-dimGrey hover:text-brand-black hover:bg-brand-alabasterGrey/60"}`}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="pt-3 mt-1 border-t border-brand-alabasterGrey">
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 bg-brand-black text-white px-5 py-2.5 rounded-full font-display font-semibold text-sm hover:bg-brand-dimGrey transition-colors duration-200"
              >
                Let's Connect
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
