'use client';

import { TradeSignal } from '@/lib/types';
import { formatCurrency, formatPercentage, getTimeAgo } from '@/lib/utils';
import { TrendingUp, TrendingDown, Clock, Target, Shield } from 'lucide-react';

interface SignalCardProps {
  signal: TradeSignal;
  variant?: 'default' | 'compact' | 'withActionButtons';
  onExecute?: (signalId: string) => void;
  onDismiss?: (signalId: string) => void;
}

export function SignalCard({ 
  signal, 
  variant = 'default',
  onExecute,
  onDismiss 
}: SignalCardProps) {
  const isCompact = variant === 'compact';
  const showActions = variant === 'withActionButtons';
  
  const DirectionIcon = signal.direction === 'buy' ? TrendingUp : TrendingDown;
  const directionColor = signal.direction === 'buy' ? 'text-success' : 'text-danger';
  
  const confidenceColor = signal.confidenceScore >= 80 
    ? 'text-success' 
    : signal.confidenceScore >= 60 
    ? 'text-warning' 
    : 'text-danger';

  return (
    <div className={`signal-card ${isCompact ? 'p-4' : 'p-6'}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg bg-surface ${directionColor}`}>
            <DirectionIcon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-lg">{signal.symbol}</h3>
            <p className="text-muted text-sm capitalize">
              {signal.direction} Signal
            </p>
          </div>
        </div>
        
        <div className="text-right">
          <div className={`text-sm font-medium ${confidenceColor}`}>
            {signal.confidenceScore}% Confidence
          </div>
          <div className="text-muted text-xs flex items-center gap-1 mt-1">
            <Clock className="w-3 h-3" />
            {getTimeAgo(signal.timestamp)}
          </div>
        </div>
      </div>

      {!isCompact && (
        <>
          <div className="grid grid-cols-3 gap-4 mb-4">
            {signal.entryPrice && (
              <div className="text-center">
                <div className="text-muted text-xs mb-1">Entry Price</div>
                <div className="font-semibold">
                  {formatCurrency(signal.entryPrice)}
                </div>
              </div>
            )}
            
            {signal.stopLoss && (
              <div className="text-center">
                <div className="text-muted text-xs mb-1 flex items-center justify-center gap-1">
                  <Shield className="w-3 h-3" />
                  Stop Loss
                </div>
                <div className="font-semibold text-danger">
                  {formatCurrency(signal.stopLoss)}
                </div>
              </div>
            )}
            
            {signal.takeProfit && (
              <div className="text-center">
                <div className="text-muted text-xs mb-1 flex items-center justify-center gap-1">
                  <Target className="w-3 h-3" />
                  Take Profit
                </div>
                <div className="font-semibold text-success">
                  {formatCurrency(signal.takeProfit)}
                </div>
              </div>
            )}
          </div>

          <div className="bg-surface bg-opacity-50 rounded-lg p-3 mb-4">
            <div className="text-xs text-muted mb-1">Strategy</div>
            <div className="text-sm font-medium">{signal.strategyUsed}</div>
          </div>
        </>
      )}

      {showActions && (
        <div className="flex gap-3 mt-4">
          <button
            onClick={() => onExecute?.(signal.signalId)}
            className="btn-primary flex-1"
          >
            Execute Trade
          </button>
          <button
            onClick={() => onDismiss?.(signal.signalId)}
            className="btn-secondary px-4"
          >
            Dismiss
          </button>
        </div>
      )}
    </div>
  );
}
