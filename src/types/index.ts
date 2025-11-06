
/**
 * Global Type Definitions
 */

export interface TradingPair {
  symbol: string;
  base: string;
  quote: string;
  price: number;
  change24h: number;
  volume24h: number;
}

export interface Watchlist {
  id: string;
  userId: string;
  name: string;
  pairs: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Signal {
  id: string;
  symbol: string;
  type: 'BUY' | 'SELL';
  strategy: string;
  confidence: number;
  price: number;
  timestamp: Date;
  status: 'ACTIVE' | 'EXECUTED' | 'EXPIRED';
}

export interface Strategy {
  id: string;
  name: string;
  description: string;
  parameters: Record<string, any>;
  enabled: boolean;
}

export type TimeFrame = '1m' | '5m' | '15m' | '1h' | '4h' | '1d' | '1w';
