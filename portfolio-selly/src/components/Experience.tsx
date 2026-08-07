"use client";

import { useEffect, useRef, useState } from "react";

const experiences = [
  {
    id: 1,
    type: "Intensive Bootcamp 2 Weeks",
    role: "Data Analyst",
    company: "KarirNex by PT Ebiz Karisma Internasional",
    year: "2026",
    description:
      "Completed an intensive Data Analyst bootcamp focused on data processing, cleaning, analysis, and visualization using Excel, SQL, Python, Google BigQuery, Google Colab, and Google Looker Studio. Learned data collection, data cleansing, data operations, and interactive dashboard creation to support data-driven decision-making.",
    icon: "📈",
    color: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    pulseColor: "rgba(22,163,74,0.25)",
  },
  {
    id: 2,
    type: "Intensive Bootcamp 2 Weeks",
    role: "Microsoft Excel",
    company: "KarirNex by PT Ebiz Karisma Internasional",
    year: "2026",
    description:
      "Completed an intensive, advanced data processing program using Microsoft Excel at the Expert level, covering Data Cells & Ranges, Worksheets & Workbooks, Tables & Table Data, Formulas & Functions, Conditional Formatting, Chart Management, Data Validation, Pivot Tables, and Basic Macro VBA.",
    icon: "📈",
    color: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    pulseColor: "rgba(22,163,74,0.25)",
  },
  {
    id: 3,
    type: "Internship",
    role: "IT Programmer",
    company: "PT TRANS INDONESIA SUPERKORIDOR",
    year: "Oct 2025 - Apr 2026",
    description:
      "Built a web-based Network Activation System (Deployment Aktivasi Jaringan) to manage project workflows from initial registration through to integration into the company's asset inventory.",
    icon: "💻",
    color: "text-accent-teal",
    bgColor: "bg-accent-tealLight",
    borderColor: "border-accent-teal/30",
    pulseColor: "rgba(27,188,176,0.25)",
  },
  {
    id: 4,
    type: "Internship",
    role: "Web Developer",
    company: "Telkom Satelit Indonesia (Telkomsat)",
    year: "Mar 2025 - Jun 2025",
    description:
      "Building a web-based internship management application (ITsat) to manage internship data in the company's IT division.",
    icon: "💻",
    color: "text-accent-teal",
    bgColor: "bg-accent-tealLight",
    borderColor: "border-accent-teal/30",
    pulseColor: "rgba(27,188,176,0.25)",
  },
  {
    id: 5,
    type: "Education",
    role: "Associate Degree (D3) of Informatics Management",
    company: "Politeknik Negeri Lampung",
    year: "2022 - 2025",
    icon: "🎓",
    color: "text-orange-500",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200",
    pulseColor: "rgba(249,115,22,0.25)",
  },
];

/* ── Reusable hook: fires once when element enters viewport ── */
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

/* ── Animated growing vertical line ── */
function AnimatedLine() {
  const { ref, inView } = useInView(0.05);

  return (
    <div
      ref={ref}
      className="absolute left-6 md:left-8 top-0 bottom-0 w-px overflow-hidden"
      style={{ background: "transparent" }}
    >
      {/* Static base line (faint) */}
      <div className="absolute inset-0 bg-brand-alabasterGrey" />
      {/* Animated progress line */}
      <div
        className="absolute top-0 left-0 w-full bg-gradient-to-b from-accent-teal via-green-400 to-orange-400"
        style={{
          height: inView ? "100%" : "0%",
          transition: "height 2s cubic-bezier(0.4, 0, 0.2, 1)",
          opacity: 0.6,
        }}
      />
    </div>
  );
}

