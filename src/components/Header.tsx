import React, { useState, useEffect } from "react";
import { Globe, ShieldCheck, Activity, Terminal } from "lucide-react";

export const Header: React.FC = () => {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }) + " UTC"
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="relative z-10 pt-8 pb-6 px-4 max-w-7xl mx-auto text-center">
      {/* Top Bar Status Badges */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-cyan-950/60 text-cyan-400 border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <span>CYBER NODE ONLINE</span>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-slate-400 bg-slate-900/60 border border-slate-800">
          <Activity className="w-3.5 h-3.5 text-purple-400" />
          <span>REAL-TIME DNS & GEOLOCATION</span>
        </div>

        {time && (
          <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-slate-400 bg-slate-900/60 border border-slate-800">
            <Terminal className="w-3.5 h-3.5 text-blue-400" />
            <span>{time}</span>
          </div>
        )}
      </div>

      {/* Main Branding Logo & Title */}
      <div className="relative inline-flex items-center justify-center mb-4">
        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 opacity-60 blur-md animate-cyber-pulse" />
        <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-950 border border-cyan-500/40 shadow-xl">
          <Globe className="w-9 h-9 text-cyan-400 animate-pulse" />
          <ShieldCheck className="w-4 h-4 text-purple-400 absolute bottom-2 right-2" />
        </div>
      </div>

      <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-3">
        Website <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent neon-text-cyan">IP Finder</span>
      </h1>

      <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300 font-sans leading-relaxed">
        Find website IP address, DNS records, hosting details, and WHOIS information instantly.
      </p>
    </header>
  );
};
