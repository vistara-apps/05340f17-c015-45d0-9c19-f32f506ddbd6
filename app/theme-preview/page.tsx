'use client';

import { useTheme } from '@/app/components/ThemeProvider';
import { Bot, TrendingUp, Shield, Target } from 'lucide-react';
import { SignalCard } from '@/components/SignalCard';
import { TradeStatusBadge } from '@/components/TradeStatusBadge';
import { DashboardStats } from '@/components/DashboardStats';

const themes = [
  { id: 'default', name: 'Professional Finance', description: 'Dark navy with gold accents' },
  { id: 'celo', name: 'Celo', description: 'Black with yellow accents' },
  { id: 'solana', name: 'Solana', description: 'Dark purple with magenta accents' },
  { id: 'base', name: 'Base', description: 'Dark blue with Base blue accents' },
  { id: 'coinbase', name: 'Coinbase', description: 'Dark navy with Coinbase blue accents' },
] as const;

const mockSignal = {
  signalId: '1',
  timestamp: new Date(),
  symbol: 'BTC/USDT',
  direction: 'buy' as const,
  confidenceScore: 85,
  strategyUsed: 'Momentum Trading',
  entryPrice: 43250,
  stopLoss: 41087.5,
  takeProfit: 47575,
  userId: 'user1',
};

export default function ThemePreviewPage() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen bg-bg">
      <header className="border-b border-gray-700 border-opacity-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent bg-opacity-20">
                <Bot className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Theme Preview</h1>
                <p className="text-muted text-sm">CryptoSignal Bot Themes</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Theme Selector */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Select Theme</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {themes.map((themeOption) => (
              <button
                key={themeOption.id}
                onClick={() => setTheme(themeOption.id)}
                className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                  theme === themeOption.id
                    ? 'border-accent bg-accent bg-opacity-10'
                    : 'border-gray-600 bg-surface hover:border-accent hover:border-opacity-50'
                }`}
              >
                <h3 className="font-semibold mb-1">{themeOption.name}</h3>
                <p className="text-muted text-sm">{themeOption.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Preview Components */}
        <div className="space-y-8">
          {/* Stats Preview */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Dashboard Stats</h3>
            <DashboardStats
              totalPnL={2450.75}
              winRate={72.5}
              activeSignals={3}
              totalTrades={28}
            />
          </div>

          {/* Signal Card Preview */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Signal Card</h3>
            <div className="max-w-md">
              <SignalCard signal={mockSignal} variant="withActionButtons" />
            </div>
          </div>

          {/* Status Badges Preview */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Status Badges</h3>
            <div className="flex flex-wrap gap-3">
              <TradeStatusBadge status="pending" />
              <TradeStatusBadge status="active" />
              <TradeStatusBadge status="completed" />
              <TradeStatusBadge status="cancelled" />
              <TradeStatusBadge status="error" />
            </div>
          </div>

          {/* Buttons Preview */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Buttons</h3>
            <div className="flex flex-wrap gap-4">
              <button className="btn-primary">Primary Button</button>
              <button className="btn-secondary">Secondary Button</button>
            </div>
          </div>

          {/* Cards Preview */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Cards</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="glass-card p-6 rounded-lg">
                <div className="flex items-center gap-3 mb-4">
                  <TrendingUp className="w-6 h-6 text-accent" />
                  <h4 className="text-lg font-semibold">Glass Card</h4>
                </div>
                <p className="text-muted">
                  This is a glass card with backdrop blur and border effects.
                </p>
              </div>
              
              <div className="metric-card">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="w-6 h-6 text-success" />
                  <h4 className="text-lg font-semibold">Metric Card</h4>
                </div>
                <p className="text-muted">
                  This is a metric card for displaying statistics.
                </p>
              </div>
            </div>
          </div>

          {/* Color Palette */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Color Palette</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <div className="w-full h-12 bg-bg rounded border"></div>
                <p className="text-sm">Background</p>
              </div>
              <div className="space-y-2">
                <div className="w-full h-12 bg-surface rounded border"></div>
                <p className="text-sm">Surface</p>
              </div>
              <div className="space-y-2">
                <div className="w-full h-12 bg-accent rounded"></div>
                <p className="text-sm">Accent</p>
              </div>
              <div className="space-y-2">
                <div className="w-full h-12 bg-primary rounded"></div>
                <p className="text-sm">Primary</p>
              </div>
              <div className="space-y-2">
                <div className="w-full h-12 bg-success rounded"></div>
                <p className="text-sm">Success</p>
              </div>
              <div className="space-y-2">
                <div className="w-full h-12 bg-danger rounded"></div>
                <p className="text-sm">Danger</p>
              </div>
              <div className="space-y-2">
                <div className="w-full h-12 bg-warning rounded"></div>
                <p className="text-sm">Warning</p>
              </div>
              <div className="space-y-2">
                <div className="w-full h-12 bg-muted rounded"></div>
                <p className="text-sm">Muted</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
