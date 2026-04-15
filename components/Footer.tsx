import { portfolioData } from "@/lib/data";
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#1a2540] py-10 relative">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(34,211,238,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded border border-cyan-400/40 flex items-center justify-center">
              <span className="font-display text-cyan-400 text-xs font-bold">BR</span>
            </div>
            <span className="font-display text-sm text-slate-500">
              {portfolioData.name}
            </span>
          </div>

          {/* Credit */}
          <p className="flex items-center gap-1.5 text-xs text-slate-500 font-mono">
            Designed & Built with{" "}
            <Heart size={12} className="text-cyan-400 fill-cyan-400" />
            {" "}by{" "}
            <span className="text-cyan-400">{portfolioData.name}</span>
          </p>

          {/* Nav links */}
          <div className="flex items-center gap-6">
            {["#about", "#skills", "#projects", "#contact"].map((href) => (
              <a
                key={href}
                href={href}
                className="text-xs font-mono text-slate-500 hover:text-cyan-400 transition-colors duration-300 capitalize"
              >
                {href.replace("#", "")}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#1a2540]/50 text-center">
          <p className="text-xs font-mono text-slate-600">
            © {new Date().getFullYear()} {portfolioData.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
