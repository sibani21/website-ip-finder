import React, { useState, useEffect } from "react";
import { Cpu, Radio, Shield, Network } from "lucide-react";

interface ScanningAnimationProps {
  domain: string;
}

const STEPS = [
  "Initializing Cyber Scanner...",
  "Querying DNS Resolvers (A, AAAA, MX, NS, TXT)...",
  "Resolving IPv4 & IPv6 Addresses...",
  "Analyzing IP Geolocation & ISP Network...",
  "Detecting Cloud Hosting Provider...",
  "Querying WHOIS & RDAP Domain Registry...",
];

export const ScanningAnimation: React.FC<ScanningAnimationProps> = ({ domain }) => {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [progress, setProgress] = useState(15);

  useEffect(() => {
    const stepInterval = setInterval(() => {
      setCurrentStepIdx((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev));
    }, 500);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 92) return prev;
        return prev + Math.floor(Math.random() * 12) + 5;
      });
    }, 200);

    return () => {
      clearInterval(stepInterval);
      clearInterval(progressInterval);
    };
  }, []);

  return (
    <div className="relative z-10 max-w-2xl mx-auto px-4 py-8">
      <div className="glass-card rounded-2xl p-8 text-center border border-cyan-500/30 cyber-glow-cyan overflow-hidden relative">
        {/* Animated Background Scanning Grid */}
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-blue-500/5 to-purple-500/5 pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(6,182,212,0.1)_50%,transparent_100%)] h-12 animate-scanline pointer-events-none" />

        {/* Central Radar Circle */}
        <div className="relative flex items-center justify-center w-28 h-28 mx-auto mb-6">
          <div className="absolute inset-0 rounded-full border-2 border-cyan-500/30 animate-ping opacity-75" />
          <div className="absolute inset-2 rounded-full border border-purple-500/40 animate-pulse" />
          <div className="absolute inset-4 rounded-full border border-blue-500/30" />
          <div className="relative w-16 h-16 rounded-full bg-slate-950 border border-cyan-400 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.5)]">
            <Radio className="w-8 h-8 text-cyan-400 animate-spin" style={{ animationDuration: "3s" }} />
          </div>
        </div>

        {/* Target Domain Title */}
        <h3 className="text-xl sm:text-2xl font-bold font-mono text-white mb-1">
          SCANNING <span className="text-cyan-400">{domain}</span>
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 font-mono mb-6">
          Extracting deep network topology & DNS records
        </p>

        {/* Progress Bar */}
        <div className="w-full bg-slate-950/80 h-3 rounded-full overflow-hidden border border-slate-800 mb-4 relative">
          <div
            className="h-full bg-gradient-to-r from-cyan-500 via-sky-400 to-purple-500 transition-all duration-300 rounded-full shadow-[0_0_12px_rgba(6,182,212,0.8)]"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>

        <div className="flex justify-between items-center text-xs font-mono text-slate-400 mb-6 px-1">
          <span className="flex items-center gap-1 text-cyan-400">
            <Network className="w-3.5 h-3.5" />
            {STEPS[currentStepIdx]}
          </span>
          <span className="font-bold text-cyan-300">{Math.min(progress, 99)}%</span>
        </div>

        {/* Status Micro-Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono pt-2">
          <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-slate-300 flex items-center gap-2">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span>DNS Resolution</span>
          </div>
          <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-slate-300 flex items-center gap-2">
            <Radio className="w-3.5 h-3.5 text-purple-400" />
            <span>Geo IP Query</span>
          </div>
          <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-slate-300 flex items-center gap-2 col-span-2 sm:col-span-1">
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            <span>WHOIS RDAP</span>
          </div>
        </div>
      </div>
    </div>
  );
};
