import React, { useState } from 'react';
import {
  ClipboardCheck,
  TrendingDown,
  Calendar,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  User,
  MapPin,
  IndianRupee,
  Layers
} from 'lucide-react';
import { SYNTHETIC_INTERVENTIONS } from '../../data/syntheticData';
import { Intervention } from '../../types/grievance';
import { Badge } from '../common/Badge';

export const InterventionTracking: React.FC = () => {
  const [selectedInterventionId, setSelectedInterventionId] = useState<string>(SYNTHETIC_INTERVENTIONS[0].id);

  const activeIntervention = SYNTHETIC_INTERVENTIONS.find(i => i.id === selectedInterventionId) || SYNTHETIC_INTERVENTIONS[0];

  const getStatusBadge = (status: Intervention['status']) => {
    switch (status) {
      case 'Completed':
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-950/80 text-emerald-300 border border-emerald-800">Target Achieved</span>;
      case 'Active Execution':
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-purple-950/80 text-purple-300 border border-purple-800">Active Execution</span>;
      case 'Validation Period':
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-cyan-950/80 text-cyan-300 border border-cyan-800">Validation Period</span>;
      case 'Planning':
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-950/80 text-amber-300 border border-amber-800">Planning</span>;
      default:
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-800 text-slate-300">Deferred</span>;
    }
  };

  const totalAverted = SYNTHETIC_INTERVENTIONS.reduce((acc, curr) => acc + curr.complaintsAverted, 0);

  return (
    <div className="space-y-6">
      {/* Overview Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-navy-900 via-navy-850 to-navy-900 border border-brand-purple/30 p-6 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-brand-purple/20 text-purple-300 border border-brand-purple/40 uppercase">
                Execution Monitoring & Closed-Loop Auditing
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Real-Time Telemetry
              </span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Administrative Intervention Execution & Impact Telemetry
            </h2>
            <p className="mt-2 text-xs lg:text-sm text-slate-300 leading-relaxed">
              Monitoring active ground interventions across departments. Tracking baseline vs current repeat complaint churn to verify whether systemic interventions actually solved citizen pain points.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-navy-950/70 p-4 rounded-xl border border-navy-800 text-xs">
            <div>
              <div className="text-[11px] text-slate-400 uppercase">Total Averted to Date</div>
              <div className="text-xl font-bold text-emerald-400 font-mono mt-0.5">
                {totalAverted.toLocaleString()} Grievances
              </div>
            </div>
            <div className="w-px h-8 bg-navy-800" />
            <div>
              <div className="text-[11px] text-slate-400 uppercase">Live Interventions</div>
              <div className="text-xl font-bold text-purple-300 font-mono mt-0.5">
                {SYNTHETIC_INTERVENTIONS.length} Missions
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Interventions List */}
        <div className="space-y-3 lg:col-span-1">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Active Missions ({SYNTHETIC_INTERVENTIONS.length})
            </span>
          </div>

          <div className="space-y-3">
            {SYNTHETIC_INTERVENTIONS.map((item) => {
              const isSelected = item.id === selectedInterventionId;
              const reduction = (item.baselineRepeatRate - item.currentRepeatRate).toFixed(1);

              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedInterventionId(item.id)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-navy-800/90 border-brand-purple/70 shadow-lg shadow-brand-purple/15 -translate-y-0.5'
                      : 'bg-navy-850/70 border-navy-750 hover:bg-navy-800/50 hover:border-navy-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[11px] font-bold text-brand-purpleGlow">
                      {item.id}
                    </span>
                    {getStatusBadge(item.status)}
                  </div>

                  <h3 className="text-xs font-bold text-white line-clamp-2">
                    {item.title}
                  </h3>

                  <div className="mt-3 flex items-center justify-between text-xs text-slate-400 border-t border-navy-750/70 pt-2">
                    <span className="truncate max-w-[130px] text-purple-300/90">{item.department}</span>
                    <div className="font-mono font-bold text-emerald-400 shrink-0">
                      -{reduction}% Repeat Drop
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Active Intervention Details & Progress */}
        <div className="lg:col-span-2 space-y-5">
          <div className="rounded-2xl bg-navy-850/80 border border-navy-750 p-6 shadow-lg backdrop-blur-md">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between pb-4 border-b border-navy-800 gap-3">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-mono text-xs font-bold text-brand-purpleGlow bg-navy-950 px-2 py-0.5 rounded border border-navy-700">
                    {activeIntervention.id}
                  </span>
                  {getStatusBadge(activeIntervention.status)}
                  <span className="text-xs text-slate-400 font-mono">
                    Budget: ₹{activeIntervention.budgetAllocatedLakhs}L
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white">
                  {activeIntervention.title}
                </h3>
                <p className="text-xs text-purple-300 mt-1">
                  Department: <strong className="text-white">{activeIntervention.department}</strong>
                </p>
                <div className="flex items-center gap-4 mt-2 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-slate-500" />
                    Officer: <strong className="text-slate-300">{activeIntervention.ownerOfficer}</strong>
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    Districts: <strong className="text-slate-300">{activeIntervention.districtsCovered.join(', ')}</strong>
                  </span>
                </div>
              </div>

              <div className="bg-navy-950/80 p-3 rounded-xl border border-navy-800 text-right shrink-0">
                <div className="text-xs text-slate-400">Complaints Averted</div>
                <div className="text-2xl font-bold font-mono text-emerald-400">
                  {activeIntervention.complaintsAverted.toLocaleString()}
                </div>
              </div>
            </div>

            {/* Repeat Churn Progress Bar */}
            <div className="my-5 p-4 rounded-xl bg-navy-900/80 border border-navy-800">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-slate-300 font-semibold">
                  Repeat Complaint Churn Progress
                </span>
                <span className="text-emerald-400 font-mono font-bold">
                  Baseline: {activeIntervention.baselineRepeatRate}% → Current: {activeIntervention.currentRepeatRate}% (Target: {activeIntervention.targetRepeatRate}%)
                </span>
              </div>

              {/* Multi-step progress bar */}
              <div className="w-full bg-navy-950 rounded-full h-3 border border-navy-700 overflow-hidden flex">
                <div
                  className="bg-gradient-to-r from-emerald-500 to-cyan-400 h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.min(100, Math.max(10, ((activeIntervention.baselineRepeatRate - activeIntervention.currentRepeatRate) / (activeIntervention.baselineRepeatRate - activeIntervention.targetRepeatRate)) * 100))}%`
                  }}
                />
              </div>

              <div className="flex justify-between text-[11px] text-slate-400 mt-2 font-mono">
                <span>Start Baseline: {activeIntervention.baselineRepeatRate}%</span>
                <span className="text-slate-300 font-semibold">Current: {activeIntervention.currentRepeatRate}%</span>
                <span>Final Target: {activeIntervention.targetRepeatRate}%</span>
              </div>
            </div>

            {/* Recent Status Telemetry Note */}
            <div className="p-3.5 rounded-xl bg-purple-950/20 border border-brand-purple/30 text-xs">
              <span className="text-[10px] font-bold text-purple-300 uppercase tracking-wide block mb-1">
                Latest Field Telemetry & Audit Report
              </span>
              <p className="text-slate-200 leading-relaxed font-medium">
                {activeIntervention.recentUpdate}
              </p>
            </div>

            {/* Milestones Audit Trail */}
            <div className="mt-5">
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <ClipboardCheck className="w-4 h-4 text-brand-purple" />
                Operational Milestones & Governance Gates
              </h4>

              <div className="space-y-2.5">
                {activeIntervention.milestones.map((m, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center justify-between p-3 rounded-lg border text-xs transition-colors ${
                      m.completed
                        ? 'bg-navy-900/90 border-emerald-900/40 text-slate-200'
                        : 'bg-navy-950/60 border-navy-800 text-slate-400'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {m.completed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      ) : (
                        <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                      )}
                      <span className={m.completed ? 'font-medium text-slate-100' : ''}>
                        {m.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 font-mono text-[11px] shrink-0">
                      <span className="text-slate-400">Due: {m.dueDate}</span>
                      {m.completed ? (
                        <span className="text-emerald-400 font-semibold px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-800/40">
                          Verified
                        </span>
                      ) : (
                        <span className="text-amber-400 font-semibold px-2 py-0.5 rounded bg-amber-950/60 border border-amber-800/40">
                          Pending
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
