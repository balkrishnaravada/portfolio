"use client";
import { useEffect, useRef, useState } from "react";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { portfolioData } from "@/lib/data";

const projectIcons: Record<string, string> = {
  analytics: "◈",
  cms: "⬡",
  commerce: "◎",
  board: "⊞",
  crypto: "◇",
  api: "⊕",
};

const accentMap: Record<string, { badge: string; hover: string; icon: string; tag: string }> = {
  cyan: {
    badge: "text-cyan-400 border-cyan-400/20 bg-cyan-400/5",
    hover: "hover:border-cyan-400/40 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_30px_rgba(34,211,238,0.08)]",
    icon: "text-cyan-400 bg-cyan-400/10",
    tag: "bg-cyan-400/10 text-cyan-300 border-cyan-400/20",
  },
  violet: {
    badge: "text-violet-400 border-violet-400/20 bg-violet-400/5",
    hover: "hover:border-violet-400/40 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_30px_rgba(139,92,246,0.08)]",
    icon: "text-violet-400 bg-violet-400/10",
    tag: "bg-violet-400/10 text-violet-300 border-violet-400/20",
  },
  emerald: {
    badge: "text-emerald-400 border-emerald-400/20 bg-emerald-400/5",
    hover: "hover:border-emerald-400/40 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_30px_rgba(52,211,153,0.08)]",
    icon: "text-emerald-400 bg-emerald-400/10",
    tag: "bg-emerald-400/10 text-emerald-300 border-emerald-400/20",
  },
};

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [animated, setAnimated] = useState(false);
  const [filter, setFilter] = useState<"all" | "featured">("all");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const displayed = filter === "featured"
    ? portfolioData.projects.filter((p) => p.featured)
    : portfolioData.projects;

  return (
    <section id="projects" ref={sectionRef} className="py-28 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_40%_at_50%_0%,rgba(34,211,238,0.04),transparent)]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="font-mono text-cyan-400 text-sm tracking-widest uppercase mb-4 block">
            03. Portfolio
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Featured{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-400">
              Projects
            </span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto mb-8">
            A selection of projects I'm proud of — from side experiments to
            production apps serving thousands of users.
          </p>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mb-8" />

          {/* Filter buttons */}
          <div className="inline-flex gap-1 p-1 bg-[#0c1120] border border-[#1a2540] rounded-lg">
            {(["all", "featured"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-5 py-2 text-sm font-mono rounded-md transition-all duration-300 capitalize ${
                  filter === f
                    ? "bg-cyan-400 text-[#050810] font-semibold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayed.map((project, i) => {
            const accent = accentMap[project.accent] || accentMap.cyan;
            return (
              <div
                key={project.title}
                className={`group relative bg-[#0c1120] border border-[#1a2540] rounded-xl overflow-hidden transition-all duration-500 ${accent.hover} hover:-translate-y-1`}
                style={{
                  opacity: animated ? 1 : 0,
                  transform: animated ? "translateY(0)" : "translateY(30px)",
                  transition: "opacity 0.6s ease, transform 0.6s ease, box-shadow 0.4s, border-color 0.4s",
                  transitionDelay: `${i * 80}ms`,
                }}
              >
                {/* Project visual header */}
                <div className="relative h-36 bg-gradient-to-br from-[#0a1020] to-[#0c1428] flex items-center justify-center overflow-hidden border-b border-[#1a2540]">
                  {/* Grid bg */}
                  <div
                    className="absolute inset-0 opacity-30"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(34,211,238,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.06) 1px, transparent 1px)",
                      backgroundSize: "30px 30px",
                    }}
                  />
                  {/* Icon */}
                  <span
                    className={`text-5xl font-display transition-transform duration-500 group-hover:scale-110 ${
                      accentMap[project.accent].icon.split(" ")[0]
                    }`}
                    style={{
                      filter: project.accent === "cyan"
                        ? "drop-shadow(0 0 16px rgba(34,211,238,0.6))"
                        : project.accent === "violet"
                        ? "drop-shadow(0 0 16px rgba(139,92,246,0.6))"
                        : "drop-shadow(0 0 16px rgba(52,211,153,0.6))",
                    }}
                  >
                    {projectIcons[project.image]}
                  </span>

                  {/* Featured badge */}
                  {project.featured && (
                    <span
                      className={`absolute top-3 right-3 px-2 py-0.5 text-xs font-mono rounded border ${accent.badge}`}
                    >
                      Featured
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-display text-base font-bold text-white mb-2 group-hover:text-cyan-100 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-2 py-0.5 text-xs font-mono rounded border ${accent.tag}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-white transition-colors"
                    >
                      <Github size={14} />
                      Code
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-cyan-400 transition-colors"
                      >
                        <ExternalLink size={14} />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* More projects CTA */}
        <div className="text-center mt-12">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-mono text-slate-400 hover:text-cyan-400 transition-colors duration-300 group"
          >
            <Github size={16} />
            View more on GitHub
            <ArrowRight
              size={14}
              className="group-hover:translate-x-1 transition-transform duration-300"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