/* ── Individual timeline item ── */
function ExperienceItem({
  exp,
  index,
}: {
  exp: (typeof experiences)[0];
  index: number;
}) {
  const { ref, inView } = useInView(0.1);

  const delay = index * 150;

  return (
    <div
      ref={ref}
      className="relative flex items-start gap-6 md:gap-8 group"
    >
      {/* Timeline Node / Icon */}
      <div className="relative z-10 flex-shrink-0">
        {/* Pulse ring */}
        <span
          className="absolute inset-0 rounded-full"
          style={{
            background: exp.pulseColor,
            transform: inView ? "scale(1.6)" : "scale(0.8)",
            opacity: inView ? 0 : 0,
            transition: `transform 0.6s ease ${delay + 300}ms, opacity 0.6s ease ${delay + 300}ms`,
            animation: inView
              ? `exp-pulse 2.4s ease-out ${delay + 400}ms both`
              : "none",
          }}
        />
        {/* Icon circle */}
        <div
          className={`w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center border-4 border-white ${exp.bgColor} shadow-sm group-hover:scale-110 transition-transform duration-300`}
          style={{
            transform: inView ? "scale(1)" : "scale(0.4)",
            opacity: inView ? 1 : 0,
            transition: `transform 0.5s cubic-bezier(0.34,1.56,0.64,1) ${delay + 100}ms, opacity 0.4s ease ${delay + 100}ms`,
          }}
        >
          <span className="text-xl md:text-2xl">{exp.icon}</span>
        </div>
      </div>

      {/* Content Card */}
      <div
        className="flex-1 pt-1 md:pt-3"
        style={{
          transform: inView ? "translateX(0)" : "translateX(40px)",
          opacity: inView ? 1 : 0,
          transition: `transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94) ${delay + 200}ms, opacity 0.5s ease ${delay + 200}ms`,
        }}
      >
        <div
          className={`card p-6 md:p-8 border-l-4 ${exp.borderColor} transition-all duration-300`}
          style={{
            boxShadow: "0 1px 3px 0 rgba(0,0,0,0.06)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLDivElement).style.boxShadow =
              "0 8px 30px rgba(0,0,0,0.10)";
            (e.currentTarget as HTMLDivElement).style.transform =
              "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLDivElement).style.boxShadow =
              "0 1px 3px 0 rgba(0,0,0,0.06)";
            (e.currentTarget as HTMLDivElement).style.transform =
              "translateY(0)";
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
            <div className="inline-flex items-center gap-2">
              <span
                className={`text-xs font-mono font-bold uppercase tracking-wide ${exp.color}`}
              >
                {exp.type}
              </span>
              <span className="w-1 h-1 rounded-full bg-brand-alabasterGrey" />
              <span className="text-xs font-mono text-brand-rosyGranite">
                {exp.year}
              </span>
            </div>
          </div>

          <h3 className="font-display font-bold text-xl text-brand-black mb-1">
            {exp.role}
          </h3>
          <p className="text-sm font-semibold text-brand-dimGrey mb-4">
            {exp.company}
          </p>

          {exp.description && (
            <p className="text-sm text-brand-dimGrey leading-relaxed font-body">
              {exp.description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Section heading with reveal animation ── */
function AnimatedHeading() {
  const { ref, inView } = useInView(0.3);

  return (
    <div
      ref={ref}
      className="max-w-2xl mx-auto text-center mb-12 md:mb-16"
      style={{
        transform: inView ? "translateY(0)" : "translateY(24px)",
        opacity: inView ? 1 : 0,
        transition: "transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94), opacity 0.7s ease",
      }}
    >
      <p className="text-xs font-mono text-brand-rosyGranite uppercase tracking-widest mb-3">
        Career Journey
      </p>
      <h2 className="font-display font-extrabold text-3xl md:text-4xl leading-tight text-brand-black mb-4">
        Experience Roadmap
      </h2>
      <p className="text-sm text-brand-dimGrey leading-relaxed font-body">
        A summary of my professional journey, starting from my academic years,
        followed by internships and bootcamps I have completed, up to the
        present.
      </p>
    </div>
  );
}

export default function Experience() {
  return (
    <>
      {/* Keyframe for the pulse ring animation */}
      <style>{`
        @keyframes exp-pulse {
          0%   { transform: scale(0.8); opacity: 0.7; }
          60%  { transform: scale(1.8); opacity: 0.15; }
          100% { transform: scale(2.2); opacity: 0; }
        }
      `}</style>

      <section id="experience" className="py-16 md:py-24 bg-brand-platinum/30">
        <div className="section-container">
          {/* Heading */}
          <AnimatedHeading />

          {/* Timeline / Roadmap */}
          <div className="max-w-3xl mx-auto relative">
            {/* Animated vertical line */}
            <AnimatedLine />

            <div className="space-y-8 md:space-y-12">
              {experiences.map((exp, index) => (
                <ExperienceItem key={exp.id} exp={exp} index={index} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
