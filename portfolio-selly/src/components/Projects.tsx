"use client";

import { useState, useEffect, useCallback } from "react";

type Project = {
  id: number;
  title: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  color: string;
  accentColor: string;
  images?: string[]; // ← now supports multiple images
};

const projects: Project[] = [
  {
    id: 1,
    title: "Deployment Aktivasi Jaringan",
    category: "WEB APP",
    year: "2026",
    description: "Developing a web-based network activation system using the Laravel 12 framework and Vue, covering the end-to-end workflow from project registration to incorporation into the company's asset inventory.",
    tags: ["PHP", "TypeScript", "Laravel 12", "TailwindCSS", "MySQL", "RabbitMQ", "FrankenPHP", "Docker"],
    color: "bg-gradient-to-br from-green-100 to-emerald-200",
    accentColor: "text-emerald-700",
    images: ["/logindep.png", "/dep1.png"],
  },
  {
    id: 2,
    title: "Internship ITsat",
    category: "WEB APP",
    year: "2025",
    description: "Building an internship management application for the internship management needs of interns in the IT division, so that monitoring and management of user data can be structured and directed.",
    tags: ["Laravel 12", "PHP", "MySql", "TailwindCSS", "AJAX", "jQuery"],
    color: "bg-gradient-to-br from-blue-100 to-sky-200",
    accentColor: "text-sky-700",
    images: ["/logintsat.png", "/tsat1.png"],
  },
  {
    id: 3,
    title: "Data-Driven Furniture Sales",
    category: "Dashboard Performance",
    year: "2026",
    description: "Creating a dashboard to visualize furniture sales data and analyze trends to support decision-making based on accurate and real-time information.",
    tags: ["Google Locker Studio", "Google Big Query", "SQL"],
    color: "bg-gradient-to-br from-purple-100 to-violet-200",
    accentColor: "text-violet-700",
    images: ["/dashboard-furniture.png"],
  },
  {
    id: 4,
    title: "E-Voting LKBB Elevate Legion competition organized by SMPN 11 Bogor",
    category: "WEB APP",
    year: "2025",
    description: 'Developed an e-voting application for the "Most Popular School" selection in the LKBB Elevate Legion competition organized by SMPN 11 Bogor.',
    tags: ["React", "Node.js", "Javascript", "MySql", "TailwindCSS", "Midtrans Payment Gateway"],
    color: "bg-gradient-to-br from-orange-100 to-amber-200",
    accentColor: "text-amber-700",
    images: ["/loginevote.png", "/evote1.png"],
  },
];

