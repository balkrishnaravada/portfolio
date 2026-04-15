"use client";
import { useEffect, useRef, useState } from "react";
import { Star, Quote } from "lucide-react";
import { portfolioData } from "@/lib/data";

const avatarColors = [
  "from-cyan-500 to-blue-600",
  "from-violet-500 to-purple-600",
  "from-emerald-500 to-teal-600",
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [animated, setAnimated] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Auto-rotate
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % portfolioData.testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const current = portfolioData.testimonials[active];

  return (
    <section id="testimonials" ref={sectionRef} className="py-28 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_50%,rgba(34,211,238,0.04),transparent)]" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-cyan-400 text-sm tracking-widest uppercase mb-4 block">
            05. Social Proof
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            What People{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
              Say
            </span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Feedback from clients and colleagues I've had the privilege of working with.
          </p>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent mx-auto mt-6" />
        </div>

        {/* Featured testimonial */}
        <div
          className="gradient-border p-8 md:p-12 mb-8 relative overflow-hidden text-center"
          style={{
            opacity: animated ? 1 : 0,
            transform: animated ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          {/* Background quote mark */}
          <Quote
            size={100}
            className="absolute top-4 right-4 text-cyan-400/5 rotate-180"
          />

          {/* Stars */}
          <div className="flex justify-center gap-1 mb-6">
            {Array.from({ length: current.rating }).map((_, i) => (
              <Star
                key={i}
                size={16}
                className="text-amber-400 fill-amber-400"
              />
            ))}
          </div>

          {/* Quote text */}
          <blockquote
            key={active}
            className="text-lg md:text-xl text-slate-200 leading-relaxed max-w-2xl mx-auto mb-8 italic font-light"
            style={{ animation: "fadeIn 0.4s ease" }}
          >
            "{current.text}"
          </blockquote>

          {/* Author */}
          <div className="flex items-center justify-center gap-4">
            <div
              className={`w-12 h-12 rounded-full bg-gradient-to-br ${avatarColors[active]} flex items-center justify-center text-sm font-bold text-white font-mono`}
            >
              {current.avatar}
            </div>
            <div className="text-left">
              <div className="font-display text-sm font-bold text-white">
                {current.name}
              </div>
              <div className="text-xs text-slate-400 font-mono">{current.role}</div>
            </div>
          </div>
        </div>

        {/* Navigation dots */}
        <div className="flex justify-center gap-2 mb-12">
          {portfolioData.testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`transition-all duration-300 rounded-full ${
                i === active
                  ? "w-8 h-2 bg-cyan-400"
                  : "w-2 h-2 bg-[#1a2540] hover:bg-slate-500"
              }`}
            />
          ))}
        </div>

        {/* All testimonials (desktop grid) */}
        <div className="hidden md:grid grid-cols-3 gap-4">
          {portfolioData.testimonials.map((t, i) => (
            <div
              key={t.name}
              onClick={() => setActive(i)}
              className={`p-5 rounded-xl border cursor-pointer transition-all duration-300 ${
                i === active
                  ? "border-cyan-400/40 bg-[#0c1428]"
                  : "border-[#1a2540] bg-[#0c1120] hover:border-cyan-400/20"
              }`}
              style={{
                opacity: animated ? 1 : 0,
                transition: "opacity 0.5s ease, border-color 0.3s, background 0.3s",
                transitionDelay: `${200 + i * 100}ms`,
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className={`w-9 h-9 rounded-full bg-gradient-to-br ${avatarColors[i]} flex items-center justify-center text-xs font-bold text-white font-mono`}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-slate-500 font-mono">{t.role}</div>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed line-clamp-3 italic">
                "{t.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
