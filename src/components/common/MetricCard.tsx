import React from 'react';
import { LucideIcon, TrendingDown, TrendingUp, Minus } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    direction: 'up' | 'down' | 'neutral';
    isPositiveGood?: boolean;
    label?: string;
  };
  accentColor?: 'purple' | 'cyan' | 'amber' | 'rose' | 'emerald';
  badge?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  accentColor = 'purple',
  badge
}) => {
  const accentStyles = {
    purple: {
      bg: 'from-brand-purple/10 to-transparent',
      border: 'border-brand-purple/30 hover:border-brand-purple/60',
      iconBg: 'bg-brand-purple/20 text-purple-300 border-brand-purple/40',
      glow: 'group-hover:shadow-glow-purple',
    },
    cyan: {
      bg: 'from-cyan-500/10 to-transparent',
      border: 'border-cyan-500/30 hover:border-cyan-500/60',
      iconBg: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
      glow: 'group-hover:shadow-glow-cyan',
    },
    amber: {
      bg: 'from-amber-500/10 to-transparent',
      border: 'border-amber-500/30 hover:border-amber-500/60',
      iconBg: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
      glow: '',
    },
    rose: {
      bg: 'from-rose-500/10 to-transparent',
      border: 'border-rose-500/30 hover:border-rose-500/60',
      iconBg: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
      glow: '',
    },
    emerald: {
      bg: 'from-emerald-500/10 to-transparent',
      border: 'border-emerald-500/30 hover:border-emerald-500/60',
      iconBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
      glow: '',
    },
  }[accentColor];

  const getTrendColor = () => {
    if (!trend) return '';
    if (trend.direction === 'neutral') return 'text-slate-400 bg-slate-800/60';
    const isGood = trend.isPositiveGood ?? (trend.direction === 'down'); // usually in complaints, down is good!
    if (trend.direction === 'down') {
      return isGood ? 'text-emerald-400 bg-emerald-950/50 border-emerald-800/40' : 'text-rose-400 bg-rose-950/50 border-rose-800/40';
    }
    return isGood ? 'text-emerald-400 bg-emerald-950/50 border-emerald-800/40' : 'text-rose-400 bg-rose-950/50 border-rose-800/40';
  };

  return (
    <div className={`group relative overflow-hidden rounded-xl bg-navy-850/80 backdrop-blur-md p-5 border ${accentStyles.border} transition-all duration-300 hover:-translate-y-0.5 ${accentStyles.glow}`}>
      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${accentStyles.bg} rounded-bl-full pointer-events-none transition-opacity duration-300 opacity-60 group-hover:opacity-100`} />
      
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-400 tracking-wide uppercase">{title}</span>
            {badge && (
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-navy-700 text-purple-300 border border-brand-purple/30">
                {badge}
              </span>
            )}
          </div>
          <div className="mt-2 text-2xl lg:text-3xl font-bold tracking-tight text-white font-mono">
            {value}
          </div>
        </div>

        <div className={`p-3 rounded-lg border ${accentStyles.iconBg}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-navy-750/80">
        {trend && (
          <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-md border text-[11px] font-medium ${getTrendColor()}`}>
            {trend.direction === 'down' && <TrendingDown className="w-3.5 h-3.5" />}
            {trend.direction === 'up' && <TrendingUp className="w-3.5 h-3.5" />}
            {trend.direction === 'neutral' && <Minus className="w-3.5 h-3.5" />}
            <span>{trend.value}</span>
            {trend.label && <span className="text-slate-400 font-normal">({trend.label})</span>}
          </div>
        )}
        {subtitle && <span className="truncate text-slate-400 ml-auto">{subtitle}</span>}
      </div>
    </div>
  );
};
