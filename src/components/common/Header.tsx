import React from 'react';
import {
  Menu,
  Bell,
  Search,
  RefreshCw,
  Sparkles,
  ShieldAlert,
  SlidersHorizontal,
  Download
} from 'lucide-react';
import { PageId } from '../../types/grievance';

interface HeaderProps {
  currentPage: PageId;
  onOpenMobile: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onResetData?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onOpenMobile,
  searchQuery,
  onSearchChange,
  onResetData
}) => {
  const pageTitles: Record<PageId, { title: string; subtitle: string; icon: string }> = {
    overview: {
      title: 'Statewide Grievance Overview',
      subtitle: 'Executive intelligence, repeat complaint velocity & root-cause indicators',
      icon: '📊'
    },
    complaints: {
      title: 'Complaints Explorer & Triage',
      subtitle: 'Multi-parameter exploration across synthetic departments, districts and SLA status',
      icon: '🔍'
    },
    'repeat-detection': {
      title: 'Repeat Complaint Detection Engine',
      subtitle: 'Synthetically clustered grievance loops, citizen churn patterns & failure cycles',
      icon: '🔁'
    },
    'root-causes': {
      title: 'Systemic Root Cause Intelligence',
      subtitle: 'Algorithmic diagnosis of process bottlenecks, spare shortages and tech sync deadlocks',
      icon: '🧠'
    },
    'district-analytics': {
      title: 'District-wise Comparative Analytics',
      subtitle: 'Cross-district repeat grievance rates, SLA compliance scores and hotspot rankings',
      icon: '🗺️'
    },
    recommendations: {
      title: 'Preventive Action Recommendations',
      subtitle: 'Data-driven policy interventions and operational redesign to avert future grievances',
      icon: '✨'
    },
    interventions: {
      title: 'Intervention Execution Tracking',
      subtitle: 'Live milestone audits, repeat rate reduction telemetry & averted complaint KPIs',
      icon: '📋'
    }
  };

  const current = pageTitles[currentPage] || pageTitles.overview;

  return (
    <header className="sticky top-0 z-30 bg-navy-900/90 backdrop-blur-md border-b border-navy-800/80 px-4 lg:px-8 py-3.5">
      <div className="flex items-center justify-between gap-4">
        {/* Left: Mobile Toggle & Page Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenMobile}
            className="p-2 rounded-lg bg-navy-800 text-slate-300 hover:text-white hover:bg-navy-700 lg:hidden focus:outline-none"
            aria-label="Toggle Navigation"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg">{current.icon}</span>
              <h1 className="text-base lg:text-lg font-bold text-white tracking-tight">
                {current.title}
              </h1>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-brand-purple/20 text-purple-300 border border-brand-purple/40">
                PROMPTWARS P1
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              {current.subtitle}
            </p>
          </div>
        </div>

        {/* Right: Search, Actions, Profile */}
        <div className="flex items-center gap-3">
          {/* Search Box */}
          <div className="relative hidden md:block w-64 lg:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search complaint ID, citizen, block..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-navy-950/80 border border-navy-700/80 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-400 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple transition-all"
            />
          </div>

          {/* Alert Status Pill */}
          <div className="hidden xl:flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-rose-950/40 border border-rose-800/40 text-xs text-rose-300">
            <ShieldAlert className="w-4 h-4 text-rose-400 animate-pulse" />
            <span>14 Repeat Clusters Flagged</span>
          </div>

          {/* Quick Refresh simulation */}
          {onResetData && (
            <button
              onClick={onResetData}
              title="Reset Filters & Demo View"
              className="p-2 rounded-lg bg-navy-800/80 text-slate-300 hover:text-white hover:bg-navy-700 border border-navy-700 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          )}

          {/* Officer Persona Profile */}
          <div className="flex items-center gap-2.5 pl-2 border-l border-navy-800">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-purple to-indigo-600 flex items-center justify-center text-xs font-bold text-white shadow-md">
              GA
            </div>
            <div className="hidden lg:block text-left text-xs">
              <div className="font-semibold text-slate-200">Grievance Cell</div>
              <div className="text-[10px] text-slate-400">Chief Secretary Desk (Simulated)</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
