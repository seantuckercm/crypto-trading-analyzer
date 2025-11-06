
/**
 * Kraken API Type Definitions
 */

export interface KrakenTicker {
  symbol: string;
  last: number;
  bid: number;
  ask: number;
  high: number;
  low: number;
  volume: number;
  timestamp: number;
}

export interface KrakenOHLCV {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface KrakenBalance {
  currency: string;
  free: number;
  used: number;
  total: number;
}
