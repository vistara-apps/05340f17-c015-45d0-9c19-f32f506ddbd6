'use client';

import { useState, useEffect } from 'react';
import { MarketData } from '@/lib/types';
import { formatCurrency, formatPercentage } from '@/lib/utils';

interface TradingChartProps {
  symbol: string;
  data?: MarketData;
}

export function TradingChart({ symbol, data }: TradingChartProps) {
  const [priceHistory, setPriceHistory] = useState<number[]>([]);
  
  // Simulate real-time price updates
  useEffect(() => {
    const basePrice = data?.price || 50000;
    const history = Array.from({ length: 50 }, (_, i) => {
      const volatility = 0.02;
      const trend = Math.sin(i * 0.1) * 0.01;
      const random = (Math.random() - 0.5) * volatility;
      return basePrice * (1 + trend + random);
    });
    setPriceHistory(history);
    
    const interval = setInterval(() => {
      setPriceHistory(prev => {
        const lastPrice = prev[prev.length - 1];
        const change = (Math.random() - 0.5) * 0.005;
        const newPrice = lastPrice * (1 + change);
        return [...prev.slice(1), newPrice];
      });
    }, 2000);
    
    return () => clearInterval(interval);
  }, [data?.price]);
  
  const currentPrice = priceHistory[priceHistory.length - 1] || data?.price || 0;
  const previousPrice = priceHistory[priceHistory.length - 2] || currentPrice;
  const priceChange = ((currentPrice - previousPrice) / previousPrice) * 100;
  const isPositive = priceChange >= 0;
  
  const maxPrice = Math.max(...priceHistory);
  const minPrice = Math.min(...priceHistory);
  const priceRange = maxPrice - minPrice;
  
  return (
    <div className="glass-card p-6 rounded-lg">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold">{symbol}</h3>
          <div className="flex items-center gap-3 mt-1">
            <span className="text-2xl font-bold">
              {formatCurrency(currentPrice)}
            </span>
            <span className={`text-sm font-medium ${isPositive ? 'text-success' : 'text-danger'}`}>
              {isPositive ? '+' : ''}{formatPercentage(priceChange)}
            </span>
          </div>
        </div>
        
        {data && (
          <div className="text-right text-sm text-muted">
            <div>Vol: {formatCurrency(data.volume24h)}</div>
            <div>MCap: {formatCurrency(data.marketCap)}</div>
          </div>
        )}
      </div>
      
      <div className="relative h-32 mb-4">
        <svg className="w-full h-full" viewBox="0 0 400 100">
          <defs>
            <linearGradient id="priceGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="hsl(45, 100%, 50%)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="hsl(45, 100%, 50%)" stopOpacity="0" />
            </linearGradient>
          </defs>
          
          {/* Price line */}
          <polyline
            fill="none"
            stroke="hsl(45, 100%, 50%)"
            strokeWidth="2"
            points={priceHistory.map((price, index) => {
              const x = (index / (priceHistory.length - 1)) * 400;
              const y = 100 - ((price - minPrice) / priceRange) * 100;
              return `${x},${y}`;
            }).join(' ')}
          />
          
          {/* Fill area */}
          <polygon
            fill="url(#priceGradient)"
            points={`0,100 ${priceHistory.map((price, index) => {
              const x = (index / (priceHistory.length - 1)) * 400;
              const y = 100 - ((price - minPrice) / priceRange) * 100;
              return `${x},${y}`;
            }).join(' ')} 400,100`}
          />
        </svg>
        
        {/* Current price indicator */}
        <div className="absolute right-0 top-1/2 transform -translate-y-1/2">
          <div className={`w-2 h-2 rounded-full ${isPositive ? 'bg-success' : 'bg-danger'} animate-pulse`} />
        </div>
      </div>
      
      <div className="flex justify-between text-xs text-muted">
        <span>1H</span>
        <span>Live Price Feed</span>
      </div>
    </div>
  );
}
