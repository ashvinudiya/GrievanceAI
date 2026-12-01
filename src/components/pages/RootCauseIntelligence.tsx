import React, { useState } from 'react';
import {
  BrainCircuit,
  AlertTriangle,
  Sparkles,
  TrendingUp,
  Sliders,
  CheckCircle,
  Shield,
  Layers,
  ArrowRight,
  Filter
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell
} from 'recharts';
import { SYNTHETIC_ROOT_CAUSES } from '../../data/syntheticData';
import { RootCausePattern } from '../../types/grievance';
import { Badge } from '../common/Badge';

export const RootCauseIntelligence: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activePatternId, setActivePatternId] = useState<string>(SYNTHETIC_ROOT_CAUSES[0].id);

  const categories = ['All', 'Process Bottleneck', 'Infrastructure Deficit', 'Vendor SLA Failure', 'Data / Billing Asymmetry'];

  const filteredPatterns = SYNTHETIC_ROOT_CAUSES.filter((p) => {
    if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
    return true;
  });

  const activePattern = SYNTHETIC_ROOT_CAUSES.find(p => p.id === activePatternId) || SYNTHETIC_ROOT_CAUSES[0];

  const chartData = SYNTHETIC_ROOT_CAUSES.map((rc) => ({
    name: rc.id,
    title: rc.title,
    repeatPercentage: rc.repeatPercentage,
    friction: rc.estimatedCitizenFrictionIndex,
    potential: rc.preventivePotentialRate
  }));

  return (
    <div className="space-y-6">
      {/* Overview Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-navy-900 via-navy-850 to-navy-900 border border-brand-purple/30 p-6 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-brand-purple/20 text-purple-300 border border-brand-purple/40 uppercase">
                Systemic Pathology Engine
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Heuristic Multi-Layer Analysis
              </span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Systemic Root Cause Diagnostics & Failure Modes
            </h2>
            <p className="mt-2 text-xs lg:text-sm text-slate-300 leading-relaxed">
              Moving beyond superficial grievance categorisation. We diagnose the institutional bottlenecks, procurement delays, and digital synchronization flaws that trigger 68% of recursive complaints.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-navy-950/70 p-4 rounded-xl border border-navy-800 text-xs">
            <div>
              <div className="text-[11px] text-slate-400 uppercase">Primary Driver</div>
              <div className="text-base font-bold text-rose-400 mt-0.5">SLA Paper Closures</div>
            </div>
            <div className="w-px h-8 bg-navy-800" />
            <div>
              <div className="text-[11px] text-slate-400 uppercase">Avg Potential Gain</div>
              <div className="text-base font-bold text-emerald-400 mt-0.5">67.6% Averted</div>
            </div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="mt-5 pt-4 border-t border-navy-800/80 flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-400 mr-2 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Pathology Domain:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                selectedCategory === cat
                  ? 'bg-brand-purple text-white border-brand-purple shadow-sm shadow-brand-purple/30'
                  : 'bg-navy-900/80 text-slate-300 border-navy-750 hover:bg-navy-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Comparative Chart Row */}
      <div className="rounded-2xl bg-navy-850/80 border border-navy-750 p-5 shadow-lg backdrop-blur-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-navy-800 gap-2">
          <div>
            <h3 className="text-sm font-bold text-white tracking-wide">
              Failure Mode Friction vs. Repeat Vulnerability
            </h3>
            <p className="text-xs text-slate-400">
              Comparing repeat complaint percentage and citizen friction index (1-100) across diagnoses
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span> Repeat Filings %
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-purple"></span> Citizen Friction Index
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span> Preventive Potential %
            </span>
          </div>
        </div>

        <div className="h-60 mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1D2B5E" opacity={0.5} />
              <XAxis dataKey="name" stroke="#64748B" fontSize={11} />
              <YAxis stroke="#64748B" fontSize={11} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0E1736',
                  borderColor: '#7C3AED',
                  borderRadius: '8px',
                  fontSize: '11px',
                  color: '#F8FAFC'
                }}
              />
              <Bar dataKey="repeatPercentage" name="Repeat Rate %" fill="#F43F5E" radius={[4, 4, 0, 0]} />
              <Bar dataKey="friction" name="Friction Index (0-100)" fill="#7C3AED" radius={[4, 4, 0, 0]} />
              <Bar dataKey="potential" name="Preventive Potential %" fill="#10B981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Diagnostic Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredPatterns.map((pattern) => {
          const isActive = pattern.id === activePatternId;
          return (
            <div
              key={pattern.id}
              onClick={() => setActivePatternId(pattern.id)}
              className={`rounded-2xl p-5 border transition-all cursor-pointer flex flex-col justify-between ${
                isActive
                  ? 'bg-navy-800/95 border-brand-purple shadow-xl shadow-brand-purple/20 ring-1 ring-brand-purple/50'
                  : 'bg-navy-850/80 border-navy-750 hover:bg-navy-800/60 hover:border-navy-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-xs font-bold text-brand-purpleGlow">
                    {pattern.id}
                  </span>
                  <Badge variant="cyan" size="sm">{pattern.category}</Badge>
                </div>

                <h3 className="text-sm font-bold text-white mb-1">
                  {pattern.title}
                </h3>
                <p className="text-xs text-purple-300 font-medium">
                  {pattern.department}
                </p>

                <div className="my-3 py-2 px-3 bg-navy-950/70 rounded-xl border border-navy-800 grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Repeat Rate</span>
                    <span className="font-mono font-bold text-rose-400 text-sm">{pattern.repeatPercentage}%</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Preventive Gain</span>
                    <span className="font-mono font-bold text-emerald-400 text-sm">{pattern.preventivePotentialRate}% Avertable</span>
                  </div>
                </div>

                {/* Underlying Driver */}
                <div className="space-y-2 text-xs text-slate-300">
                  <div className="bg-navy-900/80 p-2.5 rounded-lg border border-navy-800">
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide block mb-1">
                      Underlying Institutional Driver
                    </span>
                    <p className="text-slate-200 text-xs leading-relaxed">
                      {pattern.underlyingDriver}
                    </p>
                  </div>

                  <div className="bg-rose-950/20 p-2.5 rounded-lg border border-rose-900/30">
                    <span className="text-[10px] font-semibold text-rose-300 uppercase tracking-wide block mb-1">
                      Systemic Failure Mode
                    </span>
                    <p className="text-slate-300 text-xs leading-relaxed">
                      {pattern.systemicFailureMode}
                    </p>
                  </div>
                </div>
              </div>

              {/* Corrective Intervention Footer */}
              <div className="mt-4 pt-3 border-t border-navy-750/80">
                <div className="flex items-start gap-2 text-xs text-emerald-300">
                  <Shield className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-[11px] leading-tight">
                    <strong className="text-emerald-200 font-semibold">Remedy:</strong> {pattern.correctiveIntervention}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
