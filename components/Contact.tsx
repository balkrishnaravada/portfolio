"use client";
import { useEffect, useRef, useState } from "react";
import { Send, MapPin, Mail, Github, Linkedin, Twitter, CheckCircle, Loader } from "lucide-react";
import { portfolioData } from "@/lib/data";

const socialIcons: Record<string, React.ReactNode> = {
  github: <Github size={20} />,
  linkedin: <Linkedin size={20} />,
  twitter: <Twitter size={20} />,
  mail: <Mail size={20} />,
};

type Status = "idle" | "sending" | "sent";

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [animated, setAnimated] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1800));
    setStatus("sent");
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setStatus("idle"), 4000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const inputClass =
    "w-full bg-[#0a1020] border border-[#1a2540] rounded-lg px-4 py-3 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/60 focus:bg-[#0c1428] focus:shadow-[0_0_0_3px_rgba(34,211,238,0.08)] transition-all duration-300 font-mono";

  return (
    <section id="contact" ref={sectionRef} className="py-28 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,rgba(34,211,238,0.06),transparent)]" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-cyan-400 text-sm tracking-widest uppercase mb-4 block">
            06. Contact
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Let's{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-400">
              Connect
            </span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Have a project in mind, want to collaborate, or just want to say hi?
            I'd love to hear from you.
          </p>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mt-6" />
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left info panel */}
          <div
            className="lg:col-span-2 space-y-6"
            style={{
              opacity: animated ? 1 : 0,
              transform: animated ? "translateX(0)" : "translateX(-30px)",
              transition: "opacity 0.7s ease, transform 0.7s ease",
            }}
          >
            {/* Status card */}
            <div className="gradient-border p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                <span className="font-mono text-sm text-emerald-400">
                  {portfolioData.availability}
                </span>
              </div>
              <h3 className="font-display text-lg font-bold text-white mb-2">
                Available for freelance & full-time roles
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {portfolioData.bio}
              </p>
            </div>

            {/* Contact info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-4 rounded-xl border border-[#1a2540] bg-[#0c1120] hover:border-cyan-400/30 transition-colors duration-300 group">
                <Mail size={18} className="text-cyan-400 flex-shrink-0" />
                <div>
                  <div className="text-xs text-slate-500 font-mono mb-0.5">Email</div>
                  <a
                    href={`mailto:${portfolioData.email}`}
                    className="text-sm text-slate-300 group-hover:text-cyan-400 transition-colors font-mono"
                  >
                    {portfolioData.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-xl border border-[#1a2540] bg-[#0c1120] hover:border-cyan-400/30 transition-colors duration-300 group">
                <MapPin size={18} className="text-violet-400 flex-shrink-0" />
                <div>
                  <div className="text-xs text-slate-500 font-mono mb-0.5">Location</div>
                  <span className="text-sm text-slate-300">{portfolioData.location}</span>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div>
              <p className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-3">
                Find me on
              </p>
              <div className="flex gap-3">
                {portfolioData.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.name}
                    className="w-11 h-11 flex items-center justify-center rounded-xl border border-[#1a2540] text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-all duration-300 hover:-translate-y-0.5"
                  >
                    {socialIcons[social.icon]}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div
            className="lg:col-span-3"
            style={{
              opacity: animated ? 1 : 0,
              transform: animated ? "translateX(0)" : "translateX(30px)",
              transition: "opacity 0.7s ease, transform 0.7s ease",
              transitionDelay: "100ms",
            }}
          >
            <form
              onSubmit={handleSubmit}
              className="gradient-border p-6 md:p-8 space-y-5"
            >
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-mono text-slate-500 mb-2 tracking-wider">
                    NAME
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-slate-500 mb-2 tracking-wider">
                    EMAIL
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="john@company.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-500 mb-2 tracking-wider">
                  SUBJECT
                </label>
                <input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  placeholder="Project Inquiry / Collaboration"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-500 mb-2 tracking-wider">
                  MESSAGE
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={status !== "idle"}
                className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-lg font-display text-sm font-bold transition-all duration-300 ${
                  status === "sent"
                    ? "bg-emerald-500 text-white shadow-[0_0_20px_rgba(52,211,153,0.4)]"
                    : "bg-cyan-400 text-[#050810] hover:bg-cyan-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed"
                }`}
              >
                {status === "idle" && (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
                {status === "sending" && (
                  <>
                    <Loader size={16} className="animate-spin" />
                    Sending...
                  </>
                )}
                {status === "sent" && (
                  <>
                    <CheckCircle size={16} />
                    Message Sent!
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
