import React from 'react';
import { Priority, Status } from '../../types/grievance';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'priority' | 'status' | 'severity' | 'department' | 'outline' | 'purple' | 'cyan';
  priority?: Priority;
  status?: Status;
  severity?: 'Critical' | 'High' | 'Medium' | 'Low';
  className?: string;
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'outline',
  priority,
  status,
  severity,
  className = '',
  size = 'md'
}) => {
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs';

  if (priority || variant === 'priority') {
    const p = priority || (children as Priority);
    const styles: Record<Priority, string> = {
      Critical: 'bg-rose-950/70 text-rose-300 border-rose-700/60 shadow-sm shadow-rose-900/30',
      High: 'bg-amber-950/70 text-amber-300 border-amber-700/60 shadow-sm shadow-amber-900/30',
      Medium: 'bg-blue-950/70 text-blue-300 border-blue-700/60 shadow-sm shadow-blue-900/30',
      Low: 'bg-emerald-950/70 text-emerald-300 border-emerald-700/60 shadow-sm shadow-emerald-900/30',
    };
    return (
      <span className={`inline-flex items-center font-medium rounded-full border ${styles[p] || 'bg-slate-800 text-slate-300 border-slate-700'} ${sizeClasses} ${className}`}>
        <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${p === 'Critical' ? 'bg-rose-400 animate-pulse' : p === 'High' ? 'bg-amber-400' : p === 'Medium' ? 'bg-blue-400' : 'bg-emerald-400'}`} />
        {children}
      </span>
    );
  }

  if (status || variant === 'status') {
    const s = status || (children as Status);
    const styles: Record<Status, string> = {
      'Open': 'bg-sky-950/70 text-sky-300 border-sky-700/60',
      'In Progress': 'bg-indigo-950/70 text-indigo-300 border-indigo-700/60',
      'Escalated': 'bg-rose-950/80 text-rose-300 border-rose-700/70 font-semibold shadow-sm shadow-rose-900/40',
      'Pending Review': 'bg-amber-950/70 text-amber-300 border-amber-700/60',
      'Resolved': 'bg-emerald-950/70 text-emerald-300 border-emerald-700/60',
      'Closed': 'bg-slate-900/80 text-slate-400 border-slate-700/60',
    };
    return (
      <span className={`inline-flex items-center font-medium rounded-md border ${styles[s] || 'bg-slate-800 text-slate-300 border-slate-700'} ${sizeClasses} ${className}`}>
        {children}
      </span>
    );
  }

  if (severity || variant === 'severity') {
    const sev = severity || (children as 'Critical' | 'High' | 'Medium' | 'Low');
    const styles = {
      Critical: 'bg-rose-950/80 text-rose-300 border-rose-600/70',
      High: 'bg-orange-950/80 text-orange-300 border-orange-600/70',
      Medium: 'bg-amber-950/80 text-amber-300 border-amber-600/70',
      Low: 'bg-emerald-950/80 text-emerald-300 border-emerald-600/70',
    };
    return (
      <span className={`inline-flex items-center font-semibold rounded border ${styles[sev] || 'bg-slate-800 text-slate-300 border-slate-700'} ${sizeClasses} ${className}`}>
        {children}
      </span>
    );
  }

  if (variant === 'purple') {
    return (
      <span className={`inline-flex items-center font-medium rounded-full bg-brand-purple/20 text-purple-300 border border-brand-purple/40 ${sizeClasses} ${className}`}>
        {children}
      </span>
    );
  }

  if (variant === 'cyan') {
    return (
      <span className={`inline-flex items-center font-medium rounded-full bg-cyan-950/60 text-cyan-300 border border-cyan-700/50 ${sizeClasses} ${className}`}>
        {children}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center font-normal rounded border bg-navy-850/80 text-slate-300 border-navy-700 ${sizeClasses} ${className}`}>
      {children}
    </span>
  );
};
