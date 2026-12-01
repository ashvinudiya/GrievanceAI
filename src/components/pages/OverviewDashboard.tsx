import React from 'react';
import {
  FileText,
  Repeat,
  Clock,
  AlertTriangle,
  TrendingDown,
  ShieldCheck,
  ArrowRight,
  BrainCircuit,
  Sparkles,
  CheckCircle,
  Activity
} from 'lucide-react';
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid
} from 'recharts';
import { MetricCard } from '../common/MetricCard';
import { Badge } from '../common/Badge';
import {
  SYNTHETIC_METRICS_SUMMARY,
  SYNTHETIC_TREND_DATA,
  SYNTHETIC_DEPARTMENT_BREAKDOWN,
  SYNTHETIC_ROOT_CAUSE_DISTRIBUTION,
  SYNTHETIC_REPEAT_CLUSTERS,
  SYNTHETIC_COMPLAINTS
} from '../../data/syntheticData';
import { Complaint, PageId } from '../../types/grievance';

interface OverviewDashboardProps {
  onNavigate: (page: PageId) => void;
  onSelectComplaint: (complaint: Complaint) => void;
}

export const OverviewDashboard: React.FC<OverviewDashboardProps> = ({
  onNavigate,
  onSelectComplaint
}) => {
  const topCriticalComplaints = SYNTHETIC_COMPLAINTS.filter(c => c.isRepeat && c.priority === 'Critical').slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Top Welcome / Strategy Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-navy-900 via-navy-850 to-navy-900 border border-brand-purple/30 p-6 shadow-xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-purple/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-brand-purple/20 text-purple-300 border border-brand-purple/40">
                PROMPTWARS P1 STRATEGIC DIRECTIVE
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {SYNTHETIC_METRICS_SUMMARY.simulatedTimeframe}
              </span>
            </div>
            <h2 className="text-xl lg:text-2xl font-bold text-white tracking-tight">
              Grievance Root-Cause Intelligence & Repeat-Complaint Prevention
            </h2>
            <p className="mt-2 text-xs lg:text-sm text-slate-300 leading-relaxed">
              Transitioning administrative grievance response from reactive ticket clearing to systemic root-cause resolution. Uncovering recurring citizen frustration loops across 28,450 synthetic grievances.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('repeat-detection')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-brand-purple to-indigo-600 hover:from-purple-600 hover:to-indigo-500 text-white text-xs font-semibold shadow-lg shadow-brand-purple/25 transition-all"
            >
              <Repeat className="w-4 h-4" />
              <span>Explore Repeat Clusters</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onNavigate('recommendations')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy-800 hover:bg-navy-750 text-slate-200 text-xs font-semibold border border-navy-700 transition-all"
            >
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>Preventive Interventions</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Ingested Grievances"
          value={SYNTHETIC_METRICS_SUMMARY.totalIngestedComplaints.toLocaleString()}
          subtitle="90-day multi-dept batch"
          icon={FileText}
          trend={{ value: '-3.4%', direction: 'down', isPositiveGood: true, label: 'MoM' }}
          accentColor="purple"
          badge="Synthetic Batch"
        />

        <MetricCard
          title="Repeat Complaint Rate"
          value={`${SYNTHETIC_METRICS_SUMMARY.repeatComplaintRate}%`}
          subtitle="6,428 repeat filings detected"
          icon={Repeat}
          trend={{ value: '-4.3%', direction: 'down', isPositiveGood: true, label: 'Post-Pilot' }}
          accentColor="rose"
          badge="High Friction"
        />

        <MetricCard
          title="Active Root-Cause Clusters"
          value={SYNTHETIC_METRICS_SUMMARY.highRiskClustersActive}
          subtitle="Concentrated in 4 major sectors"
          icon={AlertTriangle}
          trend={{ value: '14 Active', direction: 'neutral' }}
          accentColor="amber"
          badge="Systemic"
        />

        <MetricCard
          title="Projected Grievances Averted"
          value={SYNTHETIC_METRICS_SUMMARY.projectedAnnualGrievanceAverted.toLocaleString()}
          subtitle="₹84.5L admin cost savings"
          icon={ShieldCheck}
          trend={{ value: '+18.2%', direction: 'up', isPositiveGood: true, label: 'Annualized' }}
          accentColor="emerald"
          badge="Prevention ROI"
        />
      </div>

      {/* Primary Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart: Longitudinal Grievance & Repeat Trends */}
        <div className="lg:col-span-2 rounded-2xl bg-navy-850/80 border border-navy-750 p-5 shadow-lg backdrop-blur-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-navy-800 gap-2">
            <div>
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-brand-purple" />
                <h3 className="text-sm font-bold text-white tracking-wide">
                  Grievance Inflow vs. Repeat Rate Velocity
                </h3>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Correlation between total intake and recursive citizen re-filings over 6 months
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="flex items-center gap-1.5 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-purple"></span> Total Grievances
              </span>
              <span className="flex items-center gap-1.5 text-slate-300 ml-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span> Repeat Complaints
              </span>
            </div>
          </div>

          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={SYNTHETIC_TREND_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="totalColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#7C3AED" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="repeatColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F43F5E" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#F43F5E" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1D2B5E" opacity={0.5} />
                <XAxis dataKey="month" stroke="#64748B" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0E1736',
                    borderColor: '#7C3AED',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#F8FAFC'
                  }}
                />
                <Area type="monotone" dataKey="totalGrievances" name="Total Inflow" stroke="#7C3AED" strokeWidth={2} fillOpacity={1} fill="url(#totalColor)" />
                <Bar dataKey="repeatGrievances" name="Repeat Inflow" barSize={18} fill="#F43F5E" radius={[4, 4, 0, 0]} />
                <Line type="monotone" dataKey="repeatRate" name="Repeat %" stroke="#38BDF8" strokeWidth={2} dot={{ r: 3 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Donut Chart: Root Cause Distribution */}
        <div className="rounded-2xl bg-navy-850/80 border border-navy-750 p-5 shadow-lg backdrop-blur-md flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 pb-2 border-b border-navy-800">
              <BrainCircuit className="w-4 h-4 text-purple-400" />
              <h3 className="text-sm font-bold text-white tracking-wide">
                Root Cause Diagnoses
              </h3>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Synthetic NLP classification of systemic drivers
            </p>

            <div className="h-52 mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={SYNTHETIC_ROOT_CAUSE_DISTRIBUTION}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="count"
                  >
                    {SYNTHETIC_ROOT_CAUSE_DISTRIBUTION.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0E1736',
                      borderColor: '#7C3AED',
                      borderRadius: '8px',
                      fontSize: '11px',
                      color: '#F8FAFC'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-1.5 text-xs pt-2 border-t border-navy-800">
            {SYNTHETIC_ROOT_CAUSE_DISTRIBUTION.slice(0, 3).map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-300 truncate">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: item.fill }}></span>
                  <span className="truncate">{item.name}</span>
                </span>
                <span className="font-mono text-purple-300 font-bold ml-2 shrink-0">{item.share}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Grid: Department Distribution & Critical Repeat Hotspots */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Repeat Breakdown */}
        <div className="rounded-2xl bg-navy-850/80 border border-navy-750 p-5 shadow-lg">
          <div className="flex items-center justify-between pb-3 border-b border-navy-800">
            <div>
              <h3 className="text-sm font-bold text-white tracking-wide">
                Departmental Repeat Complaint Vulnerability
              </h3>
              <p className="text-xs text-slate-400">
                Comparing total volume against repeat complaint churn rate
              </p>
            </div>
            <button
              onClick={() => onNavigate('district-analytics')}
              className="text-xs text-brand-purpleGlow hover:text-white flex items-center gap-1"
            >
              <span>View Map</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="h-64 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SYNTHETIC_DEPARTMENT_BREAKDOWN} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1D2B5E" horizontal={false} opacity={0.5} />
                <XAxis type="number" stroke="#64748B" fontSize={11} />
                <YAxis type="category" dataKey="name" stroke="#94A3B8" fontSize={11} width={85} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0E1736',
                    borderColor: '#7C3AED',
                    borderRadius: '8px',
                    fontSize: '11px',
                    color: '#F8FAFC'
                  }}
                />
                <Bar dataKey="repeats" name="Repeat Filings" fill="#EC4899" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Priority Repeat Clusters Quick View */}
        <div className="rounded-2xl bg-navy-850/80 border border-navy-750 p-5 shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-navy-800">
              <div className="flex items-center gap-2">
                <Repeat className="w-4 h-4 text-rose-400" />
                <h3 className="text-sm font-bold text-white tracking-wide">
                  High-Severity Repeat Clusters
                </h3>
              </div>
              <button
                onClick={() => onNavigate('repeat-detection')}
                className="text-xs text-brand-purpleGlow hover:text-white flex items-center gap-1 font-medium"
              >
                <span>All 14 Clusters</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="divide-y divide-navy-800 mt-2">
              {SYNTHETIC_REPEAT_CLUSTERS.slice(0, 3).map((cluster) => (
                <div key={cluster.id} className="py-3 hover:bg-navy-800/40 px-2 rounded-lg transition-colors">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-[10px] font-bold text-purple-300 bg-navy-800 px-1.5 py-0.5 rounded">
                          {cluster.id}
                        </span>
                        <Badge severity={cluster.severity} size="sm">{cluster.severity}</Badge>
                        <span className="text-xs text-slate-400">{cluster.primaryDistrict}</span>
                      </div>
                      <h4 className="text-xs font-semibold text-slate-100 line-clamp-1">
                        {cluster.title}
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">
                        {cluster.identifiedRootCause}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-sm font-bold text-rose-400 font-mono">
                        {cluster.complaintCount}
                      </div>
                      <div className="text-[10px] text-slate-400">Repeats ({cluster.churnRate}%)</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 mt-2 border-t border-navy-800 flex items-center justify-between text-xs text-slate-400">
            <span>Average Citizen Recurrence Window: <strong className="text-white font-mono">8.4 Days</strong></span>
            <span className="text-emerald-400 flex items-center gap-1">
              <CheckCircle className="w-3.5 h-3.5" /> 8 Interventions Active
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
