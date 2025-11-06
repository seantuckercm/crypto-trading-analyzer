
/**
 * Market Overview Component
 * 
 * Displays a summary of current market conditions
 */

'use client';

import { Card } from '@/components/ui/card';

export function MarketOverview() {
  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold mb-4">Market Overview</h2>
      <p className="text-muted-foreground">Market data will be displayed here</p>
    </Card>
  );
}
