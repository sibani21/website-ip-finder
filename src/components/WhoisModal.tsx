import React, { useState } from "react";
import { ShieldCheck, Calendar, Server, FileText, X, ExternalLink, Globe, CheckCircle2, Copy, Code } from "lucide-react";
import { WhoisInfo } from "../types";

interface WhoisModalProps {
  whois: WhoisInfo;
  isOpen: boolean;
  onClose: () => void;
  onCopyText: (text: string, label: string) => void;
}

export const WhoisModal: React.FC<WhoisModalProps> = ({ whois, isOpen, onClose, onCopyText }) => {
  const [showRaw, setShowRaw] = useState(false);

  if (!isOpen) return null;

  const formatDate = (dateStr: string) => {
    if (!dateStr || dateStr === "N/A") return "Not Disclosed";
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return dateStr;
      return d.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div
        className="relative w-full max-w-2xl max-h-[90vh] glass-card rounded-2xl border border-cyan-500/30 shadow-2xl flex flex-col overflow-hidden cyber-glow-cyan"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/80">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-purple-950/60 border border-purple-500/30 text-purple-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-mono text-white flex items-center gap-2">
                WHOIS & RDAP Registry Details
              </h3>
              <p className="text-xs font-mono text-cyan-400">{whois.domainName}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowRaw(!showRaw)}
              className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors flex items-center gap-1 cursor-pointer"
              title="Toggle JSON / Raw data"
            >
              <Code className="w-3.5 h-3.5 text-cyan-400" />
              <span>{showRaw ? "Formatted View" : "JSON Data"}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5 font-mono">
          {showRaw ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => onCopyText(JSON.stringify(whois, null, 2), "WHOIS JSON")}
                className="absolute top-2 right-2 px-2.5 py-1 rounded text-xs bg-slate-800 text-cyan-300 hover:bg-slate-700 flex items-center gap-1"
              >
                <Copy className="w-3 h-3" />
                <span>Copy JSON</span>
              </button>
              <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-cyan-300 overflow-x-auto leading-relaxed">
                {JSON.stringify(whois, null, 2)}
              </pre>
            </div>
          ) : (
            <>
              {/* Registrar Info */}
              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80">
                <span className="text-xs text-slate-400 flex items-center gap-1.5 mb-1">
                  <Globe className="w-3.5 h-3.5 text-cyan-400" />
                  Domain Registrar
                </span>
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-base font-bold text-slate-100">{whois.registrar}</span>
                  {whois.registrarUrl && (
                    <a
                      href={
                        whois.registrarUrl.startsWith("http")
                          ? whois.registrarUrl
                          : `https://${whois.registrarUrl}`
                      }
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-cyan-400 hover:underline"
                    >
                      <span>Registrar Site</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>

              {/* Dates Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <span className="text-xs text-slate-400 flex items-center gap-1.5 mb-1">
                    <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                    Registration Date
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-100">
                    {formatDate(whois.registrationDate)}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <span className="text-xs text-slate-400 flex items-center gap-1.5 mb-1">
                    <Calendar className="w-3.5 h-3.5 text-rose-400" />
                    Expiration Date
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-100">
                    {formatDate(whois.expirationDate)}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <span className="text-xs text-slate-400 flex items-center gap-1.5 mb-1">
                    <Calendar className="w-3.5 h-3.5 text-blue-400" />
                    Last Updated Date
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-100">
                    {formatDate(whois.updatedDate)}
                  </span>
                </div>
              </div>

              {/* Status Badges */}
              {whois.status && whois.status.length > 0 && (
                <div>
                  <span className="text-xs text-slate-400 block mb-2">Domain Status Flags</span>
                  <div className="flex flex-wrap gap-1.5">
                    {whois.status.map((st, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono font-medium bg-slate-900 text-slate-300 border border-slate-800"
                      >
                        <CheckCircle2 className="w-3 h-3 text-cyan-400" />
                        <span>{st}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Name Servers */}
              {whois.nameServers && whois.nameServers.length > 0 && (
                <div>
                  <span className="text-xs text-slate-400 block mb-2 flex items-center gap-1">
                    <Server className="w-3.5 h-3.5 text-purple-400" />
                    Registered Name Servers
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {whois.nameServers.map((ns, i) => (
                      <div
                        key={i}
                        className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800 text-xs text-slate-200 truncate"
                      >
                        {ns}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Data Source Note */}
              <div className="pt-2 text-[11px] text-slate-500 text-center">
                Query Source: {whois.rawSource || "Official ICANN RDAP Registry"}
              </div>
            </>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-900/80 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onCopyText(JSON.stringify(whois), "WHOIS Record")}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold text-cyan-300 bg-cyan-950/60 border border-cyan-800/60 hover:bg-cyan-900/80 cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copy Details</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg text-xs font-mono font-semibold text-slate-300 bg-slate-800 hover:bg-slate-700 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
