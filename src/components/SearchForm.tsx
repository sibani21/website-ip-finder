import React, { useState, FormEvent } from "react";
import { Search, X, Globe2, Sparkles, ArrowRight } from "lucide-react";

interface SearchFormProps {
  onSearch: (domain: string) => void;
  onClear: () => void;
  isLoading: boolean;
  currentDomain?: string;
}

const EXAMPLE_DOMAINS = [
  "google.com",
  "github.com",
  "openai.com",
  "cloudflare.com",
  "wikipedia.org",
];

export const SearchForm: React.FC<SearchFormProps> = ({
  onSearch,
  onClear,
  isLoading,
  currentDomain = "",
}) => {
  const [inputValue, setInputValue] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();

    if (!trimmed) {
      setErrorMsg("Please enter a website URL or domain name.");
      return;
    }

    // Basic domain validation
    let sanitized = trimmed.replace(/^https?:\/\//i, "").split("/")[0].split("?")[0];
    if (sanitized.length < 3 || (!sanitized.includes(".") && !sanitized.includes("localhost"))) {
      setErrorMsg("Invalid domain format. Example: google.com or github.com");
      return;
    }

    setErrorMsg(null);
    onSearch(sanitized);
  };

  const handleClear = () => {
    setInputValue("");
    setErrorMsg(null);
    onClear();
  };

  const handleExampleClick = (domain: string) => {
    setInputValue(domain);
    setErrorMsg(null);
    onSearch(domain);
  };

  return (
    <div className="relative z-10 max-w-3xl mx-auto px-4 mb-8">
      <div className="relative glass-card rounded-2xl p-4 sm:p-6 shadow-2xl border border-cyan-500/20 cyber-glow-cyan">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative flex flex-col sm:flex-row items-center gap-3">
            {/* Input Wrapper */}
            <div className="relative w-full flex-1">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Globe2 className="h-5 w-5 text-cyan-400" />
              </div>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="Enter Website URL or Domain Name (e.g. google.com)"
                disabled={isLoading}
                className={`w-full pl-11 pr-10 py-3.5 sm:py-4 bg-slate-950/80 text-slate-100 placeholder-slate-500 rounded-xl border font-mono text-sm sm:text-base focus:outline-none focus:ring-2 transition-all shadow-inner ${
                  errorMsg
                    ? "border-rose-500/80 focus:ring-rose-500/50"
                    : "border-slate-800 focus:border-cyan-500/60 focus:ring-cyan-500/30"
                }`}
              />
              {inputValue && (
                <button
                  type="button"
                  onClick={() => setInputValue("")}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-500 hover:text-slate-300 transition-colors"
                  title="Clear input"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
              <button
                type="submit"
                disabled={isLoading}
                className="relative group flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-4 rounded-xl font-semibold text-sm sm:text-base text-slate-950 bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 transition-all duration-300 shadow-[0_0_20px_rgba(6,182,212,0.4)] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer active:scale-95"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                    <span>Scanning...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5 text-slate-950 group-hover:scale-110 transition-transform" />
                    <span>Search</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleClear}
                disabled={isLoading}
                className="inline-flex items-center justify-center px-4 py-3.5 sm:py-4 rounded-xl font-medium text-sm text-slate-400 bg-slate-900/80 border border-slate-800 hover:border-slate-700 hover:text-slate-200 transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
                title="Clear all results"
              >
                Clear
              </button>
            </div>
          </div>

          {/* Validation Error Message */}
          {errorMsg && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-rose-950/40 border border-rose-500/30 text-rose-300 text-xs sm:text-sm font-sans animate-fade-in">
              <X className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Example Quick Domains */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-400 mr-1">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              Examples:
            </span>
            {EXAMPLE_DOMAINS.map((domain) => (
              <button
                key={domain}
                type="button"
                onClick={() => handleExampleClick(domain)}
                disabled={isLoading}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-mono text-cyan-300 bg-cyan-950/40 border border-cyan-800/40 hover:bg-cyan-900/60 hover:border-cyan-500/60 transition-all cursor-pointer disabled:opacity-50"
              >
                <span>{domain}</span>
                <ArrowRight className="w-3 h-3 opacity-60" />
              </button>
            ))}
          </div>
        </form>
      </div>
    </div>
  );
};
