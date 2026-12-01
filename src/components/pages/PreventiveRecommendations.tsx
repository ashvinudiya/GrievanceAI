import React, { useState } from 'react';
import {
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  TrendingDown,
  Clock,
  ArrowRight,
  Sliders,
  Award,
  Layers,
  FileCheck
} from 'lucide-react';
import { SYNTHETIC_RECOMMENDATIONS } from '../../data/syntheticData';
import { PreventiveRecommendation } from '../../types/grievance';
import { Badge } from '../common/Badge';

export const PreventiveRecommendations: React.FC = () => {
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [activeRecId, setActiveRecId] = useState<string>(SYNTHETIC_RECOMMENDATIONS[0].id);

  const filteredRecs = SYNTHETIC_RECOMMENDATIONS.filter((r) => {
    if (selectedStatus !== 'All' && r.status !== selectedStatus) return false;
    return true;
  });

  const activeRec = SYNTHETIC_RECOMMENDATIONS.find(r => r.id === activeRecId) || SYNTHETIC_RECOMMENDATIONS[0];

  const getStatusBadge = (status: PreventiveRecommendation['status']) => {
    switch (status) {
      case 'Implemented':
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-950/80 text-emerald-300 border border-emerald-800">Implemented</span>;
      case 'Pilot in Progress':
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-purple-950/80 text-purple-300 border border-purple-800">Pilot Active</span>;
      case 'Approved by Department':
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-cyan-950/80 text-cyan-300 border border-cyan-800">Approved</span>;
      case 'Ready for Review':
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-950/80 text-amber-300 border border-amber-800">Under Review</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-navy-900 via-navy-850 to-navy-900 border border-brand-purple/30 p-6 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950/80 text-emerald-300 border border-emerald-800/60 uppercase">
                Prescriptive Policy Engine
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Systemic Interventions
              </span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Preventive Recommendations & Administrative Redesign
            </h2>
            <p className="mt-2 text-xs lg:text-sm text-slate-300 leading-relaxed">
              Transforming historical failure patterns into actionable government SOP changes, technical verification safeguards, and automated anti-churn policies.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-navy-950/70 p-4 rounded-xl border border-navy-800 text-xs">
            <div>
              <div className="text-[11px] text-slate-400 uppercase">Monthly Averted Potential</div>
              <div className="text-xl font-bold text-emerald-400 font-mono mt-0.5">2,780 Grievances</div>
            </div>
            <div className="w-px h-8 bg-navy-800" />
            <div>
              <div className="text-[11px] text-slate-400 uppercase">Average Reduction</div>
              <div className="text-xl font-bold text-purple-300 font-mono mt-0.5">64.8%</div>
            </div>
          </div>
        </div>

        {/* Status Filters */}
        <div className="mt-5 pt-4 border-t border-navy-800/80 flex items-center gap-2 text-xs">
          <span className="text-slate-400 mr-2">Filter Pipeline:</span>
          {['All', 'Approved by Department', 'Pilot in Progress', 'Implemented', 'Ready for Review'].map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStatus(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                selectedStatus === st
                  ? 'bg-brand-purple text-white border-brand-purple shadow-sm shadow-brand-purple/30'
                  : 'bg-navy-900/80 text-slate-300 border-navy-750 hover:bg-navy-800'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Recommendations Cards */}
        <div className="space-y-3 lg:col-span-1">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Policy Recommendations ({filteredRecs.length})
            </span>
          </div>

          <div className="space-y-3">
            {filteredRecs.map((rec) => {
              const isSelected = rec.id === activeRecId;
              return (
                <div
                  key={rec.id}
                  onClick={() => setActiveRecId(rec.id)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-navy-800/90 border-brand-purple/70 shadow-lg shadow-brand-purple/15 -translate-y-0.5'
                      : 'bg-navy-850/70 border-navy-750 hover:bg-navy-800/50 hover:border-navy-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[11px] font-bold text-brand-purpleGlow">
                      {rec.id}
                    </span>
                    {getStatusBadge(rec.status)}
                  </div>

                  <h3 className="text-xs font-bold text-white line-clamp-2">
                    {rec.title}
                  </h3>

                  <div className="mt-3 flex items-center justify-between text-xs text-slate-400 border-t border-navy-750/70 pt-2">
                    <span className="truncate max-w-[130px] text-purple-300/90">{rec.targetDepartment}</span>
                    <div className="font-mono font-bold text-emerald-400 shrink-0">
                      -{rec.impactProjection.repeatComplaintReductionPercent}% Repeats
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Active Recommendation Specification */}
        <div className="lg:col-span-2 space-y-5">
          <div className="rounded-2xl bg-navy-850/80 border border-navy-750 p-6 shadow-lg backdrop-blur-md">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between pb-4 border-b border-navy-800 gap-3">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-mono text-xs font-bold text-brand-purpleGlow bg-navy-950 px-2 py-0.5 rounded border border-navy-700">
                    {activeRec.id}
                  </span>
                  <Badge variant="cyan">{activeRec.category}</Badge>
                  {getStatusBadge(activeRec.status)}
                </div>
                <h3 className="text-lg font-bold text-white">
                  {activeRec.title}
                </h3>
                <p className="text-xs text-purple-300 mt-1">
                  Target Department: <strong className="text-white">{activeRec.targetDepartment}</strong>
                </p>
                <div className="mt-2 text-xs text-slate-400">
                  Target Focus Districts: <span className="text-slate-200">{activeRec.targetDistricts.join(', ')}</span>
                </div>
              </div>

              <div className="bg-navy-950/80 p-3 rounded-xl border border-navy-800 text-right shrink-0">
                <div className="text-xs text-slate-400">Projected Churn Drop</div>
                <div className="text-2xl font-bold font-mono text-emerald-400">
                  -{activeRec.impactProjection.repeatComplaintReductionPercent}%
                </div>
              </div>
            </div>

            {/* Impact Projection Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4 py-3 bg-navy-900/60 rounded-xl px-4 border border-navy-800 text-xs">
              <div>
                <span className="text-slate-400 block mb-0.5">Complaints Averted</span>
                <span className="text-sm font-bold text-emerald-400 font-mono">~{activeRec.impactProjection.estimatedMonthlyComplaintsAverted}/mo</span>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">Citizen Satisfaction</span>
                <span className="text-sm font-bold text-purple-300 font-mono">{activeRec.impactProjection.citizenSatisfactionGain}</span>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">Rollout Horizon</span>
                <span className="text-sm font-bold text-cyan-300 font-mono">{activeRec.impactProjection.implementationTimeWeeks} Weeks</span>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">Feasibility Score</span>
                <span className="text-sm font-bold text-slate-100 font-mono">{activeRec.feasibilityScore}/100</span>
              </div>
            </div>

            {/* Diagnostic Rationale */}
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-purple-950/20 border border-brand-purple/30">
                <div className="text-xs font-semibold text-purple-300 uppercase tracking-wide mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-brand-purple" />
                  Policy Diagnostic Rationale
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {activeRec.rationale}
                </p>
              </div>

              {/* Recommended Steps / SOP Checkpoints */}
              <div>
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <FileCheck className="w-4 h-4 text-cyan-400" />
                  Prescribed Implementation Framework & Milestones
                </h4>
                <div className="space-y-2">
                  {activeRec.recommendedSteps.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs text-slate-200 bg-navy-900/90 p-3 rounded-lg border border-navy-800">
                      <span className="w-5 h-5 rounded-full bg-brand-purple/30 text-purple-300 font-mono font-bold flex items-center justify-center shrink-0 text-[10px]">
                        {idx + 1}
                      </span>
                      <span className="mt-0.5 leading-relaxed">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
