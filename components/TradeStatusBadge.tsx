'use client';

import { TradeExecution } from '@/lib/types';
import { CheckCircle, Clock, XCircle, AlertTriangle } from 'lucide-react';

interface TradeStatusBadgeProps {
  status: TradeExecution['status'];
  variant?: 'default' | 'compact';
}

export function TradeStatusBadge({ status, variant = 'default' }: TradeStatusBadgeProps) {
  const isCompact = variant === 'compact';
  
  const statusConfig = {
    pending: {
      icon: Clock,
      label: 'Pending',
      className: 'status-badge bg-warning bg-opacity-20 text-warning border border-warning border-opacity-30',
    },
    active: {
      icon: Clock,
      label: 'Active',
      className: 'status-badge status-active',
    },
    completed: {
      icon: CheckCircle,
      label: 'Completed',
      className: 'status-badge status-completed',
    },
    cancelled: {
      icon: XCircle,
      label: 'Cancelled',
      className: 'status-badge status-cancelled',
    },
    error: {
      icon: AlertTriangle,
      label: 'Error',
      className: 'status-badge status-error',
    },
  };

  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div className={config.className}>
      <div className="flex items-center gap-1">
        <Icon className={`${isCompact ? 'w-3 h-3' : 'w-4 h-4'}`} />
        {!isCompact && <span>{config.label}</span>}
      </div>
    </div>
  );
}
