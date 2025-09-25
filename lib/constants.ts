export const SUBSCRIPTION_TIERS = {
  free: {
    name: 'Free',
    price: 0,
    signalsPerDay: 3,
    autoExecution: false,
    strategyOptimization: false,
    features: ['Basic signals', 'Manual execution', 'Community support'],
  },
  basic: {
    name: 'Basic',
    price: 19,
    signalsPerDay: 10,
    autoExecution: true,
    strategyOptimization: false,
    features: ['More signals', 'Auto execution', 'Email support', 'Basic analytics'],
  },
  pro: {
    name: 'Pro',
    price: 49,
    signalsPerDay: -1, // unlimited
    autoExecution: true,
    strategyOptimization: true,
    features: ['Unlimited signals', 'Full automation', 'Strategy optimization', 'Priority support', 'Advanced analytics'],
  },
};

export const TRADING_PAIRS = [
  'BTC/USDT',
  'ETH/USDT',
  'BNB/USDT',
  'ADA/USDT',
  'SOL/USDT',
  'DOT/USDT',
  'MATIC/USDT',
  'LINK/USDT',
  'UNI/USDT',
  'AAVE/USDT',
];

export const RISK_LEVELS = {
  low: {
    name: 'Conservative',
    maxRiskPerTrade: 0.02, // 2%
    stopLossRange: [0.03, 0.05], // 3-5%
    takeProfitRange: [0.06, 0.10], // 6-10%
  },
  medium: {
    name: 'Moderate',
    maxRiskPerTrade: 0.05, // 5%
    stopLossRange: [0.05, 0.08], // 5-8%
    takeProfitRange: [0.10, 0.15], // 10-15%
  },
  high: {
    name: 'Aggressive',
    maxRiskPerTrade: 0.10, // 10%
    stopLossRange: [0.08, 0.12], // 8-12%
    takeProfitRange: [0.15, 0.25], // 15-25%
  },
};

export const STRATEGIES = [
  {
    id: 'momentum',
    name: 'Momentum Trading',
    description: 'Follows strong price movements with high volume',
    riskLevel: 'medium' as const,
    winRate: 68,
    avgReturn: 12.5,
  },
  {
    id: 'mean_reversion',
    name: 'Mean Reversion',
    description: 'Identifies oversold/overbought conditions',
    riskLevel: 'low' as const,
    winRate: 72,
    avgReturn: 8.3,
  },
  {
    id: 'breakout',
    name: 'Breakout Strategy',
    description: 'Trades on key support/resistance breaks',
    riskLevel: 'high' as const,
    winRate: 58,
    avgReturn: 18.7,
  },
  {
    id: 'scalping',
    name: 'AI Scalping',
    description: 'High-frequency micro-movements',
    riskLevel: 'medium' as const,
    winRate: 75,
    avgReturn: 6.2,
  },
];
