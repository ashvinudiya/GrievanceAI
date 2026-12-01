import React from 'react';
import { AlertTriangle, ShieldCheck, Database } from 'lucide-react';

interface SyntheticBannerProps {
  onDismiss?: () => void;
}

export const SyntheticBanner: React.FC<SyntheticBannerProps> = () => {
  return (
    <div className="bg-gradient-to-r from-navy-900 via-navy-850 to-navy-900 border-b border-brand-purple/30 px-4 py-2.5 text-xs text-slate-300">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-purple"></span>
          </span>
          <span className="font-semibold text-purple-300 tracking-wide uppercase text-[10px] bg-brand-purple/20 px-2 py-0.5 rounded border border-brand-purple/40">
            PromptWars P1 Demo Environment
          </span>
          <span className="text-slate-300 flex items-center gap-1.5">
            <Database className="w-3.5 h-3.5 text-cyan-400" />
            <strong className="text-slate-200">Synthetically Generated Dataset:</strong>
            Simulated root causes, repeat complaint cycles, and preventive analytics for research & demonstration.
          </span>
        </div>
        <div className="flex items-center gap-3 text-[11px] text-slate-400">
          <span className="flex items-center gap-1 text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-800/40">
            <ShieldCheck className="w-3 h-3" /> Zero PII / Anonymized
          </span>
          <span className="hidden md:inline text-slate-400 border-l border-navy-700 pl-3">
            Not connected to live CM Helpline 181 systems
          </span>
        </div>
      </div>
    </div>
  );
};
