import React from "react";
import { Server, Building2, Cpu, ShieldCheck } from "lucide-react";
import { IspDetails, HostingProviderInfo } from "../types";

interface IspHostingCardProps {
  isp: IspDetails;
  hostingProvider: HostingProviderInfo;
}

export const IspHostingCard: React.FC<IspHostingCardProps> = ({ isp, hostingProvider }) => {
  // Provider badge color mapper
  const getBadgeClass = (color: string) => {
    switch (color) {
      case "amber":
        return "bg-amber-950/60 text-amber-300 border-amber-500/40 shadow-[0_0_12px_rgba(245,158,11,0.2)]";
      case "orange":
        return "bg-orange-950/60 text-orange-300 border-orange-500/40 shadow-[0_0_12px_rgba(249,115,22,0.2)]";
      case "blue":
        return "bg-blue-950/60 text-blue-300 border-blue-500/40 shadow-[0_0_12px_rgba(59,130,246,0.2)]";
      case "cyan":
        return "bg-cyan-950/60 text-cyan-300 border-cyan-500/40 shadow-[0_0_12px_rgba(6,182,212,0.2)]";
      case "indigo":
        return "bg-indigo-950/60 text-indigo-300 border-indigo-500/40 shadow-[0_0_12px_rgba(99,102,241,0.2)]";
      case "purple":
        return "bg-purple-950/60 text-purple-300 border-purple-500/40 shadow-[0_0_12px_rgba(168,85,247,0.2)]";
      case "red":
        return "bg-rose-950/60 text-rose-300 border-rose-500/40 shadow-[0_0_12px_rgba(244,63,94,0.2)]";
      case "emerald":
        return "bg-emerald-950/60 text-emerald-300 border-emerald-500/40 shadow-[0_0_12px_rgba(16,185,129,0.2)]";
      default:
        return "bg-slate-900 text-slate-300 border-slate-700";
    }
  };

  return (
    <div className="glass-card glass-card-hover rounded-2xl p-5 sm:p-6 border border-cyan-500/20 shadow-xl flex flex-col justify-between">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-950/60 border border-blue-500/30 text-blue-400">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-mono">ISP & Hosting Provider</h3>
              <p className="text-xs text-slate-400 font-mono">Infrastructure & Organization</p>
            </div>
          </div>
        </div>

        {/* Detected Provider Highlight Card */}
        <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 mb-4">
          <span className="text-xs font-mono text-slate-400 block mb-1.5 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
            Detected Cloud / Hosting Provider
          </span>
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="text-lg font-bold font-mono text-white">
              {hostingProvider.name}
            </span>
            <span
              className={`px-3 py-1 rounded-full text-xs font-mono font-semibold border ${getBadgeClass(
                hostingProvider.badgeColor
              )}`}
            >
              {hostingProvider.category}
            </span>
          </div>
        </div>

        {/* ISP Details List */}
        <div className="space-y-3 font-mono">
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-xs text-slate-400 flex items-center gap-2">
              <Building2 className="w-3.5 h-3.5 text-cyan-400" />
              ISP Name
            </span>
            <span className="text-xs sm:text-sm font-semibold text-slate-100 truncate max-w-[200px] text-right">
              {isp.name}
            </span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-xs text-slate-400 flex items-center gap-2">
              <Building2 className="w-3.5 h-3.5 text-purple-400" />
              Organization
            </span>
            <span className="text-xs sm:text-sm font-semibold text-slate-100 truncate max-w-[200px] text-right">
              {isp.organization || isp.name}
            </span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-xs text-slate-400 flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5 text-blue-400" />
              ASN Number
            </span>
            <span className="text-xs font-bold font-mono text-cyan-300">
              {isp.asn || "N/A"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
