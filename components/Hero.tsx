"use client";
import { useEffect, useState, useRef } from "react";
import { ArrowDown, Zap, Github, Linkedin, Twitter, Mail, Code2, Database, Globe } from "lucide-react";
import Image from "next/image";
import { portfolioData } from "@/lib/data";

const roles = [
  "Full-Stack Developer",
  "React Specialist",
  "Node.js Engineer",
  "UI Architect",
  "Open Source Contributor",
];

const iconMap: Record<string, React.ReactNode> = {
  github: <Github size={18} />,
  linkedin: <Linkedin size={18} />,
  twitter: <Twitter size={18} />,
  mail: <Mail size={18} />,
};

// Floating tech badges around the avatar
const floatingBadges = [
  { icon: <Code2 size={14} />, label: "React", angle: 0,   radius: 160, color: "cyan"   },
  { icon: <Globe size={14} />,  label: "Next.js", angle: 72,  radius: 155, color: "violet" },
  { icon: <Database size={14} />, label: "Node", angle: 144, radius: 158, color: "emerald"},
  { icon: <Code2 size={14} />, label: "TypeScript", angle: 216, radius: 155, color: "cyan"},
  { icon: <Globe size={14} />,  label: "AWS",  angle: 288, radius: 160, color: "violet" },
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [imageError, setImageError] = useState(false);
  const avatarRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setMounted(true); }, []);

  // Typing animation
  useEffect(() => {
    const current = roles[roleIndex];
    const speed = isDeleting ? 40 : 90;
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(current.slice(0, displayText.length + 1));
        if (displayText.length + 1 === current.length) setTimeout(() => setIsDeleting(true), 1800);
      } else {
        setDisplayText(current.slice(0, displayText.length - 1));
        if (displayText.length === 0) { setIsDeleting(false); setRoleIndex(p => (p + 1) % roles.length); }
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  // Subtle parallax on avatar
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!avatarRef.current) return;
      const { innerWidth: w, innerHeight: h } = window;
      const x = (e.clientX / w - 0.5) * 12;
      const y = (e.clientY / h - 0.5) * 12;
      avatarRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
    >
      {/* Background grid */}
      <div className="absolute inset-0" style={{
        backgroundImage: "linear-gradient(rgba(34,211,238,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.04) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_60%_40%,rgba(34,211,238,0.08),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_20%_60%,rgba(139,92,246,0.06),transparent)]" />

      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-400/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-violet-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />

      {/* Corner brackets */}
      <div className="absolute top-20 left-8 w-16 h-16 border-l-2 border-t-2 border-cyan-400/20" />
      <div className="absolute top-20 right-8 w-16 h-16 border-r-2 border-t-2 border-cyan-400/20" />
      <div className="absolute bottom-20 left-8 w-16 h-16 border-l-2 border-b-2 border-cyan-400/20" />
      <div className="absolute bottom-20 right-8 w-16 h-16 border-r-2 border-b-2 border-cyan-400/20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-80px)]">

          {/* ── LEFT: Text content ── */}
          <div className="flex flex-col justify-center order-2 lg:order-1">
            {/* Status badge */}
            <div className={`inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full border border-emerald-400/30 bg-emerald-400/5 text-emerald-400 text-xs font-mono w-fit transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              {portfolioData.availability}
            </div>

            {/* Name */}
            <h1 className={`font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-5 leading-tight transition-all duration-700 delay-100 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              <span className="block text-slate-400 text-2xl md:text-3xl font-normal mb-2 font-mono">Hello, I'm</span>
              <span className="text-white">{portfolioData.name.split(" ")[0]} </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-cyan-300 to-violet-400">
                {portfolioData.name.split(" ")[1]}
              </span>
            </h1>

            {/* Typing role */}
            <div className={`h-10 flex items-center mb-5 transition-all duration-700 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              <span className="font-mono text-lg text-cyan-400/60">{"< "}</span>
              <span className="font-mono text-lg text-white mx-2">
                {displayText}
                <span className="inline-block w-0.5 h-5 bg-cyan-400 ml-0.5 animate-pulse align-middle" />
              </span>
              <span className="font-mono text-lg text-cyan-400/60">{" />"}</span>
            </div>

            {/* Bio */}
            <p className={`text-slate-400 text-base md:text-lg max-w-xl mb-8 leading-relaxed transition-all duration-700 delay-300 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              {portfolioData.bio}
            </p>

            {/* CTA Buttons */}
            <div className={`flex flex-wrap gap-4 mb-10 transition-all duration-700 delay-500 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              <a href="#projects" className="group flex items-center gap-2 px-7 py-3.5 bg-cyan-400 text-[#050810] font-display text-sm font-bold rounded-lg hover:bg-cyan-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] transition-all duration-300 hover:-translate-y-0.5">
                <Zap size={15} className="group-hover:animate-bounce" />
                View My Work
              </a>
              <a href="#contact" className="flex items-center gap-2 px-7 py-3.5 text-cyan-400 font-display text-sm font-bold rounded-lg border border-cyan-400/40 hover:border-cyan-400 hover:bg-cyan-400/10 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-all duration-300 hover:-translate-y-0.5">
                Get In Touch
              </a>
            </div>

            {/* Socials */}
            <div className={`flex items-center gap-3 mb-10 transition-all duration-700 delay-[600ms] ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              <span className="font-mono text-xs text-slate-600 tracking-widest">FIND ME</span>
              <div className="flex gap-2">
                {portfolioData.socials.map((social) => (
                  <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" title={social.name}
                    className="w-9 h-9 flex items-center justify-center rounded-lg border border-[#1a2540] text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-all duration-300 hover:-translate-y-0.5">
                    {iconMap[social.icon]}
                  </a>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className={`grid grid-cols-4 gap-px bg-[#1a2540] rounded-xl overflow-hidden max-w-md transition-all duration-700 delay-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              {portfolioData.stats.map((stat) => (
                <div key={stat.label} className="bg-[#0c1120] px-3 py-4 text-center hover:bg-[#0f1830] transition-colors duration-300">
                  <div className="font-display text-lg font-bold text-cyan-400">{stat.value}</div>
                  <div className="text-[10px] text-slate-600 leading-tight mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Anime Avatar ── */}
          <div className={`flex items-center justify-center order-1 lg:order-2 transition-all duration-1000 delay-300 ${mounted ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}>
            <div className="relative w-[340px] h-[340px] md:w-[420px] md:h-[420px]">

              {/* Outer rotating ring */}
              <div className="absolute inset-0 rounded-full border border-cyan-400/10 animate-spin" style={{ animationDuration: "20s" }}>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-1.5 h-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(139,92,246,0.8)]" />
              </div>

              {/* Middle dashed ring */}
              <div className="absolute inset-4 rounded-full border border-dashed border-cyan-400/15 animate-spin" style={{ animationDuration: "15s", animationDirection: "reverse" }} />

              {/* Floating tech badges */}
              {floatingBadges.map((badge, i) => {
                const rad = (badge.angle * Math.PI) / 180;
                const r = 155;
                const x = Math.cos(rad) * r;
                const y = Math.sin(rad) * r;
                const colorClass =
                  badge.color === "cyan"   ? "border-cyan-400/40 bg-cyan-400/10 text-cyan-400"
                  : badge.color === "violet" ? "border-violet-400/40 bg-violet-400/10 text-violet-400"
                  : "border-emerald-400/40 bg-emerald-400/10 text-emerald-400";
                return (
                  <div key={badge.label}
                    className={`absolute flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-xs font-mono font-semibold backdrop-blur-sm ${colorClass} shadow-lg`}
                    style={{
                      left: `calc(50% + ${x}px)`,
                      top: `calc(50% + ${y}px)`,
                      transform: "translate(-50%, -50%)",
                      animation: `float ${5 + i * 0.7}s ease-in-out infinite`,
                      animationDelay: `${i * 0.4}s`,
                    }}
                  >
                    {badge.icon}
                    {badge.label}
                  </div>
                );
              })}

              {/* Glow behind avatar */}
              <div className="absolute inset-8 rounded-full bg-cyan-400/10 blur-2xl animate-pulse" />
              <div className="absolute inset-8 rounded-full bg-violet-400/5 blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />

              {/* Avatar container */}
              <div
                ref={avatarRef}
                className="absolute inset-10 rounded-full overflow-hidden border-2 border-cyan-400/30 shadow-[0_0_40px_rgba(34,211,238,0.2),0_0_80px_rgba(34,211,238,0.08)] transition-transform duration-300 ease-out"
                style={{ willChange: "transform" }}
              >
                {/* Hexagonal clip via border-radius trick */}
                <div className="relative w-full h-full bg-gradient-to-br from-[#0c1428] via-[#0a1020] to-[#10082a]">

                  {/* Try to load actual image */}
                  {!imageError ? (
                    <Image
                      src="/anime.jpg"
                      alt="Developer Avatar"
                      fill
                      className="object-cover object-top"
                      onError={() => setImageError(true)}
                      priority
                    />
                  ) : (
                    /* Anime-style SVG fallback avatar */
                    <svg viewBox="0 0 300 320" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                      <defs>
                        <linearGradient id="skinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#fcd5b0" />
                          <stop offset="100%" stopColor="#f4a96a" />
                        </linearGradient>
                        <linearGradient id="hairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#1a0a2e" />
                          <stop offset="100%" stopColor="#2d1050" />
                        </linearGradient>
                        <linearGradient id="shirtGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#0e1628" />
                          <stop offset="100%" stopColor="#1a2540" />
                        </linearGradient>
                        <linearGradient id="glowEye" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#22d3ee" />
                          <stop offset="100%" stopColor="#8b5cf6" />
                        </linearGradient>
                        <filter id="softGlow">
                          <feGaussianBlur stdDeviation="3" result="blur"/>
                          <feComposite in="SourceGraphic" in2="blur" operator="over"/>
                        </filter>
                        <radialGradient id="bgGrad" cx="50%" cy="50%">
                          <stop offset="0%" stopColor="#0c1428" />
                          <stop offset="100%" stopColor="#050810" />
                        </radialGradient>
                      </defs>

                      {/* Background */}
                      <rect width="300" height="320" fill="url(#bgGrad)" />

                      {/* Background circuit lines */}
                      <g opacity="0.12" stroke="#22d3ee" strokeWidth="0.8" fill="none">
                        <line x1="0" y1="280" x2="300" y2="280" />
                        <line x1="0" y1="300" x2="300" y2="300" />
                        <line x1="20" y1="260" x2="20" y2="320" />
                        <line x1="60" y1="270" x2="60" y2="320" />
                        <line x1="240" y1="265" x2="240" y2="320" />
                        <line x1="280" y1="275" x2="280" y2="320" />
                        <circle cx="20" cy="280" r="2" fill="#22d3ee" />
                        <circle cx="60" cy="270" r="2" fill="#22d3ee" />
                        <circle cx="240" cy="265" r="2" fill="#22d3ee" />
                        <circle cx="280" cy="275" r="2" fill="#22d3ee" />
                      </g>

                      {/* Shoulder / body / hoodie */}
                      <ellipse cx="150" cy="310" rx="110" ry="60" fill="url(#shirtGrad)" />
                      <path d="M60 290 Q80 270 150 265 Q220 270 240 290 L240 320 L60 320Z" fill="#0e1628" />

                      {/* Hoodie details - subtle lines */}
                      <path d="M150 265 L150 320" stroke="#22d3ee" strokeWidth="0.5" opacity="0.3" />
                      <path d="M120 275 Q130 285 150 288 Q170 285 180 275" stroke="#22d3ee" strokeWidth="0.8" fill="none" opacity="0.3" />

                      {/* Neck */}
                      <rect x="133" y="228" width="34" height="45" rx="12" fill="url(#skinGrad)" />

                      {/* Head */}
                      <ellipse cx="150" cy="168" rx="72" ry="78" fill="url(#skinGrad)" />

                      {/* Ear left */}
                      <ellipse cx="78" cy="170" rx="11" ry="15" fill="url(#skinGrad)" />
                      <ellipse cx="79" cy="170" rx="6" ry="10" fill="#f4a96a" opacity="0.6" />

                      {/* Ear right */}
                      <ellipse cx="222" cy="170" rx="11" ry="15" fill="url(#skinGrad)" />
                      <ellipse cx="221" cy="170" rx="6" ry="10" fill="#f4a96a" opacity="0.6" />

                      {/* Hair - anime style voluminous */}
                      <ellipse cx="150" cy="118" rx="76" ry="52" fill="url(#hairGrad)" />
                      {/* Hair front strands */}
                      <path d="M90 130 Q95 108 100 100 Q105 92 110 105 Q115 115 108 128" fill="url(#hairGrad)" />
                      <path d="M108 120 Q115 100 122 94 Q128 88 130 102 Q132 112 124 125" fill="url(#hairGrad)" />
                      <path d="M200 128 Q205 108 200 100 Q195 92 190 105 Q185 115 192 128" fill="url(#hairGrad)" />
                      {/* Side hair */}
                      <path d="M78 155 Q72 140 74 125 Q76 110 84 118 Q90 126 86 155" fill="url(#hairGrad)" />
                      <path d="M222 155 Q228 140 226 125 Q224 110 216 118 Q210 126 214 155" fill="url(#hairGrad)" />
                      {/* Hair highlight */}
                      <path d="M130 102 Q145 92 160 98" stroke="#4a2080" strokeWidth="2.5" fill="none" opacity="0.5" />

                      {/* Eyebrows */}
                      <path d="M108 148 Q118 143 128 146" stroke="#2d1050" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                      <path d="M172 146 Q182 143 192 148" stroke="#2d1050" strokeWidth="3.5" strokeLinecap="round" fill="none" />

                      {/* Eyes - anime style large */}
                      {/* Left eye */}
                      <ellipse cx="118" cy="163" rx="16" ry="17" fill="#0a0520" />
                      <ellipse cx="118" cy="163" rx="13" ry="14" fill="url(#glowEye)" opacity="0.9" />
                      <ellipse cx="118" cy="163" rx="8" ry="9" fill="#05010f" />
                      {/* Eye shine */}
                      <ellipse cx="113" cy="157" rx="4" ry="3" fill="white" opacity="0.95" />
                      <ellipse cx="123" cy="169" rx="2" ry="1.5" fill="white" opacity="0.5" />
                      {/* Eye glow */}
                      <ellipse cx="118" cy="163" rx="13" ry="14" fill="none" stroke="#22d3ee" strokeWidth="1" opacity="0.6" filter="url(#softGlow)" />

                      {/* Right eye */}
                      <ellipse cx="182" cy="163" rx="16" ry="17" fill="#0a0520" />
                      <ellipse cx="182" cy="163" rx="13" ry="14" fill="url(#glowEye)" opacity="0.9" />
                      <ellipse cx="182" cy="163" rx="8" ry="9" fill="#05010f" />
                      <ellipse cx="177" cy="157" rx="4" ry="3" fill="white" opacity="0.95" />
                      <ellipse cx="187" cy="169" rx="2" ry="1.5" fill="white" opacity="0.5" />
                      <ellipse cx="182" cy="163" rx="13" ry="14" fill="none" stroke="#22d3ee" strokeWidth="1" opacity="0.6" filter="url(#softGlow)" />

                      {/* Eyelashes top left */}
                      <path d="M103 155 Q108 148 118 147 Q128 148 133 155" stroke="#1a0a2e" strokeWidth="3" fill="none" strokeLinecap="round" />
                      {/* Eyelashes top right */}
                      <path d="M167 155 Q172 148 182 147 Q192 148 197 155" stroke="#1a0a2e" strokeWidth="3" fill="none" strokeLinecap="round" />

                      {/* Nose - subtle */}
                      <path d="M145 185 Q150 192 155 185" stroke="#d4916a" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.7" />

                      {/* Mouth - slight smile */}
                      <path d="M130 208 Q140 215 150 215 Q160 215 170 208" stroke="#c0785a" strokeWidth="2" fill="none" strokeLinecap="round" />
                      <path d="M132 209 Q140 214 150 214 Q160 214 168 209" fill="#e8a090" opacity="0.3" />

                      {/* Blush */}
                      <ellipse cx="100" cy="190" rx="14" ry="8" fill="#ff8080" opacity="0.18" />
                      <ellipse cx="200" cy="190" rx="14" ry="8" fill="#ff8080" opacity="0.18" />

                      {/* Headphones */}
                      <path d="M78 155 Q76 130 80 118 Q88 90 150 88 Q212 90 220 118 Q224 130 222 155"
                        stroke="#22d3ee" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.8" />
                      <rect x="68" y="152" width="20" height="28" rx="8" fill="#0a1428" stroke="#22d3ee" strokeWidth="1.5" opacity="0.9" />
                      <rect x="212" y="152" width="20" height="28" rx="8" fill="#0a1428" stroke="#22d3ee" strokeWidth="1.5" opacity="0.9" />
                      {/* Headphone glow */}
                      <rect x="68" y="152" width="20" height="28" rx="8" fill="#22d3ee" opacity="0.08" />
                      <rect x="212" y="152" width="20" height="28" rx="8" fill="#22d3ee" opacity="0.08" />

                      {/* Shirt / Hoodie text detail */}
                      <text x="150" y="310" textAnchor="middle" fontSize="9" fill="#22d3ee" opacity="0.4" fontFamily="monospace">{"<dev />"}</text>

                      {/* Scan line effect */}
                      <rect x="0" y="0" width="300" height="320" fill="url(#scanlines)" opacity="0.04" />
                    </svg>
                  )}

                  {/* Overlay gradient at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#050810]/60 to-transparent" />

                  {/* Scanline overlay */}
                  <div className="absolute inset-0 pointer-events-none" style={{
                    backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(34,211,238,0.015) 3px, rgba(34,211,238,0.015) 4px)",
                  }} />
                </div>
              </div>

              {/* Pulse rings */}
              <div className="absolute inset-10 rounded-full border border-cyan-400/20 animate-ping" style={{ animationDuration: "3s" }} />
              <div className="absolute inset-6 rounded-full border border-cyan-400/10 animate-ping" style={{ animationDuration: "4s", animationDelay: "1s" }} />

              {/* Corner HUD elements */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1 bg-[#050810]/80 border border-cyan-400/20 rounded-full backdrop-blur-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_rgba(52,211,153,0.8)]" />
                <span className="font-mono text-[10px] text-emerald-400 tracking-wider">ONLINE</span>
              </div>

              {/* Bottom HUD */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#050810]/80 border border-cyan-400/20 rounded-full backdrop-blur-sm">
                <span className="font-mono text-[10px] text-cyan-400/70 tracking-wider">Balkrishna Ravada</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a href="#skills" className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 hover:text-cyan-400 transition-colors duration-300 animate-bounce">
        <span className="font-mono text-xs tracking-widest">SCROLL</span>
        <ArrowDown size={16} />
      </a>
    </section>
  );
}
