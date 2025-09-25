'use client';

import { formatCurrency, formatPercentage } from '@/lib/utils';
import { TrendingUp, TrendingDown, DollarSign, Target } from 'lucide-react';

interface DashboardStatsProps {
  totalPnL: number;
  winRate: number;
  activeSignals: number;
  totalTrades: number;
}

export function DashboardStats({ totalPnL, winRate, activeSignals, totalTrades }: DashboardStatsProps) {
  const isProfitable = totalPnL >= 0;
  
  const stats = [
    {
      label: 'Total P&L',
      value: formatCurrency(totalPnL),
      icon: isProfitable ? TrendingUp : TrendingDown,
      color: isProfitable ? 'text-success' : 'text-danger',
      bgColor: isProfitable ? 'bg-success' : 'bg-danger',
    },
    {
      label: 'Win Rate',
      value: formatPercentage(winRate),
      icon: Target,
      color: winRate >= 70 ? 'text-success' : winRate >= 50 ? 'text-warning' : 'text-danger',
      bgColor: winRate >= 70 ? 'bg-success' : winRate >= 50 ? 'bg-warning' : 'bg-danger',
    },
    {
      label: 'Active Signals',
      value: activeSignals.toString(),
      icon: TrendingUp,
      color: 'text-primary',
      bgColor: 'bg-primary',
    },
    {
      label: 'Total Trades',
      value: totalTrades.toString(),
      icon: DollarSign,
      color: 'text-accent',
      bgColor: 'bg-accent',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div key={index} className="metric-card">
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2 rounded-lg ${stat.bgColor} bg-opacity-20`}>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
            </div>
            <div className="space-y-1">
              <div className={`text-2xl font-bold ${stat.color}`}>
                {stat.value}
              </div>
              <div className="text-muted text-sm">
                {stat.label}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
