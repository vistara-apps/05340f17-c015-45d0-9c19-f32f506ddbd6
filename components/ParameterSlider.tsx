'use client';

import { useState } from 'react';
import { Shield, Target } from 'lucide-react';

interface ParameterSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  variant: 'stopLoss' | 'takeProfit';
  onChange: (value: number) => void;
  formatValue?: (value: number) => string;
}

export function ParameterSlider({
  label,
  value,
  min,
  max,
  step,
  variant,
  onChange,
  formatValue = (v) => `${v.toFixed(2)}%`,
}: ParameterSliderProps) {
  const [isDragging, setIsDragging] = useState(false);
  
  const Icon = variant === 'stopLoss' ? Shield : Target;
  const colorClass = variant === 'stopLoss' ? 'text-danger' : 'text-success';
  const bgClass = variant === 'stopLoss' ? 'bg-danger' : 'bg-success';

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon className={`w-4 h-4 ${colorClass}`} />
          <label className="text-sm font-medium">{label}</label>
        </div>
        <div className={`text-sm font-semibold ${colorClass}`}>
          {formatValue(value)}
        </div>
      </div>
      
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={() => setIsDragging(false)}
          className={`
            w-full h-2 rounded-lg appearance-none cursor-pointer
            bg-surface
            slider-thumb
            ${isDragging ? 'scale-105' : ''}
            transition-transform duration-200
          `}
          style={{
            background: `linear-gradient(to right, 
              ${variant === 'stopLoss' ? 'hsl(0, 70%, 60%)' : 'hsl(120, 60%, 50%)'} 0%, 
              ${variant === 'stopLoss' ? 'hsl(0, 70%, 60%)' : 'hsl(120, 60%, 50%)'} ${((value - min) / (max - min)) * 100}%, 
              hsl(220, 25%, 12%) ${((value - min) / (max - min)) * 100}%, 
              hsl(220, 25%, 12%) 100%
            )`,
          }}
        />
      </div>
      
      <div className="flex justify-between text-xs text-muted">
        <span>{formatValue(min)}</span>
        <span>{formatValue(max)}</span>
      </div>
    </div>
  );
}