/* ────────────────────────────────────────────────
   Image Gallery Modal — supports multiple images
──────────────────────────────────────────────── */
function GalleryModal({ images, title, initialIndex = 0, onClose }: { images: string[]; title: string; initialIndex?: number; onClose: () => void }) {
  const [current, setCurrent] = useState(initialIndex);
  const total = images.length;

  const prev = useCallback(() => setCurrent((c) => (c - 1 + total) % total), [total]);
  const next = useCallback(() => setCurrent((c) => (c + 1) % total), [total]);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [prev, next, onClose]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4" style={{ backgroundColor: "rgba(0,0,0,0.82)", backdropFilter: "blur(10px)" }} onClick={onClose}>
      <div className="relative w-full max-w-5xl flex flex-col rounded-2xl overflow-hidden shadow-2xl" style={{ animation: "modalIn 0.25s ease" }} onClick={(e) => e.stopPropagation()}>
        {/* ── Modal Header ── */}
        <div className="flex items-center justify-between px-5 py-3 bg-white/10 backdrop-blur-sm border-b border-white/15 flex-shrink-0">
          <p className="text-sm font-mono font-medium text-white truncate pr-4">{title}</p>
          <div className="flex items-center gap-3">
            {total > 1 && (
              <span className="text-xs font-mono text-white/60">
                {current + 1} / {total}
              </span>
            )}
            <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/35 text-white transition-colors text-lg leading-none" aria-label="Close">
              ×
            </button>
          </div>
        </div>

        {/* ── Main Image Area ── */}
        <div className="relative bg-black flex items-center justify-center" style={{ minHeight: "320px", maxHeight: "72vh" }}>
          <img key={current} src={images[current]} alt={`${title} — screenshot ${current + 1}`} className="w-full h-auto max-h-[72vh] object-contain" style={{ animation: "imgFade 0.22s ease" }} />

          {/* Prev / Next — only shown when multiple images */}
          {total > 1 && (
            <>
              <button
                onClick={prev}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-black/40 hover:bg-black/70 text-white text-xl transition-all duration-200 hover:scale-110 backdrop-blur-sm border border-white/20"
                aria-label="Previous image"
              >
                ‹
              </button>
              <button
                onClick={next}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-black/40 hover:bg-black/70 text-white text-xl transition-all duration-200 hover:scale-110 backdrop-blur-sm border border-white/20"
                aria-label="Next image"
              >
                ›
              </button>
            </>
          )}
        </div>

        {/* ── Thumbnail Strip — only shown when multiple images ── */}
        {total > 1 && (
          <div className="flex items-center justify-center gap-2 px-4 py-3 bg-black/60 backdrop-blur-sm flex-wrap">
            {images.map((src, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-14 h-10 rounded-lg overflow-hidden border-2 transition-all duration-200 flex-shrink-0 ${
                  i === current ? "border-accent-teal scale-105 opacity-100" : "border-white/20 opacity-50 hover:opacity-80 hover:border-white/50"
                }`}
                aria-label={`View screenshot ${i + 1}`}
              >
                <img src={src} alt="" className="w-full h-full object-cover object-top" />
              </button>
            ))}
          </div>
        )}

        {/* ── Dot indicators ── */}
        {total > 1 && (
          <div className="flex items-center justify-center gap-1.5 py-2 bg-black/60">
            {images.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)} className={`rounded-full transition-all duration-300 ${i === current ? "w-4 h-1.5 bg-accent-teal" : "w-1.5 h-1.5 bg-white/30 hover:bg-white/60"}`} />
            ))}
          </div>
        )}

        {/* ── Keyboard hint ── */}
        {total > 1 && <div className="text-center py-2 bg-black/50 text-[10px] font-mono text-white/35 tracking-wider">← → to navigate · ESC to close</div>}
      </div>

      <style>{`
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.94) translateY(14px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes imgFade {
          from { opacity: 0; transform: scale(0.97); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}

/* ────────────────────────────────────────────────
   Main Section
──────────────────────────────────────────────── */
export default function Projects() {
  const [modal, setModal] = useState<{ images: string[]; title: string; index: number } | null>(null);

  const openModal = (images: string[], title: string, index = 0) => setModal({ images, title, index });
  const closeModal = () => setModal(null);

  return (
    <>
      <section id="projects" className="py-16 md:py-24 bg-white">
        <div className="section-container">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <p className="text-xs font-mono text-brand-rosyGranite uppercase tracking-widest mb-2">Projects</p>
              <h2 className="font-display font-extrabold text-3xl md:text-4xl text-brand-black">Selected Projects</h2>
            </div>
          </div>

          {/* Featured project */}
          <div className="card overflow-hidden mb-4 group">
            <div
              className={`${projects[0].color} h-48 md:h-64 relative flex items-center justify-center overflow-hidden ${projects[0].images?.length ? "cursor-zoom-in" : ""}`}
              onClick={() => projects[0].images?.length && openModal(projects[0].images, projects[0].title)}
            >
              {projects[0].images?.length ? (
                <img src={projects[0].images[0]} alt={projects[0].title} className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
              ) : (
                <div className="text-center select-none">
                  <div className={`text-6xl md:text-8xl font-display font-black ${projects[0].accentColor} opacity-20`}>{projects[0].title.split(" ")[0]}</div>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4">
                <div className="px-4 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-xs font-mono font-medium text-white border border-white/30">Featured Project</div>
              </div>
              {/* Image count badge */}
              {projects[0].images && projects[0].images.length > 1 && (
                <div className="absolute bottom-4 right-4 px-3 py-1.5 bg-black/50 backdrop-blur-sm rounded-full text-xs font-mono text-white border border-white/20">{projects[0].images.length}</div>
              )}
              {projects[0].images?.length ? (
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="px-3 py-1.5 bg-white/80 backdrop-blur-sm rounded-full text-xs font-mono font-medium text-brand-black border border-white/50">🔍 View</div>
                </div>
              ) : null}
            </div>
            <div className="p-6 md:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <p className="text-xs font-mono text-brand-rosyGranite uppercase tracking-widest">{projects[0].category}</p>
                <p className="text-xs font-mono text-brand-rosyGranite">{projects[0].year}</p>
              </div>
              <h3 className="font-display font-bold text-xl md:text-2xl text-brand-black mb-2">{projects[0].title}</h3>
              <p className="text-sm text-brand-dimGrey leading-relaxed mb-5 max-w-2xl">{projects[0].description}</p>
              <div className="flex flex-wrap gap-2">
                {projects[0].tags.map((tag) => (
                  <span key={tag} className="tag-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Grid of remaining projects */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.slice(1).map((project) => (
              <div key={project.id} className="card overflow-hidden group hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                <div
                  className={`${project.color} h-36 md:h-40 relative flex items-center justify-center overflow-hidden ${project.images?.length ? "cursor-zoom-in" : ""}`}
                  onClick={() => project.images?.length && openModal(project.images, project.title)}
                >
                  {project.images?.length ? (
                    <>
                      <img src={project.images[0]} alt={project.title} className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300 flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-3 py-1.5 bg-white/80 backdrop-blur-sm rounded-full text-xs font-mono font-medium text-brand-black">🔍 View</span>
                      </div>
                      {/* Multi-image badge */}
                      {project.images.length > 1 && <div className="absolute top-2 right-2 px-2 py-1 bg-black/50 backdrop-blur-sm rounded-full text-[10px] font-mono text-white">{project.images.length}</div>}
                    </>
                  ) : (
                    <span className={`font-display font-black text-5xl ${project.accentColor} opacity-20 select-none`}>{project.title.split(" ")[0]}</span>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-xs font-mono text-brand-rosyGranite uppercase tracking-widest">{project.category}</p>
                    <p className="text-xs font-mono text-brand-rosyGranite">{project.year}</p>
                  </div>
                  <h3 className="font-display font-bold text-base text-brand-black mb-2">{project.title}</h3>
                  <p className="text-sm text-brand-dimGrey leading-relaxed mb-4 line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="tag-chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Modal */}
      {modal && <GalleryModal images={modal.images} title={modal.title} initialIndex={modal.index} onClose={closeModal} />}
    </>
  );
}
