import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { SearchForm } from "./components/SearchForm";
import { ScanningAnimation } from "./components/ScanningAnimation";
import { DomainOverviewCard } from "./components/DomainOverviewCard";
import { HostingGeoCard } from "./components/HostingGeoCard";
import { IspHostingCard } from "./components/IspHostingCard";
import { DnsRecordsCard } from "./components/DnsRecordsCard";
import { WhoisModal } from "./components/WhoisModal";
import { CyberBackground } from "./components/CyberBackground";
import { SearchHistory } from "./components/SearchHistory";
import { ToastContainer } from "./components/Toast";
import { LookupResult, HistoryItem, ToastMessage } from "./types";
import { ShieldCheck, Copy, Download, AlertTriangle, RefreshCw } from "lucide-react";

export default function App() {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [activeDomain, setActiveDomain] = useState<string>("");
  const [result, setResult] = useState<LookupResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [isWhoisOpen, setIsWhoisOpen] = useState<boolean>(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Load search history from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("website_ip_finder_history");
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch (e) {
      console.warn("Could not load history from localStorage:", e);
    }
  }, []);

  const addToast = (title: string, message?: string, type: "success" | "error" | "info" = "success") => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleCopyIp = (ip: string) => {
    navigator.clipboard.writeText(ip);
    addToast("IP Address Copied Successfully", ip, "success");
  };

  const handleCopyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    addToast(`${label} Copied to Clipboard`, undefined, "success");
  };

  const handleSearch = async (domain: string) => {
    setIsLoading(true);
    setActiveDomain(domain);
    setError(null);

    try {
      const response = await fetch(`/api/lookup?domain=${encodeURIComponent(domain)}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to retrieve information for this website.");
      }

      setResult(data);

      // Save to history
      const newHistoryItem: HistoryItem = {
        id: Date.now().toString(),
        domain: data.domain,
        ip: data.primaryIp,
        country: data.geolocation.country,
        countryCode: data.geolocation.countryCode,
        hostingProvider: data.hostingProvider.name,
        timestamp: new Date().toISOString(),
      };

      setHistory((prev) => {
        const filtered = prev.filter((h) => h.domain.toLowerCase() !== data.domain.toLowerCase());
        const updated = [newHistoryItem, ...filtered].slice(0, 10);
        try {
          localStorage.setItem("website_ip_finder_history", JSON.stringify(updated));
        } catch (e) {
          // ignore
        }
        return updated;
      });
    } catch (err: any) {
      setError(err.message || "An error occurred while scanning the website.");
      setResult(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setResult(null);
    setError(null);
    setActiveDomain("");
  };

  const handleClearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem("website_ip_finder_history");
    } catch (e) {
      // ignore
    }
    addToast("Search history cleared", undefined, "info");
  };

  const handleExportJson = () => {
    if (!result) return;
    const jsonStr = JSON.stringify(result, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${result.domain}_network_report.json`;
    a.click();
    URL.revokeObjectURL(url);
    addToast("Network Report Downloaded", `${result.domain}_network_report.json`, "success");
  };

  return (
    <div className="relative min-h-screen pb-16 overflow-x-hidden font-sans">
      {/* Canvas Animated Cyber Background */}
      <CyberBackground />

      {/* Header Section */}
      <Header />

      {/* Main Container */}
      <main className="relative z-10 max-w-7xl mx-auto px-4">
        {/* Search Input Area */}
        <SearchForm
          onSearch={handleSearch}
          onClear={handleClear}
          isLoading={isLoading}
          currentDomain={activeDomain}
        />

        {/* Loading / Scanning State */}
        {isLoading && <ScanningAnimation domain={activeDomain} />}

        {/* Error State Banner */}
        {!isLoading && error && (
          <div className="max-w-2xl mx-auto my-6 p-6 rounded-2xl bg-slate-950/90 border border-rose-500/40 shadow-[0_0_30px_rgba(244,63,94,0.2)] text-center font-mono animate-fade-in">
            <div className="flex justify-center mb-3">
              <div className="p-3 rounded-2xl bg-rose-950/60 border border-rose-500/40 text-rose-400">
                <AlertTriangle className="w-8 h-8" />
              </div>
            </div>
            <h3 className="text-lg font-bold text-rose-300 mb-2">Scan Encountered an Error</h3>
            <p className="text-sm text-slate-300 mb-4">{error}</p>
            <button
              type="button"
              onClick={() => handleSearch(activeDomain)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-rose-400 hover:bg-rose-300 transition-all cursor-pointer shadow-lg"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Retry Search</span>
            </button>
          </div>
        )}

        {/* Results Dashboard */}
        {!isLoading && result && (
          <div className="space-y-6 animate-fade-in transition-all">
            {/* Top Toolbar / Quick Action Bar */}
            <div className="glass-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 border border-cyan-500/30 shadow-lg">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-mono font-bold text-slate-200">
                  SCAN COMPLETED FOR <span className="text-cyan-400">{result.domain}</span>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Prominent WHOIS Button */}
                <button
                  type="button"
                  onClick={() => setIsWhoisOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold text-slate-950 bg-gradient-to-r from-purple-400 to-indigo-400 hover:from-purple-300 hover:to-indigo-300 shadow-[0_0_15px_rgba(168,85,247,0.4)] transition-all cursor-pointer active:scale-95"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>WHOIS Information</span>
                </button>

                {/* Copy IP Button */}
                <button
                  type="button"
                  onClick={() => handleCopyIp(result.primaryIp)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold text-cyan-300 bg-cyan-950/80 border border-cyan-500/50 hover:bg-cyan-900/80 transition-all cursor-pointer active:scale-95"
                >
                  <Copy className="w-4 h-4" />
                  <span>Copy IP Address</span>
                </button>

                {/* Export JSON Button */}
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-medium text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800 transition-all cursor-pointer"
                  title="Download JSON Network Report"
                >
                  <Download className="w-4 h-4 text-cyan-400" />
                  <span className="hidden sm:inline">Export JSON</span>
                </button>
              </div>
            </div>

            {/* Dashboard Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 1: Domain Overview & IP */}
              <div className="md:col-span-1">
                <DomainOverviewCard data={result} onCopyIp={handleCopyIp} />
              </div>

              {/* Card 2: Hosting Geolocation & Country */}
              <div className="md:col-span-1">
                <HostingGeoCard geo={result.geolocation} />
              </div>

              {/* Card 3: ISP & Detected Hosting Provider */}
              <div className="md:col-span-1">
                <IspHostingCard isp={result.isp} hostingProvider={result.hostingProvider} />
              </div>
            </div>

            {/* DNS Records Inspector Card */}
            <div>
              <DnsRecordsCard dns={result.dnsRecords} onCopyText={handleCopyText} />
            </div>

            {/* WHOIS Modal */}
            <WhoisModal
              whois={result.whois}
              isOpen={isWhoisOpen}
              onClose={() => setIsWhoisOpen(false)}
              onCopyText={handleCopyText}
            />
          </div>
        )}

        {/* Search History Bar */}
        <SearchHistory
          history={history}
          onSelectHistory={handleSearch}
          onClearHistory={handleClearHistory}
        />
      </main>

      {/* Toast Feedback */}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />
    </div>
  );
}
