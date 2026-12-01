import React from 'react';
import {
  LayoutDashboard,
  Search,
  Repeat,
  BrainCircuit,
  MapPin,
  Sparkles,
  ClipboardCheck,
  Shield,
  Layers,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { PageId } from '../../types/grievance';

interface SidebarProps {
  currentPage: PageId;
  onSelectPage: (page: PageId) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentPage,
  onSelectPage,
  mobileOpen,
  onCloseMobile
}) => {
  const navItems: { id: PageId; label: string; icon: React.ElementType; badge?: string; badgeColor?: string }[] = [
    { id: 'overview', label: 'Overview Dashboard', icon: LayoutDashboard },
    { id: 'complaints', label: 'Complaints Explorer', icon: Search, badge: '28.4k' },
    { id: 'repeat-detection', label: 'Repeat Detection', icon: Repeat, badge: '14 Clusters', badgeColor: 'bg-rose-950/80 text-rose-300 border-rose-800/60' },
    { id: 'root-causes', label: 'Root Cause Intelligence', icon: BrainCircuit, badge: '5 Core Modes', badgeColor: 'bg-purple-950/80 text-purple-300 border-purple-800/60' },
    { id: 'district-analytics', label: 'District Analytics', icon: MapPin },
    { id: 'recommendations', label: 'Preventive Actions', icon: Sparkles, badge: 'New', badgeColor: 'bg-emerald-950/80 text-emerald-300 border-emerald-800/60' },
    { id: 'interventions', label: 'Intervention Tracking', icon: ClipboardCheck, badge: '4 Active' },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-navy-950/95 backdrop-blur-xl border-r border-navy-800/80 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-navy-800/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-purple to-indigo-500 p-0.5 shadow-lg shadow-brand-purple/20 flex items-center justify-center">
              <div className="w-full h-full bg-navy-950 rounded-[10px] flex items-center justify-center">
                <Shield className="w-5 h-5 text-brand-purpleGlow" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg text-white tracking-tight">Grievance<span className="text-brand-purpleGlow">AI</span></span>
                <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-brand-purple/20 text-purple-300 border border-brand-purple/40">
                  P1
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium">Root-Cause & Repeat Prevention</p>
            </div>
          </div>

          <div className="mt-4 px-3 py-2 rounded-lg bg-navy-900/90 border border-navy-800 flex items-center justify-between text-[11px]">
            <span className="flex items-center gap-2 text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Pattern Engine v1.0
            </span>
            <span className="text-purple-400 font-mono font-medium">PromptWars</span>
          </div>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5">
          <div className="px-3 pb-2 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
            Intelligence Modules
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectPage(item.id);
                  onCloseMobile();
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 group text-left ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-purple/25 to-indigo-600/15 text-white border border-brand-purple/40 shadow-sm shadow-brand-purple/10'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-navy-900/60 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 transition-colors ${
                      isActive ? 'text-brand-purpleGlow' : 'text-slate-400 group-hover:text-slate-200'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  {item.badge && (
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-md border ${
                        item.badgeColor || 'bg-navy-800 text-slate-400 border-navy-700'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-purple-400" />}
                </div>
              </button>
            );
          })}
        </div>

        {/* System & Data Integrity Footer */}
        <div className="p-4 border-t border-navy-800/80 bg-navy-950/60">
          <div className="p-3 rounded-lg bg-navy-900/90 border border-navy-800 text-xs">
            <div className="flex items-center justify-between text-slate-300 font-medium mb-1">
              <span className="flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-brand-purple" /> Demo Sandbox
              </span>
              <span className="text-[10px] text-cyan-400 font-mono">SYNTHETIC</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              PromptWars P1 evaluation build with 28k synthetic grievances and verified root-cause logic.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};
