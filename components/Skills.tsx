"use client";
import { useEffect, useRef, useState } from "react";
import { portfolioData } from "@/lib/data";

const colorMap: Record<string, { bar: string; glow: string; badge: string; dot: string }> = {
  cyan: {
    bar: "bg-gradient-to-r from-cyan-500 to-cyan-300",
    glow: "shadow-[0_0_12px_rgba(34,211,238,0.5)]",
    badge: "border-cyan-400/30 bg-cyan-400/10 text-cyan-400",
    dot: "bg-cyan-400",
  },
  violet: {
    bar: "bg-gradient-to-r from-violet-500 to-violet-300",
    glow: "shadow-[0_0_12px_rgba(139,92,246,0.5)]",
    badge: "border-violet-400/30 bg-violet-400/10 text-violet-400",
    dot: "bg-violet-400",
  },
  emerald: {
    bar: "bg-gradient-to-r from-emerald-500 to-emerald-300",
    glow: "shadow-[0_0_12px_rgba(52,211,153,0.5)]",
    badge: "border-emerald-400/30 bg-emerald-400/10 text-emerald-400",
    dot: "bg-emerald-400",
  },
};

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated) {
          setAnimated(true);
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [animated]);

  return (
    <section id="skills" ref={sectionRef} className="py-28 relative">
      {/* Section BG accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_100%,rgba(139,92,246,0.05),transparent)]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-cyan-400 text-sm tracking-widest uppercase mb-4 block">
            02. Expertise
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Skills &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-400">
              Tech Stack
            </span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Technologies I work with daily, honed through real-world projects
            and continuous learning.
          </p>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mt-6" />
        </div>

        {/* Skill cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {portfolioData.skills.map((group, gi) => {
            const colors = colorMap[group.color] || colorMap.cyan;
            return (
              <div
                key={group.category}
                className="gradient-border p-6 hover:shadow-card-hover transition-all duration-500 group"
                style={{
                  transitionDelay: `${gi * 100}ms`,
                  opacity: animated ? 1 : 0,
                  transform: animated ? "translateY(0)" : "translateY(30px)",
                  transition: "opacity 0.6s ease, transform 0.6s ease",
                }}
              >
                {/* Category header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-2 h-2 rounded-full ${colors.dot} animate-pulse`} />
                  <h3 className="font-display text-sm font-semibold text-white tracking-wider uppercase">
                    {group.category}
                  </h3>
                </div>

                {/* Skill bars */}
                <div className="space-y-4">
                  {group.items.map((skill, si) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-1.5">
                        <span className="text-sm text-slate-300 font-medium">
                          {skill.name}
                        </span>
                        <span className="font-mono text-xs text-slate-500">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-1.5 bg-[#1a2540] rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${colors.bar} ${animated ? colors.glow : ""} transition-all ease-out`}
                          style={{
                            width: animated ? `${skill.level}%` : "0%",
                            transitionDuration: "1.2s",
                            transitionDelay: `${gi * 100 + si * 80}ms`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tech tags cloud */}
        <div className="text-center">
          <p className="font-mono text-xs text-slate-500 tracking-widest uppercase mb-6">
            Also proficient in
          </p>
          <div className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
            {portfolioData.techStack.map((tech, i) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-xs font-mono text-slate-400 border border-[#1a2540] rounded-md hover:border-cyan-400/40 hover:text-cyan-400 hover:bg-cyan-400/5 transition-all duration-300 cursor-default"
                style={{
                  opacity: animated ? 1 : 0,
                  transitionDelay: `${i * 40}ms`,
                  transition: "opacity 0.4s ease, color 0.3s, border-color 0.3s, background 0.3s",
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
