
import React from 'react';
import { SystemMetric } from '../types';

interface MetricCardProps {
  metric: SystemMetric;
}

const MetricCard: React.FC<MetricCardProps> = ({ metric }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'text-emerald-400';
      case 'warning': return 'text-amber-400';
      case 'critical': return 'text-rose-400';
      default: return 'text-slate-400';
    }
  };

  const getTrendIcon = (trend: string) => {
    if (trend === 'up') return '↑';
    if (trend === 'down') return '↓';
    return '→';
  };

  return (
    <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg hover:border-slate-700 transition-all duration-300">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{metric.name}</h3>
        <span className={`text-xs font-mono font-bold ${getStatusColor(metric.status)}`}>
          {metric.status.toUpperCase()}
        </span>
      </div>
      <div className="flex items-baseline space-x-2">
        <span className="text-2xl font-bold text-slate-100">{metric.value}</span>
        <span className="text-xs text-slate-500 font-medium">{metric.unit}</span>
      </div>
      <div className="mt-2 flex items-center text-xs text-slate-500 font-medium">
        <span className={`mr-1 ${metric.trend === 'up' ? 'text-rose-500' : metric.trend === 'down' ? 'text-emerald-500' : 'text-slate-400'}`}>
          {getTrendIcon(metric.trend)}
        </span>
        <span>Relative to last 5m</span>
      </div>
    </div>
  );
};

export default MetricCard;
