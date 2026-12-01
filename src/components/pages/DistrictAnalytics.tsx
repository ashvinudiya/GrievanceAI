import React, { useState, useMemo } from 'react';
import {
  MapPin,
  TrendingDown,
  ShieldAlert,
  AlertCircle,
  Layers,
  ArrowUpDown,
  Search,
  CheckCircle2,
  BarChart3,
  SlidersHorizontal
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
import { SYNTHETIC_DISTRICT_METRICS } from '../../data/syntheticData';
import { DistrictMetric } from '../../types/grievance';
import { Badge } from '../common/Badge';

export const DistrictAnalytics: React.FC = () => {
  const [selectedZone, setSelectedZone] = useState<string>('All');
  const [searchDistrict, setSearchDistrict] = useState<string>('');
  const [sortField, setSortField] = useState<keyof DistrictMetric>('repeatRate');
  const [sortAsc, setSortAsc] = useState<boolean>(false);
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictMetric>(SYNTHETIC_DISTRICT_METRICS[0]);

  const zones = ['All', 'Central', 'Eastern', 'Western', 'Northern', 'Southern'];

  const filteredDistricts = useMemo(() => {
    return SYNTHETIC_DISTRICT_METRICS.filter((d) => {
      if (selectedZone !== 'All' && d.zone !== selectedZone) return false;
      if (searchDistrict.trim()) {
        const q = searchDistrict.toLowerCase();
        if (!d.district.toLowerCase().includes(q) && !d.topDepartment.toLowerCase().includes(q)) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      const valA = a[sortField];
      const valB = b[sortField];
      if (typeof valA === 'number' && typeof valB === 'number') {
        return sortAsc ? valA - valB : valB - valA;
      }
      return 0;
    });
  }, [selectedZone, searchDistrict, sortField, sortAsc]);

  const handleSort = (field: keyof DistrictMetric) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const getRiskBadge = (risk: DistrictMetric['riskLevel']) => {
    switch (risk) {
      case 'Severe':
        return <Badge severity="Critical">Severe Risk</Badge>;
      case 'Elevated':
        return <Badge severity="High">Elevated</Badge>;
      case 'Moderate':
        return <Badge severity="Medium">Moderate</Badge>;
      case 'Stable':
        return <Badge severity="Low">Stable</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Overview Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-navy-900 via-navy-850 to-navy-900 border border-brand-purple/30 p-6 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-brand-purple/20 text-purple-300 border border-brand-purple/40 uppercase">
                Geographic Dispersion
              </span>
              <span className="text-xs text-slate-400 font-mono">
                10 Administrative Divisions
              </span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              District-wise Repeat Grievance Analytics & Hotspot Ranking
            </h2>
            <p className="mt-2 text-xs lg:text-sm text-slate-300 leading-relaxed">
              Evaluating cross-district performance, repeat recurrence severity, and SLA compliance metrics to identify administrative circles requiring systemic intervention.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-navy-950/70 p-4 rounded-xl border border-navy-800 text-xs">
            <div>
              <div className="text-[11px] text-slate-400 uppercase">Highest Repeat Rate</div>
              <div className="text-xl font-bold text-rose-400 font-mono mt-0.5">Rewa (26.3%)</div>
            </div>
            <div className="w-px h-8 bg-navy-800" />
            <div>
              <div className="text-[11px] text-slate-400 uppercase">Top SLA Compliance</div>
              <div className="text-xl font-bold text-emerald-400 font-mono mt-0.5">Chhindwara (88%)</div>
            </div>
          </div>
        </div>

        {/* Zone Filters */}
        <div className="mt-5 pt-4 border-t border-navy-800/80 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400 mr-2">Region Zone:</span>
            {zones.map((z) => (
              <button
                key={z}
                onClick={() => setSelectedZone(z)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                  selectedZone === z
                    ? 'bg-brand-purple text-white border-brand-purple shadow-sm shadow-brand-purple/30'
                    : 'bg-navy-900/80 text-slate-300 border-navy-750 hover:bg-navy-800'
                }`}
              >
                {z}
              </button>
            ))}
          </div>

          <div className="relative w-56">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter district name..."
              value={searchDistrict}
              onChange={(e) => setSearchDistrict(e.target.value)}
              className="w-full bg-navy-950/90 border border-navy-700 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-400 focus:outline-none focus:border-brand-purple"
            />
          </div>
        </div>
      </div>

      {/* District Comparison Bar Chart */}
      <div className="rounded-2xl bg-navy-850/80 border border-navy-750 p-5 shadow-lg backdrop-blur-md">
        <div className="flex items-center justify-between pb-3 border-b border-navy-800">
          <div>
            <h3 className="text-sm font-bold text-white tracking-wide">
              District Repeat Rate (%) vs. SLA Compliance (%)
            </h3>
            <p className="text-xs text-slate-400">
              Correlating repeat grievance churn with formal SLA compliance rates
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span> Repeat Rate %
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span> SLA Compliance %
            </span>
          </div>
        </div>

        <div className="h-64 mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={SYNTHETIC_DISTRICT_METRICS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1D2B5E" opacity={0.5} />
              <XAxis dataKey="district" stroke="#64748B" fontSize={11} tickLine={false} />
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
              <Bar dataKey="repeatRate" name="Repeat Rate %" fill="#F43F5E" radius={[4, 4, 0, 0]} />
              <Bar dataKey="slaComplianceRate" name="SLA Compliance %" fill="#06B6D4" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Main District Table & Selected District Spotlight */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* District Table (2 cols) */}
        <div className="lg:col-span-2 rounded-2xl bg-navy-850/80 border border-navy-750 overflow-hidden shadow-lg backdrop-blur-md">
          <div className="p-4 border-b border-navy-800 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              District League Table ({filteredDistricts.length} Listed)
            </span>
            <span className="text-[11px] text-slate-400">
              Select row to spotlight district
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-navy-800 bg-navy-950/80 text-slate-400 text-[11px] uppercase font-semibold">
                  <th className="py-3 px-3 cursor-pointer" onClick={() => handleSort('district')}>
                    <div className="flex items-center gap-1">District <ArrowUpDown className="w-3 h-3" /></div>
                  </th>
                  <th className="py-3 px-3 cursor-pointer" onClick={() => handleSort('totalComplaints')}>
                    <div className="flex items-center gap-1">Total <ArrowUpDown className="w-3 h-3" /></div>
                  </th>
                  <th className="py-3 px-3 cursor-pointer" onClick={() => handleSort('repeatRate')}>
                    <div className="flex items-center gap-1">Repeat % <ArrowUpDown className="w-3 h-3" /></div>
                  </th>
                  <th className="py-3 px-3 cursor-pointer" onClick={() => handleSort('slaComplianceRate')}>
                    <div className="flex items-center gap-1">SLA % <ArrowUpDown className="w-3 h-3" /></div>
                  </th>
                  <th className="py-3 px-3">Primary Dept</th>
                  <th className="py-3 px-3">Risk Level</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-800/80">
                {filteredDistricts.map((d) => {
                  const isSelected = d.district === selectedDistrict.district;
                  return (
                    <tr
                      key={d.district}
                      onClick={() => setSelectedDistrict(d)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-navy-750/70 border-l-4 border-l-brand-purple' : 'hover:bg-navy-800/50'
                      }`}
                    >
                      <td className="py-3 px-3 font-semibold text-white">
                        {d.district}
                        <span className="block text-[10px] text-slate-400 font-normal">{d.zone} Zone</span>
                      </td>
                      <td className="py-3 px-3 font-mono text-slate-300">
                        {d.totalComplaints.toLocaleString()}
                      </td>
                      <td className="py-3 px-3 font-mono font-bold text-rose-400">
                        {d.repeatRate}%
                      </td>
                      <td className="py-3 px-3 font-mono text-cyan-300">
                        {d.slaComplianceRate}%
                      </td>
                      <td className="py-3 px-3 text-slate-300 truncate max-w-[120px]" title={d.topDepartment}>
                        {d.topDepartment}
                      </td>
                      <td className="py-3 px-3">
                        {getRiskBadge(d.riskLevel)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Selected District Deep Dive Card (1 col) */}
        <div className="rounded-2xl bg-navy-850/80 border border-navy-750 p-5 shadow-lg backdrop-blur-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-navy-800">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-purple" />
                <h3 className="text-sm font-bold text-white tracking-wide">
                  {selectedDistrict.district} Spotlight
                </h3>
              </div>
              {getRiskBadge(selectedDistrict.riskLevel)}
            </div>

            <div className="my-4 p-3 bg-navy-950/80 rounded-xl border border-navy-800 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Total Grievances:</span>
                <span className="font-mono font-bold text-white">{selectedDistrict.totalComplaints.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Repeat Grievances:</span>
                <span className="font-mono font-bold text-rose-400">{selectedDistrict.repeatComplaints.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Repeat Ratio:</span>
                <span className="font-mono font-bold text-amber-400">{selectedDistrict.repeatRate}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">SLA Compliance:</span>
                <span className="font-mono font-bold text-emerald-400">{selectedDistrict.slaComplianceRate}%</span>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-[10px] uppercase font-semibold text-slate-400 block mb-1">
                  Primary Failing Department
                </span>
                <div className="p-2.5 rounded-lg bg-navy-900 border border-navy-800 font-medium text-purple-300">
                  {selectedDistrict.topDepartment}
                </div>
              </div>

              <div>
                <span className="text-[10px] uppercase font-semibold text-slate-400 block mb-1">
                  Dominant Identified Root Cause
                </span>
                <div className="p-2.5 rounded-lg bg-navy-900 border border-navy-800 text-slate-200">
                  {selectedDistrict.dominantRootCause}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-navy-800 flex items-center justify-between text-xs">
            <span className="text-slate-400">Active Interventions:</span>
            <span className="font-mono font-bold text-brand-purpleGlow">
              {selectedDistrict.activeInterventions} In Place
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
