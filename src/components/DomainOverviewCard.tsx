import React from "react";
import { Globe, Copy, ExternalLink, Activity, CheckCircle, ShieldCheck, Server } from "lucide-react";
import { LookupResult } from "../types";

interface DomainOverviewCardProps {
  data: LookupResult;
  onCopyIp: (ip: string) => void;
}

export const DomainOverviewCard: React.FC<DomainOverviewCardProps> = ({ data, onCopyIp }) => {
  return (
    <div className="glass-card glass-card-hover rounded-2xl p-5 sm:p-6 border border-cyan-500/20 shadow-xl relative overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-cyan-950/60 border border-cyan-500/30 text-cyan-400">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white font-mono flex items-center gap-2">
              {data.domain}
              <a
                href={`https://${data.domain}`}
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 hover:text-cyan-400 transition-colors"
                title="Open Website in new tab"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </h3>
            <p className="text-xs text-slate-400 font-mono">Website Domain & Primary IP</p>
          </div>
        </div>

        {/* Latency / Ping Badge */}
        <div className="flex flex-col items-end">
          <div
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-medium ${
              data.ping.alive
                ? "bg-emerald-950/60 text-emerald-400 border border-emerald-500/30"
                : "bg-slate-900 text-slate-400 border border-slate-800"
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>{data.ping.alive ? `${data.ping.latencyMs} ms` : "Ping Timeout"}</span>
          </div>
          {data.ping.statusCode && (
            <span className="text-[10px] font-mono text-slate-400 mt-1">
              HTTP {data.ping.statusCode}
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* IPv4 Address */}
        <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between">
          <div className="overflow-hidden">
            <span className="text-xs font-mono text-cyan-400 block mb-0.5">Primary IPv4</span>
            <span className="font-mono text-base font-bold text-slate-100 truncate block">
              {data.ipv4.length > 0 ? data.ipv4[0] : "Not Available"}
            </span>
            {data.ipv4.length > 1 && (
              <span className="text-[10px] font-mono text-slate-400">
                +{data.ipv4.length - 1} additional IPv4 addresses
              </span>
            )}
          </div>
          {data.primaryIp && (
            <button
              type="button"
              onClick={() => onCopyIp(data.primaryIp)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold text-cyan-300 bg-cyan-950/60 border border-cyan-800/60 hover:bg-cyan-900/80 hover:border-cyan-500/60 transition-all cursor-pointer active:scale-95 shrink-0 ml-2"
              title="Copy IPv4 to Clipboard"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </button>
          )}
        </div>

        {/* IPv6 Address */}
        <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between">
          <div className="overflow-hidden">
            <span className="text-xs font-mono text-purple-400 block mb-0.5">IPv6 Address</span>
            <span className="font-mono text-sm font-semibold text-slate-200 truncate block">
              {data.ipv6.length > 0 ? data.ipv6[0] : "No IPv6 Detected"}
            </span>
            {data.ipv6.length > 1 && (
              <span className="text-[10px] font-mono text-slate-400">
                +{data.ipv6.length - 1} additional IPv6 addresses
              </span>
            )}
          </div>
          {data.ipv6.length > 0 && (
            <button
              type="button"
              onClick={() => onCopyIp(data.ipv6[0])}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold text-purple-300 bg-purple-950/60 border border-purple-800/60 hover:bg-purple-900/80 hover:border-purple-500/60 transition-all cursor-pointer active:scale-95 shrink-0 ml-2"
              title="Copy IPv6 to Clipboard"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </button>
          )}
        </div>
      </div>

      {/* Reverse DNS Hostname */}
      {data.reverseDns && (
        <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center gap-2 text-xs font-mono text-slate-400">
          <Server className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span>Reverse DNS (PTR):</span>
          <span className="text-slate-200 truncate font-semibold">{data.reverseDns}</span>
        </div>
      )}
    </div>
  );
};
