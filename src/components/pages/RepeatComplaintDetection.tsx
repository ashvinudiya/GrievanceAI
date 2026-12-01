import React, { useState } from 'react';
import {
  Repeat,
  AlertOctagon,
  Clock,
  ArrowRight,
  ShieldAlert,
  Users,
  Activity,
  Layers,
  Sparkles,
  ChevronDown,
  ChevronUp,
  FileText,
  RotateCcw
} from 'lucide-react';
import { Badge } from '../common/Badge';
import { SYNTHETIC_REPEAT_CLUSTERS, SYNTHETIC_COMPLAINTS } from '../../data/syntheticData';
import { RepeatCluster, Complaint } from '../../types/grievance';

interface RepeatComplaintDetectionProps {
  onSelectComplaint: (complaint: Complaint) => void;
}

export const RepeatComplaintDetection: React.FC<RepeatComplaintDetectionProps> = ({
  onSelectComplaint
}) => {
  const [selectedClusterId, setSelectedClusterId] = useState<string>(SYNTHETIC_REPEAT_CLUSTERS[0].id);
  const [expandedClusterId, setExpandedClusterId] = useState<string | null>(SYNTHETIC_REPEAT_CLUSTERS[0].id);

  const activeCluster = SYNTHETIC_REPEAT_CLUSTERS.find(c => c.id === selectedClusterId) || SYNTHETIC_REPEAT_CLUSTERS[0];

  // Linked synthetic complaints
  const linkedComplaints = SYNTHETIC_COMPLAINTS.filter(c => c.repeatClusterId === activeCluster.id);

  return (
    <div className="space-y-6">
      {/* Top Intelligence Explanation Header */}
      <div className="rounded-2xl bg-gradient-to-r from-navy-900 via-navy-850 to-navy-900 border border-brand-purple/30 p-6 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-950/80 text-rose-300 border border-rose-800/60 uppercase">
                Algorithmic Churn Engine
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Temporal Sliding Window: 30 Days
              </span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Repeat Complaint Detection & Citizen Friction Clusters
            </h2>
            <p className="mt-2 text-xs lg:text-sm text-slate-300 leading-relaxed">
              Detecting repetitive complaint loops where tickets were officially marked "Resolved", but unresolved ground realities compelled citizens to file multiple escalations.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="flex items-center gap-4 bg-navy-950/70 p-4 rounded-xl border border-navy-800 text-xs">
            <div>
              <div className="text-[11px] text-slate-400 uppercase">Active Clusters</div>
              <div className="text-xl font-bold text-rose-400 font-mono mt-0.5">14 Clusters</div>
            </div>
            <div className="w-px h-8 bg-navy-800" />
            <div>
              <div className="text-[11px] text-slate-400 uppercase">Avg Recurrence</div>
              <div className="text-xl font-bold text-purple-300 font-mono mt-0.5">8.4 Days</div>
            </div>
            <div className="w-px h-8 bg-navy-800" />
            <div>
              <div className="text-[11px] text-slate-400 uppercase">Avg Churn Rate</div>
              <div className="text-xl font-bold text-amber-300 font-mono mt-0.5">62.8%</div>
            </div>
          </div>
        </div>

        {/* Visual Lifecycle of a Repeat Grievance */}
        <div className="mt-6 pt-5 border-t border-navy-800/80">
          <div className="text-xs font-semibold text-purple-300 uppercase tracking-wider mb-3 flex items-center gap-2">
            <RotateCcw className="w-4 h-4 text-brand-purple" />
            The Chronic Grievance Loop (Systemic Anatomy)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-navy-950/80 border border-navy-800">
              <span className="font-mono text-purple-400 font-bold block mb-1">Phase 1</span>
              <div className="font-semibold text-white">Initial Filing</div>
              <p className="text-[11px] text-slate-400 mt-1">Citizen reports service outage or hardware defect.</p>
            </div>
            <div className="p-3 rounded-xl bg-navy-950/80 border border-navy-800">
              <span className="font-mono text-amber-400 font-bold block mb-1">Phase 2</span>
              <div className="font-semibold text-white">Premature Closure</div>
              <p className="text-[11px] text-slate-400 mt-1">Field officer marks "Resolved" on day 3 to prevent SLA violation.</p>
            </div>
            <div className="p-3 rounded-xl bg-navy-950/80 border border-rose-900/40 bg-rose-950/20">
              <span className="font-mono text-rose-400 font-bold block mb-1">Phase 3</span>
              <div className="font-semibold text-rose-300">Ground Failure Persists</div>
              <p className="text-[11px] text-slate-400 mt-1">Citizen discovers defect remains unfixed after official closure.</p>
            </div>
            <div className="p-3 rounded-xl bg-navy-950/80 border border-brand-purple/40 bg-brand-purple/10">
              <span className="font-mono text-purple-300 font-bold block mb-1">Phase 4</span>
              <div className="font-semibold text-purple-200">Repeat Escalation</div>
              <p className="text-[11px] text-slate-400 mt-1">Citizen files 2nd/3rd complaint with elevated negative sentiment.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Cluster Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Cluster List */}
        <div className="space-y-3 lg:col-span-1">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Identified Failure Clusters
            </span>
            <span className="text-xs font-mono text-purple-400 font-medium">
              Sorted by Volume
            </span>
          </div>

          <div className="space-y-3">
            {SYNTHETIC_REPEAT_CLUSTERS.map((cluster) => {
              const isSelected = cluster.id === selectedClusterId;
              return (
                <div
                  key={cluster.id}
                  onClick={() => setSelectedClusterId(cluster.id)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-navy-800/90 border-brand-purple/70 shadow-lg shadow-brand-purple/15 -translate-y-0.5'
                      : 'bg-navy-850/70 border-navy-750 hover:bg-navy-800/50 hover:border-navy-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[11px] font-bold text-brand-purpleGlow">
                      {cluster.id}
                    </span>
                    <Badge severity={cluster.severity} size="sm">{cluster.severity}</Badge>
                  </div>

                  <h3 className="text-xs font-bold text-white line-clamp-2">
                    {cluster.title}
                  </h3>

                  <div className="mt-3 flex items-center justify-between text-xs text-slate-400 border-t border-navy-750/70 pt-2">
                    <span className="truncate max-w-[140px] text-purple-300/90">{cluster.department}</span>
                    <div className="font-mono font-bold text-rose-400 shrink-0">
                      {cluster.complaintCount} Repeats
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Active Cluster Comprehensive Breakdown */}
        <div className="lg:col-span-2 space-y-5">
          <div className="rounded-2xl bg-navy-850/80 border border-navy-750 p-6 shadow-lg backdrop-blur-md">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between pb-4 border-b border-navy-800 gap-3">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-mono text-xs font-bold text-brand-purpleGlow bg-navy-950 px-2 py-0.5 rounded border border-navy-700">
                    {activeCluster.id}
                  </span>
                  <Badge severity={activeCluster.severity}>{activeCluster.severity} Severity</Badge>
                  <span className="text-xs text-slate-400 font-medium">
                    {activeCluster.primaryDistrict} District
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white">
                  {activeCluster.title}
                </h3>
                <p className="text-xs text-purple-300 mt-1">
                  Department: <strong className="text-white">{activeCluster.department}</strong>
                </p>
              </div>

              <div className="text-right sm:text-right bg-navy-950/70 px-4 py-2.5 rounded-xl border border-navy-800">
                <div className="text-2xl font-bold font-mono text-rose-400">
                  {activeCluster.complaintCount}
                </div>
                <div className="text-[11px] text-slate-400">Repeated Filings</div>
              </div>
            </div>

            {/* Core Stats Row */}
            <div className="grid grid-cols-3 gap-3 my-4 py-3 bg-navy-900/60 rounded-xl px-4 border border-navy-800 text-xs">
              <div>
                <span className="text-slate-400 block mb-0.5">Affected Citizens</span>
                <span className="text-sm font-bold text-slate-200 font-mono">{activeCluster.affectedCitizens}</span>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">Average Reopen Window</span>
                <span className="text-sm font-bold text-amber-400 font-mono">{activeCluster.averageRecurrenceDays} Days</span>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">Repeat Churn Velocity</span>
                <span className="text-sm font-bold text-rose-400 font-mono">{activeCluster.churnRate}%</span>
              </div>
            </div>

            {/* Root Cause Analysis */}
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-purple-950/20 border border-brand-purple/30">
                <div className="text-xs font-semibold text-purple-300 uppercase tracking-wide mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-brand-purple" />
                  Identified Systematic Root-Cause
                </div>
                <p className="text-xs text-slate-200 leading-relaxed font-medium">
                  {activeCluster.identifiedRootCause}
                </p>
              </div>

              {/* Key Indicators */}
              <div>
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Observed Pattern Signatures & Telemetry
                </h4>
                <div className="space-y-2">
                  {activeCluster.keyIndicators.map((ind, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 bg-navy-900/80 p-2.5 rounded-lg border border-navy-800">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                      <span>{ind}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Action */}
              <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-800/40">
                <div className="text-xs font-semibold text-emerald-300 uppercase tracking-wide mb-1 flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-emerald-400" />
                  Prescribed Preventive Intervention
                </div>
                <p className="text-xs text-emerald-100 leading-relaxed">
                  {activeCluster.recommendedAction}
                </p>
              </div>
            </div>

            {/* Linked Complaints Samples */}
            <div className="mt-6 pt-4 border-t border-navy-800">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Associated Synthetic Grievances ({linkedComplaints.length} loaded in demo batch)
                </h4>
                <span className="text-[11px] text-slate-500">Click to view complaint audit trail</span>
              </div>

              <div className="space-y-2">
                {linkedComplaints.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => onSelectComplaint(c)}
                    className="p-3 rounded-lg bg-navy-900/90 border border-navy-800 hover:border-brand-purple/50 cursor-pointer flex items-center justify-between gap-3 text-xs transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-brand-purpleGlow">{c.id}</span>
                      <span className="text-slate-200 font-medium">{c.citizenName}</span>
                      <span className="text-slate-400 hidden sm:inline">{c.block}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-rose-400 font-mono font-semibold">{c.repeatCount}x Repeat</span>
                      <Badge status={c.status} size="sm">{c.status}</Badge>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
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
