import React from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { ToastMessage } from "../types";

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto flex items-center justify-between p-3.5 rounded-xl border shadow-2xl backdrop-blur-md transition-all duration-300 font-mono text-xs sm:text-sm animate-slide-up ${
            toast.type === "success"
              ? "bg-slate-950/90 border-cyan-500/50 text-cyan-200 shadow-[0_0_20px_rgba(6,182,212,0.3)]"
              : toast.type === "error"
              ? "bg-slate-950/90 border-rose-500/50 text-rose-200 shadow-[0_0_20px_rgba(244,63,94,0.3)]"
              : "bg-slate-950/90 border-blue-500/50 text-blue-200 shadow-[0_0_20px_rgba(59,130,246,0.3)]"
          }`}
        >
          <div className="flex items-center gap-2.5 overflow-hidden">
            {toast.type === "success" ? (
              <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0" />
            ) : toast.type === "error" ? (
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
            ) : (
              <Info className="w-5 h-5 text-blue-400 shrink-0" />
            )}
            <div>
              <span className="font-bold block">{toast.title}</span>
              {toast.message && <span className="text-slate-400 text-[11px] block">{toast.message}</span>}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            className="p-1 text-slate-400 hover:text-white rounded transition-colors ml-2 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
