'use client';

import { useState } from 'react';
import { HelpCircle, TrendingUp, Shield } from 'lucide-react';

interface InfoTooltipProps {
  variant: 'strategy' | 'risk';
  content: string;
  title?: string;
}

export function InfoTooltip({ variant, content, title }: InfoTooltipProps) {
  const [isVisible, setIsVisible] = useState(false);
  
  const Icon = variant === 'strategy' ? TrendingUp : Shield;
  
  return (
    <div className="relative inline-block">
      <button
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        onFocus={() => setIsVisible(true)}
        onBlur={() => setIsVisible(false)}
        className="text-muted hover:text-fg transition-colors duration-200"
        aria-label={`Info about ${variant}`}
      >
        <HelpCircle className="w-4 h-4" />
      </button>
      
      {isVisible && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 z-50">
          <div className="bg-surface border border-gray-600 rounded-lg p-3 shadow-dropdown max-w-xs">
            {title && (
              <div className="flex items-center gap-2 mb-2">
                <Icon className="w-4 h-4 text-accent" />
                <h4 className="font-semibold text-sm">{title}</h4>
              </div>
            )}
            <p className="text-sm text-muted leading-relaxed">{content}</p>
          </div>
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
            <div className="w-2 h-2 bg-surface border-r border-b border-gray-600 transform rotate-45"></div>
          </div>
        </div>
      )}
    </div>
  );
}
