'use client';

import { useState, useEffect } from 'react';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar } from '@coinbase/onchainkit/identity';
import { Bot, Settings2, TrendingUp, Zap, Shield, Target } from 'lucide-react';
import { SignalCard } from '@/components/SignalCard';
import { TradeStatusBadge } from '@/components/TradeStatusBadge';
import { DashboardStats } from '@/components/DashboardStats';
import { TradingChart } from '@/components/TradingChart';
import { ParameterSlider } from '@/components/ParameterSlider';
import { InfoTooltip } from '@/components/InfoTooltip';
import { TradeSignal, TradeExecution, MarketData } from '@/lib/types';
import { STRATEGIES } from '@/lib/constants';

export default function HomePage() {
  const [activeSignals, setActiveSignals] = useState<TradeSignal[]>([]);
  const [recentTrades, setRecentTrades] = useState<TradeExecution[]>([]);
  const [marketData, setMarketData] = useState<MarketData | null>(null);
  const [stopLoss, setStopLoss] = useState(5);
  const [takeProfit, setTakeProfit] = useState(10);
  const [isAutoTrading, setIsAutoTrading] = useState(false);

  // Mock data initialization
  useEffect(() => {
    // Mock signals
    const mockSignals: TradeSignal[] = [
      {
        signalId: '1',
        timestamp: new Date(Date.now() - 300000), // 5 minutes ago
        symbol: 'BTC/USDT',
        direction: 'buy',
        confidenceScore: 85,
        strategyUsed: 'Momentum Trading',
        entryPrice: 43250,
        stopLoss: 41087.5,
        takeProfit: 47575,
        userId: 'user1',
      },
      {
        signalId: '2',
        timestamp: new Date(Date.now() - 900000), // 15 minutes ago
        symbol: 'ETH/USDT',
        direction: 'sell',
        confidenceScore: 72,
        strategyUsed: 'Mean Reversion',
        entryPrice: 2650,
        stopLoss: 2782.5,
        takeProfit: 2385,
        userId: 'user1',
      },
    ];

    // Mock trades
    const mockTrades: TradeExecution[] = [
      {
        executionId: '1',
        signalId: '1',
        timestamp: new Date(Date.now() - 3600000), // 1 hour ago
        symbol: 'BTC/USDT',
        entryPrice: 42800,
        exitPrice: 44200,
        status: 'completed',
        pnl: 1400,
        stopLoss: 40660,
        takeProfit: 47080,
        userId: 'user1',
      },
      {
        executionId: '2',
        signalId: '2',
        timestamp: new Date(Date.now() - 1800000), // 30 minutes ago
        symbol: 'ETH/USDT',
        entryPrice: 2680,
        status: 'active',
        pnl: 0,
        stopLoss: 2546,
        takeProfit: 2948,
        userId: 'user1',
      },
    ];

    // Mock market data
    const mockMarketData: MarketData = {
      symbol: 'BTC/USDT',
      price: 43250,
      change24h: 2.45,
      volume24h: 28500000000,
      marketCap: 847000000000,
      lastUpdated: new Date(),
    };

    setActiveSignals(mockSignals);
    setRecentTrades(mockTrades);
    setMarketData(mockMarketData);
  }, []);

  const handleExecuteSignal = (signalId: string) => {
    console.log('Executing signal:', signalId);
    // In a real app, this would trigger the trade execution
  };

  const handleDismissSignal = (signalId: string) => {
    setActiveSignals(prev => prev.filter(signal => signal.signalId !== signalId));
  };

  const totalPnL = recentTrades.reduce((sum, trade) => sum + (trade.pnl || 0), 0);
  const completedTrades = recentTrades.filter(trade => trade.status === 'completed');
  const winRate = completedTrades.length > 0 
    ? (completedTrades.filter(trade => (trade.pnl || 0) > 0).length / completedTrades.length) * 100 
    : 0;

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b border-gray-700 border-opacity-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent bg-opacity-20">
                <Bot className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h1 className="text-xl font-bold">CryptoSignal Bot</h1>
                <p className="text-muted text-sm">AI-Powered Trading Signals</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <Wallet>
                <ConnectWallet>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-surface border border-gray-600 hover:bg-opacity-80 transition-all duration-200">
                    <Avatar className="w-6 h-6" />
                    <Name />
                  </div>
                </ConnectWallet>
              </Wallet>
              
              <button className="p-2 rounded-lg bg-surface border border-gray-600 hover:bg-opacity-80 transition-all duration-200">
                <Settings2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Stats */}
        <div className="mb-8">
          <DashboardStats
            totalPnL={totalPnL}
            winRate={winRate}
            activeSignals={activeSignals.length}
            totalTrades={recentTrades.length}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Trading Chart */}
            {marketData && (
              <TradingChart symbol={marketData.symbol} data={marketData} />
            )}

            {/* Active Signals */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Active Signals</h2>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${isAutoTrading ? 'bg-success animate-pulse' : 'bg-muted'}`} />
                  <span className="text-sm text-muted">
                    {isAutoTrading ? 'Auto Trading ON' : 'Manual Mode'}
                  </span>
                </div>
              </div>
              
              <div className="space-y-4">
                {activeSignals.map((signal) => (
                  <SignalCard
                    key={signal.signalId}
                    signal={signal}
                    variant="withActionButtons"
                    onExecute={handleExecuteSignal}
                    onDismiss={handleDismissSignal}
                  />
                ))}
                
                {activeSignals.length === 0 && (
                  <div className="glass-card p-8 text-center">
                    <TrendingUp className="w-12 h-12 text-muted mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No Active Signals</h3>
                    <p className="text-muted">
                      Our AI is analyzing the markets. New signals will appear here when opportunities are detected.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Recent Trades */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Recent Trades</h2>
              <div className="space-y-3">
                {recentTrades.map((trade) => (
                  <div key={trade.executionId} className="glass-card p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="font-semibold">{trade.symbol}</div>
                        <TradeStatusBadge status={trade.status} />
                      </div>
                      
                      <div className="text-right">
                        {trade.pnl !== undefined && (
                          <div className={`font-semibold ${trade.pnl >= 0 ? 'text-success' : 'text-danger'}`}>
                            {trade.pnl >= 0 ? '+' : ''}${trade.pnl.toFixed(2)}
                          </div>
                        )}
                        <div className="text-muted text-sm">
                          Entry: ${trade.entryPrice.toFixed(2)}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Trading Settings */}
            <div className="glass-card p-6 rounded-lg">
              <div className="flex items-center gap-2 mb-6">
                <Settings2 className="w-5 h-5 text-accent" />
                <h3 className="text-lg font-semibold">Trading Settings</h3>
              </div>
              
              <div className="space-y-6">
                {/* Auto Trading Toggle */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-accent" />
                    <span className="font-medium">Auto Trading</span>
                    <InfoTooltip
                      variant="strategy"
                      title="Auto Trading"
                      content="When enabled, the bot will automatically execute trades based on AI signals without manual approval."
                    />
                  </div>
                  <button
                    onClick={() => setIsAutoTrading(!isAutoTrading)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                      isAutoTrading ? 'bg-accent' : 'bg-surface'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                        isAutoTrading ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {/* Risk Parameters */}
                <div className="space-y-4">
                  <ParameterSlider
                    label="Stop Loss"
                    value={stopLoss}
                    min={2}
                    max={15}
                    step={0.5}
                    variant="stopLoss"
                    onChange={setStopLoss}
                  />
                  
                  <ParameterSlider
                    label="Take Profit"
                    value={takeProfit}
                    min={5}
                    max={30}
                    step={1}
                    variant="takeProfit"
                    onChange={setTakeProfit}
                  />
                </div>
              </div>
            </div>

            {/* AI Strategies */}
            <div className="glass-card p-6 rounded-lg">
              <div className="flex items-center gap-2 mb-6">
                <Target className="w-5 h-5 text-accent" />
                <h3 className="text-lg font-semibold">AI Strategies</h3>
              </div>
              
              <div className="space-y-4">
                {STRATEGIES.map((strategy) => (
                  <div key={strategy.id} className="bg-surface bg-opacity-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{strategy.name}</h4>
                      <div className="text-success text-sm font-medium">
                        {strategy.winRate}% WR
                      </div>
                    </div>
                    <p className="text-muted text-sm mb-3">{strategy.description}</p>
                    <div className="flex items-center justify-between text-xs">
                      <span className={`px-2 py-1 rounded-full ${
                        strategy.riskLevel === 'low' ? 'bg-success bg-opacity-20 text-success' :
                        strategy.riskLevel === 'medium' ? 'bg-warning bg-opacity-20 text-warning' :
                        'bg-danger bg-opacity-20 text-danger'
                      }`}>
                        {strategy.riskLevel.toUpperCase()} RISK
                      </span>
                      <span className="text-muted">
                        Avg: +{strategy.avgReturn}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Subscription Status */}
            <div className="glass-card p-6 rounded-lg">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-5 h-5 text-accent" />
                <h3 className="text-lg font-semibold">Pro Plan</h3>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Signals Today</span>
                  <span className="font-medium">8 / Unlimited</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Auto Execution</span>
                  <span className="text-success font-medium">✓ Enabled</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Strategy Optimization</span>
                  <span className="text-success font-medium">✓ Active</span>
                </div>
                
                <button className="w-full btn-secondary mt-4">
                  Manage Subscription
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
