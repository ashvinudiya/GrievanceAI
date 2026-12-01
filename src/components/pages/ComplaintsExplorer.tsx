import React, { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  Repeat,
  AlertCircle,
  Eye,
  SlidersHorizontal,
  Download,
  Calendar,
  Layers,
  CheckCircle2,
  XCircle,
  ArrowUpDown
} from 'lucide-react';
import { Badge } from '../common/Badge';
import { Complaint, Department, Priority, Status } from '../../types/grievance';
import {
  SYNTHETIC_COMPLAINTS,
  SYNTHETIC_DEPARTMENTS,
  SYNTHETIC_DISTRICTS
} from '../../data/syntheticData';

interface ComplaintsExplorerProps {
  onSelectComplaint: (complaint: Complaint) => void;
  externalSearch?: string;
}

export const ComplaintsExplorer: React.FC<ComplaintsExplorerProps> = ({
  onSelectComplaint,
  externalSearch = ''
}) => {
  const [search, setSearch] = useState(externalSearch);
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedPriority, setSelectedPriority] = useState<string>('All');
  const [repeatOnly, setRepeatOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'date' | 'repeats' | 'sla'>('date');

  // Filter complaints
  const filteredComplaints = useMemo(() => {
    return SYNTHETIC_COMPLAINTS.filter((c) => {
      if (selectedDept !== 'All' && c.department !== selectedDept) return false;
      if (selectedDistrict !== 'All' && c.district !== selectedDistrict) return false;
      if (selectedStatus !== 'All' && c.status !== selectedStatus) return false;
      if (selectedPriority !== 'All' && c.priority !== selectedPriority) return false;
      if (repeatOnly && !c.isRepeat) return false;

      if (search.trim()) {
        const q = search.toLowerCase();
        const match =
          c.id.toLowerCase().includes(q) ||
          c.trackingNumber.toLowerCase().includes(q) ||
          c.citizenName.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.rootCauseTag.toLowerCase().includes(q) ||
          c.district.toLowerCase().includes(q) ||
          c.subCategory.toLowerCase().includes(q);
        if (!match) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'repeats') return b.repeatCount - a.repeatCount;
      if (sortBy === 'sla') return b.slaBreachHours - a.slaBreachHours;
      return new Date(b.dateFiled).getTime() - new Date(a.dateFiled).getTime();
    });
  }, [search, selectedDept, selectedDistrict, selectedStatus, selectedPriority, repeatOnly, sortBy]);

  const repeatCountFiltered = filteredComplaints.filter(c => c.isRepeat).length;

  return (
    <div className="space-y-5">
      {/* Search and Filters Header */}
      <div className="rounded-2xl bg-navy-850/80 border border-navy-750 p-5 shadow-lg backdrop-blur-md space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Search bar */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by ID, keyword, citizen, transformer, water, ration..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-navy-950/80 border border-navy-700 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-200 placeholder-slate-400 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple transition-all"
            />
          </div>

          {/* Quick Repeat Toggle & Sort */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setRepeatOnly(!repeatOnly)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                repeatOnly
                  ? 'bg-rose-950/70 border-rose-600/70 text-rose-300 shadow-sm shadow-rose-900/40'
                  : 'bg-navy-900/80 border-navy-700 text-slate-300 hover:bg-navy-800'
              }`}
            >
              <Repeat className={`w-3.5 h-3.5 ${repeatOnly ? 'text-rose-400 animate-spin' : 'text-slate-400'}`} />
              <span>Repeat Complaints Only</span>
              {repeatOnly && (
                <span className="w-2 h-2 rounded-full bg-rose-400" />
              )}
            </button>

            <div className="flex items-center gap-1.5 bg-navy-900/80 border border-navy-700 px-3 py-1.5 rounded-xl text-xs text-slate-300">
              <ArrowUpDown className="w-3.5 h-3.5 text-purple-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent text-slate-200 text-xs focus:outline-none cursor-pointer"
              >
                <option value="date" className="bg-navy-900">Sort by Date</option>
                <option value="repeats" className="bg-navy-900">Sort by Repeat Count</option>
                <option value="sla" className="bg-navy-900">Sort by SLA Breach</option>
              </select>
            </div>
          </div>
        </div>

        {/* Multi-Filter Dropdowns */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-navy-800 text-xs">
          <div>
            <label className="block text-[11px] text-slate-400 mb-1 font-medium">Department</label>
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-full bg-navy-950/80 border border-navy-700/80 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-brand-purple"
            >
              <option value="All">All Departments</option>
              {SYNTHETIC_DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] text-slate-400 mb-1 font-medium">District</label>
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="w-full bg-navy-950/80 border border-navy-700/80 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-brand-purple"
            >
              <option value="All">All Districts</option>
              {SYNTHETIC_DISTRICTS.map((dst) => (
                <option key={dst} value={dst}>{dst}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] text-slate-400 mb-1 font-medium">Status</label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full bg-navy-950/80 border border-navy-700/80 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-brand-purple"
            >
              <option value="All">All Statuses</option>
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Escalated">Escalated</option>
              <option value="Pending Review">Pending Review</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] text-slate-400 mb-1 font-medium">Priority</label>
            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="w-full bg-navy-950/80 border border-navy-700/80 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-brand-purple"
            >
              <option value="All">All Priorities</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Filter Statistics Bar */}
      <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 px-2">
        <div className="flex items-center gap-3">
          <span>
            Showing <strong className="text-white font-mono">{filteredComplaints.length}</strong> grievances
          </span>
          <span className="w-1 h-1 rounded-full bg-slate-600" />
          <span className="text-rose-400 font-semibold flex items-center gap-1">
            <Repeat className="w-3.5 h-3.5" /> {repeatCountFiltered} Flagged as Repeat
          </span>
        </div>
        <div className="text-[11px] text-slate-400">
          Click any row to open comprehensive root-cause analysis
        </div>
      </div>

      {/* Complaints Table */}
      <div className="rounded-2xl bg-navy-850/80 border border-navy-750 overflow-hidden shadow-lg backdrop-blur-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-navy-800 bg-navy-950/80 text-slate-400 text-[11px] uppercase tracking-wider font-semibold">
                <th className="py-3 px-4">Grievance ID</th>
                <th className="py-3 px-4">Citizen & Location</th>
                <th className="py-3 px-4">Department & Issue</th>
                <th className="py-3 px-4">Repeat Status</th>
                <th className="py-3 px-4">Root Cause Tag</th>
                <th className="py-3 px-4">Status & SLA</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-800/80">
              {filteredComplaints.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    <AlertCircle className="w-8 h-8 text-slate-500 mx-auto mb-2" />
                    No grievances match your current search and filter criteria.
                  </td>
                </tr>
              ) : (
                filteredComplaints.map((c) => (
                  <tr
                    key={c.id}
                    onClick={() => onSelectComplaint(c)}
                    className="hover:bg-navy-800/50 cursor-pointer transition-colors group"
                  >
                    {/* ID & Priority */}
                    <td className="py-3.5 px-4">
                      <div className="font-mono font-bold text-brand-purpleGlow group-hover:text-purple-300">
                        {c.id}
                      </div>
                      <div className="mt-1">
                        <Badge priority={c.priority} size="sm">{c.priority}</Badge>
                      </div>
                    </td>

                    {/* Citizen & Location */}
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-slate-200">{c.citizenName}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        {c.district} • {c.block}
                      </div>
                    </td>

                    {/* Department & Issue */}
                    <td className="py-3.5 px-4 max-w-xs">
                      <div className="font-medium text-slate-100 truncate">{c.subCategory}</div>
                      <div className="text-[11px] text-purple-300/80 truncate mt-0.5">
                        {c.department}
                      </div>
                    </td>

                    {/* Repeat Status */}
                    <td className="py-3.5 px-4">
                      {c.isRepeat ? (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-rose-950/70 border border-rose-800/50 text-rose-300 text-[11px] font-semibold">
                          <Repeat className="w-3 h-3 text-rose-400" />
                          <span>{c.repeatCount}x Repeat</span>
                        </div>
                      ) : (
                        <span className="text-[11px] text-slate-400 font-medium px-2 py-0.5 rounded bg-navy-900 border border-navy-800">
                          First Instance
                        </span>
                      )}
                    </td>

                    {/* Root Cause Tag */}
                    <td className="py-3.5 px-4">
                      <span className="text-[11px] font-medium text-slate-300 bg-navy-900 px-2 py-1 rounded border border-navy-750 block truncate max-w-[200px]" title={c.rootCauseTag}>
                        {c.rootCauseTag}
                      </span>
                    </td>

                    {/* Status & SLA */}
                    <td className="py-3.5 px-4">
                      <Badge status={c.status} size="sm">{c.status}</Badge>
                      <div className="text-[10px] mt-1 font-mono">
                        {c.slaBreachHours > 0 ? (
                          <span className="text-rose-400 font-bold">+{c.slaBreachHours}h Overdue</span>
                        ) : (
                          <span className="text-emerald-400">Within SLA</span>
                        )}
                      </div>
                    </td>

                    {/* Action */}
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectComplaint(c);
                        }}
                        className="p-1.5 rounded-lg bg-navy-800 text-slate-300 hover:text-white hover:bg-brand-purple/30 border border-navy-700 transition-colors"
                        title="View Full Diagnosis"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
