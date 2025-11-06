
/**
 * Base Trading Strategy Class
 * 
 * All custom strategies should extend this base class
 */

export interface StrategySignal {
  type: 'BUY' | 'SELL' | 'HOLD';
  confidence: number;
  timestamp: number;
  reason: string;
}

export abstract class BaseStrategy {
  abstract name: string;
  abstract description: string;

  /**
   * Analyze market data and generate trading signal
   */
  abstract analyze(data: any[]): Promise<StrategySignal>;

  /**
   * Validate strategy parameters
   */
  abstract validate(): boolean;
}

export default BaseStrategy;
