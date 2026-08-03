import React, { useState } from "react";
import { Database, Copy, Check, Filter } from "lucide-react";
import { DnsRecords } from "../types";

interface DnsRecordsCardProps {
  dns: DnsRecords;
  onCopyText: (text: string, label: string) => void;
}

type TabType = "ALL" | "A" | "AAAA" | "CNAME" | "MX" | "NS" | "TXT";

export const DnsRecordsCard: React.FC<DnsRecordsCardProps> = ({ dns, onCopyText }) => {
  const [activeTab, setActiveTab] = useState<TabType>("ALL");
  const [copiedIdx, setCopiedIdx] = useState<string | null>(null);

  const handleCopy = (text: string, key: string) => {
    onCopyText(text, "DNS Record");
    setCopiedIdx(key);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  const totalCount =
    dns.A.length +
    dns.AAAA.length +
    dns.CNAME.length +
    dns.MX.length +
    dns.NS.length +
    dns.TXT.length;

  const tabs: { key: TabType; label: string; count: number }[] = [
    { key: "ALL", label: "All Records", count: totalCount },
    { key: "A", label: "A (IPv4)", count: dns.A.length },
    { key: "AAAA", label: "AAAA (IPv6)", count: dns.AAAA.length },
    { key: "CNAME", label: "CNAME", count: dns.CNAME.length },
    { key: "MX", label: "MX (Mail)", count: dns.MX.length },
    { key: "NS", label: "NS (Nameserver)", count: dns.NS.length },
    { key: "TXT", label: "TXT (Text)", count: dns.TXT.length },
  ];

  return (
    <div className="glass-card rounded-2xl p-5 sm:p-6 border border-cyan-500/20 shadow-xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-cyan-950/60 border border-cyan-500/30 text-cyan-400">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white font-mono flex items-center gap-2">
              DNS Records
              <span className="px-2 py-0.5 rounded-full text-xs font-mono font-semibold bg-cyan-950 text-cyan-400 border border-cyan-800">
                {totalCount} Found
              </span>
            </h3>
            <p className="text-xs text-slate-400 font-mono">Domain Name System Configuration</p>
          </div>
        </div>

        {/* Tab Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all whitespace-nowrap cursor-pointer ${
                activeTab === tab.key
                  ? "bg-cyan-500 text-slate-950 font-bold shadow-[0_0_12px_rgba(6,182,212,0.4)]"
                  : "bg-slate-900/80 text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-slate-800"
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      {/* Record Listings */}
      <div className="space-y-3 font-mono">
        {/* A Records */}
        {(activeTab === "ALL" || activeTab === "A") && dns.A.length > 0 && (
          <div className="space-y-2">
            <span className="text-xs font-bold text-cyan-400 block px-1">A Records (IPv4 Addresses)</span>
            {dns.A.map((ip, i) => (
              <div
                key={`a-${i}`}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-cyan-500/40 transition-colors"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-950 text-cyan-300 border border-cyan-800">
                    A
                  </span>
                  <span className="text-sm font-semibold text-slate-100 truncate">{ip}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(ip, `a-${i}`)}
                  className="p-1.5 text-slate-400 hover:text-cyan-300 hover:bg-slate-800 rounded-lg transition-colors"
                  title="Copy Record"
                >
                  {copiedIdx === `a-${i}` ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* AAAA Records */}
        {(activeTab === "ALL" || activeTab === "AAAA") && dns.AAAA.length > 0 && (
          <div className="space-y-2">
            <span className="text-xs font-bold text-purple-400 block px-1">AAAA Records (IPv6 Addresses)</span>
            {dns.AAAA.map((ip, i) => (
              <div
                key={`aaaa-${i}`}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-purple-500/40 transition-colors"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-950 text-purple-300 border border-purple-800">
                    AAAA
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-100 truncate">{ip}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(ip, `aaaa-${i}`)}
                  className="p-1.5 text-slate-400 hover:text-purple-300 hover:bg-slate-800 rounded-lg transition-colors"
                  title="Copy Record"
                >
                  {copiedIdx === `aaaa-${i}` ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* CNAME Records */}
        {(activeTab === "ALL" || activeTab === "CNAME") && dns.CNAME.length > 0 && (
          <div className="space-y-2">
            <span className="text-xs font-bold text-blue-400 block px-1">CNAME Records (Canonical Alias)</span>
            {dns.CNAME.map((cname, i) => (
              <div
                key={`cname-${i}`}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-blue-500/40 transition-colors"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-950 text-blue-300 border border-blue-800">
                    CNAME
                  </span>
                  <span className="text-sm font-semibold text-slate-100 truncate">{cname}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(cname, `cname-${i}`)}
                  className="p-1.5 text-slate-400 hover:text-blue-300 hover:bg-slate-800 rounded-lg transition-colors"
                >
                  {copiedIdx === `cname-${i}` ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* MX Records */}
        {(activeTab === "ALL" || activeTab === "MX") && dns.MX.length > 0 && (
          <div className="space-y-2">
            <span className="text-xs font-bold text-amber-400 block px-1">MX Records (Mail Servers)</span>
            {dns.MX.map((mx, i) => (
              <div
                key={`mx-${i}`}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-amber-500/40 transition-colors"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-950 text-amber-300 border border-amber-800">
                    MX
                  </span>
                  <span className="text-xs font-semibold px-1.5 py-0.5 rounded bg-slate-900 text-slate-400">
                    Priority: {mx.priority}
                  </span>
                  <span className="text-sm font-semibold text-slate-100 truncate">{mx.exchange}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(mx.exchange, `mx-${i}`)}
                  className="p-1.5 text-slate-400 hover:text-amber-300 hover:bg-slate-800 rounded-lg transition-colors"
                >
                  {copiedIdx === `mx-${i}` ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* NS Records */}
        {(activeTab === "ALL" || activeTab === "NS") && dns.NS.length > 0 && (
          <div className="space-y-2">
            <span className="text-xs font-bold text-emerald-400 block px-1">NS Records (Name Servers)</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {dns.NS.map((ns, i) => (
                <div
                  key={`ns-${i}`}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-emerald-500/40 transition-colors"
                >
                  <div className="flex items-center gap-2 overflow-hidden">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-800">
                      NS
                    </span>
                    <span className="text-xs font-semibold text-slate-100 truncate">{ns}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(ns, `ns-${i}`)}
                    className="p-1.5 text-slate-400 hover:text-emerald-300 hover:bg-slate-800 rounded-lg transition-colors shrink-0"
                  >
                    {copiedIdx === `ns-${i}` ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TXT Records */}
        {(activeTab === "ALL" || activeTab === "TXT") && dns.TXT.length > 0 && (
          <div className="space-y-2">
            <span className="text-xs font-bold text-teal-400 block px-1">TXT Records (Text / Verification)</span>
            {dns.TXT.map((txt, i) => (
              <div
                key={`txt-${i}`}
                className="flex items-start justify-between p-3 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-teal-500/40 transition-colors gap-3"
              >
                <div className="flex items-start gap-3 overflow-hidden">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-950 text-teal-300 border border-teal-800 shrink-0 mt-0.5">
                    TXT
                  </span>
                  <span className="text-xs font-mono text-slate-200 break-all leading-relaxed">{txt}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(txt, `txt-${i}`)}
                  className="p-1.5 text-slate-400 hover:text-teal-300 hover:bg-slate-800 rounded-lg transition-colors shrink-0"
                >
                  {copiedIdx === `txt-${i}` ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Empty State when no records found for selected tab */}
        {totalCount === 0 && (
          <div className="p-8 text-center text-slate-400 font-mono text-xs">
            No DNS records were detected for this domain.
          </div>
        )}
      </div>
    </div>
  );
};
