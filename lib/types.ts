export interface User {
  userId: string;
  telegramId: string;
  subscriptionTier: 'free' | 'basic' | 'pro';
  exchangeApiKeys?: {
    exchange: string;
    apiKey: string;
    secretKey: string;
  }[];
  riskTolerance: 'low' | 'medium' | 'high';
  createdAt: Date;
}

export interface TradeSignal {
  signalId: string;
  timestamp: Date;
  symbol: string;
  direction: 'buy' | 'sell';
  confidenceScore: number;
  strategyUsed: string;
  entryPrice?: number;
  stopLoss?: number;
  takeProfit?: number;
  userId: string;
}

export interface TradeExecution {
  executionId: string;
  signalId: string;
  timestamp: Date;
  symbol: string;
  entryPrice: number;
  exitPrice?: number;
  status: 'pending' | 'active' | 'completed' | 'cancelled' | 'error';
  pnl?: number;
  stopLoss: number;
  takeProfit: number;
  userId: string;
}

export interface MarketData {
  symbol: string;
  price: number;
  change24h: number;
  volume24h: number;
  marketCap: number;
  lastUpdated: Date;
}

export interface TradingStrategy {
  id: string;
  name: string;
  description: string;
  riskLevel: 'low' | 'medium' | 'high';
  winRate: number;
  avgReturn: number;
}
