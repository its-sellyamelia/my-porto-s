const skills = [
  { category: "Languages", items: ["PHP", "TypeScript", "JavaScript", "SQL", "Python", "Java", "VBA"] },
  { category: "Frameworks", items: ["Next.js", "React", "Vue.js", "Laravel", "CodeIgniter 4", "FastAPI", "Node.js", "TailwindCSS"] },
  { category: "Data & Visualization", items: ["Pandas", "Streamlit", "Tableau", "Power BI", "Google Looker Studio", "Excel"] },
  { category: "Tools", items: ["Git", "GitHub", "GitLab", "Docker", "Podman", "MySQL", "MSSQL", "PostgreSQL", "Redis", "FrankenPHP", "RabbitMq", "Google BigQuery"] },
  { category: "Performance & Testing", items: ["Apache JMeter", "PHP Unit", "Pest PHP", "Cypress", "Postman"] },
];

export default function About() {
  return (
    <section id="about" className="pt-16 pb-16 md:pt-24 md:pb-24">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-start">
          {/* Left — Bio */}
          <div>
            <p className="text-xs font-mono text-brand-rosyGranite uppercase tracking-widest mb-3">About me</p>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl leading-tight mb-6 text-brand-black">
              A programmer who
              <br />
              <span className="text-accent-teal">thinks with data.</span>
            </h2>

            <div className="space-y-4 text-sm text-brand-dimGrey leading-relaxed font-body">
              <p>
                Hello! I am <strong className="text-brand-black font-semibold">Selly Amelia</strong>, an IT Programmer and Data Analyst. I am deeply passionate about building digital solutions that not only function flawlessly but are also
                driven by data-backed insights.
              </p>
              <p>
                My career journey began as a programmer, and I subsequently expanded my expertise into data processing and analytics. This dual background enables me to approach problem-solving from two distinct perspectives:{" "}
                <span className="italic font-semibold text-brand-black">technical</span> and <span className="italic font-semibold text-brand-black">analytical</span>.
              </p>
              <p>I am highly enthusiastic about contributing to the tech industry, and I remain committed to continuous learning to tackle future technological challenges.</p>
            </div>
          </div>

          {/* Right — Skills */}
          <div>
            <p className="text-xs font-mono text-brand-rosyGranite uppercase tracking-widest mb-6">Tech Stack</p>
            <div className="space-y-5">
              {skills.map((group) => (
                <div key={group.category}>
                  <p className="text-xs font-mono text-brand-dimGrey mb-3 font-semibold uppercase tracking-wide">{group.category}</p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 bg-white border border-brand-alabasterGrey rounded-lg text-xs font-mono text-brand-black hover:border-accent-teal hover:text-accent-teal hover:bg-accent-tealLight transition-all duration-200 cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Currently learning */}
            <div className="mt-8 p-5 rounded-2xl bg-accent-teal/10 border border-accent-teal/20">
              <p className="text-xs font-mono text-accent-teal uppercase tracking-widest mb-2 font-semibold">🌱 Currently Learning</p>
              <p className="text-sm text-brand-dimGrey leading-relaxed font-body">Continuously learning emerging technologies and modern IT tools for future professional development.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
