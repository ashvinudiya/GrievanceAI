import React from 'react';
import { X, Clock, MapPin, AlertCircle, User, Phone, CheckCircle2, RotateCcw, ShieldCheck, Tag } from 'lucide-react';
import { Complaint } from '../../types/grievance';
import { Badge } from './Badge';

interface ComplaintModalProps {
  complaint: Complaint | null;
  onClose: () => void;
}

export const ComplaintModal: React.FC<ComplaintModalProps> = ({ complaint, onClose }) => {
  if (!complaint) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-navy-900 border border-navy-700/80 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-navy-800 bg-navy-950/60 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-sm font-bold text-brand-purpleGlow">
                {complaint.id}
              </span>
              <span className="text-xs text-slate-400 font-mono">
                ({complaint.trackingNumber})
              </span>
              <Badge priority={complaint.priority}>{complaint.priority}</Badge>
              <Badge status={complaint.status}>{complaint.status}</Badge>
            </div>
            <h2 className="text-lg font-bold text-white">
              {complaint.subCategory}
            </h2>
            <p className="text-xs text-purple-300/90 mt-0.5">
              {complaint.department}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-navy-800 text-slate-400 hover:text-white hover:bg-navy-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm">
          {/* Repeat Alert Banner if repeat */}
          {complaint.isRepeat && (
            <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-800/50 flex items-start gap-3">
              <RotateCcw className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-rose-300 text-xs uppercase tracking-wide">
                  Repeat Grievance Detected ({complaint.repeatCount} Iterations)
                </div>
                <p className="text-xs text-slate-300 mt-1">
                  Citizen re-filed this issue after prior closures failed to resolve the ground issue. Linked to cluster <strong className="text-rose-200">{complaint.repeatClusterId}</strong>.
                </p>
                {complaint.reopenReason && (
                  <div className="mt-2 text-xs bg-rose-900/40 p-2 rounded border border-rose-800/40 text-rose-200">
                    <span className="font-semibold text-rose-300">Reopen Note:</span> {complaint.reopenReason}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Grievance Narrative */}
          <div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Citizen Grievance Description
            </h3>
            <div className="p-4 rounded-xl bg-navy-950/80 border border-navy-800 text-slate-200 leading-relaxed">
              "{complaint.description}"
            </div>
          </div>

          {/* Root Cause & Diagnostic */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-navy-850 border border-navy-750">
              <div className="flex items-center gap-2 text-xs font-semibold text-purple-300 uppercase tracking-wide mb-2">
                <Tag className="w-4 h-4 text-brand-purple" />
                Root-Cause Intelligence Tag
              </div>
              <p className="font-medium text-slate-100 text-sm">
                {complaint.rootCauseTag}
              </p>
              <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
                <span>Algorithmic Confidence:</span>
                <span className="font-mono font-bold text-emerald-400">{complaint.confidenceScore}%</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-navy-850 border border-navy-750">
              <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300 uppercase tracking-wide mb-2">
                <Clock className="w-4 h-4 text-cyan-400" />
                SLA Compliance Tracking
              </div>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Filed On:</span>
                  <span className="text-slate-200 font-mono">{complaint.dateFiled}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Target Deadline:</span>
                  <span className="text-slate-200 font-mono">{complaint.resolutionDeadline}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">SLA Breach:</span>
                  <span className={`font-mono font-bold ${complaint.slaBreachHours > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                    {complaint.slaBreachHours > 0 ? `+${complaint.slaBreachHours} hrs over` : 'Within SLA'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Citizen & Location Metadata */}
          <div className="p-4 rounded-xl bg-navy-950/60 border border-navy-800 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="text-slate-400 block mb-1">Citizen (Synthetic)</span>
              <span className="font-medium text-slate-200">{complaint.citizenName}</span>
            </div>
            <div>
              <span className="text-slate-400 block mb-1">Contact (Masked)</span>
              <span className="font-mono text-slate-300">{complaint.phoneMasked}</span>
            </div>
            <div>
              <span className="text-slate-400 block mb-1">District / Block</span>
              <span className="font-medium text-slate-200">{complaint.district} • {complaint.block}</span>
            </div>
            <div>
              <span className="text-slate-400 block mb-1">Assigned Officer</span>
              <span className="font-medium text-purple-300 truncate block">{complaint.assignedOfficer}</span>
            </div>
          </div>

          {/* Synthetic Demo Disclaimer in modal */}
          <div className="p-3 rounded-lg bg-navy-800/40 border border-navy-700/60 text-[11px] text-slate-400 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-purple-400 shrink-0" />
            <span>Synthetic record generated for PromptWars P1 challenge demonstration. No live citizen data involved.</span>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-navy-800 bg-navy-950/60 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-navy-800 text-slate-200 hover:bg-navy-700 font-medium text-xs transition-colors"
          >
            Close Drilldown
          </button>
        </div>
      </div>
    </div>
  );
};
