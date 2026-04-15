"use client";
import { useEffect, useRef, useState } from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import { portfolioData } from "@/lib/data";

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const [animated, setAnimated] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="py-28 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(139,92,246,0.04),transparent)]" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-cyan-400 text-sm tracking-widest uppercase mb-4 block">
            04. Journey
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Experience &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
              Education
            </span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            My professional journey — the roles, companies, and milestones that shaped who I am as an engineer.
          </p>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent mx-auto mt-6" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/20 via-violet-400/20 to-transparent transform md:-translate-x-1/2" />

          <div className="space-y-8">
            {portfolioData.experience.map((item, i) => {
              const isEven = i % 2 === 0;
              const isActive = activeIndex === i;
              return (
                <div
                  key={item.company}
                  className={`relative flex items-start gap-6 md:gap-0 ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                  style={{
                    opacity: animated ? 1 : 0,
                    transform: animated ? "translateY(0)" : "translateY(30px)",
                    transition: "opacity 0.6s ease, transform 0.6s ease",
                    transitionDelay: `${i * 120}ms`,
                  }}
                  onMouseEnter={() => setActiveIndex(i)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  {/* Timeline node */}
                  <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 z-10 flex items-center justify-center">
                    <div
                      className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                        item.type === "work"
                          ? "border-cyan-400/60 bg-[#050810] hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]"
                          : "border-violet-400/60 bg-[#050810] hover:border-violet-400 hover:shadow-[0_0_20px_rgba(139,92,246,0.4)]"
                      } ${isActive ? (item.type === "work" ? "border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.4)]" : "border-violet-400 shadow-[0_0_20px_rgba(139,92,246,0.4)]") : ""}`}
                    >
                      {item.type === "work" ? (
                        <Briefcase
                          size={14}
                          className={`transition-colors ${isActive ? "text-cyan-400" : "text-slate-500"}`}
                        />
                      ) : (
                        <GraduationCap
                          size={14}
                          className={`transition-colors ${isActive ? "text-violet-400" : "text-slate-500"}`}
                        />
                      )}
                    </div>
                  </div>

                  {/* Content card */}
                  <div
                    className={`ml-16 md:ml-0 w-full md:w-[calc(50%-32px)] ${
                      isEven ? "md:mr-8 md:text-right" : "md:ml-8 md:text-left"
                    }`}
                  >
                    <div
                      className={`p-5 rounded-xl border transition-all duration-400 ${
                        isActive
                          ? item.type === "work"
                            ? "border-cyan-400/30 bg-[#0c1428] shadow-[0_0_30px_rgba(34,211,238,0.06)]"
                            : "border-violet-400/30 bg-[#0c1020] shadow-[0_0_30px_rgba(139,92,246,0.06)]"
                          : "border-[#1a2540] bg-[#0c1120]"
                      }`}
                    >
                      {/* Period */}
                      <span
                        className={`font-mono text-xs mb-2 block ${
                          item.type === "work" ? "text-cyan-400/70" : "text-violet-400/70"
                        }`}
                      >
                        {item.period}
                      </span>

                      {/* Role & Company */}
                      <h3 className="font-display text-base font-bold text-white mb-0.5">
                        {item.role}
                      </h3>
                      <p
                        className={`text-sm font-medium mb-3 ${
                          item.type === "work" ? "text-cyan-400" : "text-violet-400"
                        }`}
                      >
                        @ {item.company}
                      </p>

                      {/* Description */}
                      <p className="text-sm text-slate-400 leading-relaxed mb-4">
                        {item.description}
                      </p>

                      {/* Tags */}
                      <div
                        className={`flex flex-wrap gap-1.5 ${
                          isEven ? "md:justify-end" : "justify-start"
                        }`}
                      >
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`px-2 py-0.5 text-xs font-mono rounded border ${
                              item.type === "work"
                                ? "border-cyan-400/20 bg-cyan-400/5 text-cyan-300"
                                : "border-violet-400/20 bg-violet-400/5 text-violet-300"
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
