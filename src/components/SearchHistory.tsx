import React from "react";
import { History, Trash2, ArrowRight, Globe } from "lucide-react";
import { HistoryItem } from "../types";

interface SearchHistoryProps {
  history: HistoryItem[];
  onSelectHistory: (domain: string) => void;
  onClearHistory: () => void;
}

export const SearchHistory: React.FC<SearchHistoryProps> = ({
  history,
  onSelectHistory,
  onClearHistory,
}) => {
  if (history.length === 0) return null;

  return (
    <div className="relative z-10 max-w-7xl mx-auto px-4 mt-8 mb-6">
      <div className="glass-card rounded-2xl p-4 border border-slate-800">
        <div className="flex items-center justify-between mb-3 px-1">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
            <History className="w-4 h-4 text-cyan-400" />
            <span className="font-bold">Recent Domain Scans ({history.length})</span>
          </div>
          <button
            type="button"
            onClick={onClearHistory}
            className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
          >
            <Trash2 className="w-3 h-3" />
            <span>Clear History</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
          {history.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectHistory(item.domain)}
              className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/90 hover:border-cyan-500/50 transition-all text-left group cursor-pointer"
            >
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="text-xs font-bold font-mono text-white truncate group-hover:text-cyan-300">
                  {item.domain}
                </span>
                <ArrowRight className="w-3 h-3 text-slate-500 group-hover:text-cyan-400 transition-transform group-hover:translate-x-0.5" />
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                <span className="truncate">{item.ip}</span>
                <span>{item.countryCode}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
