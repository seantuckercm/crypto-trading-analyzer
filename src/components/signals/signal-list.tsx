
/**
 * Signal List Component
 * 
 * Displays a list of trading signals
 */

'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function SignalList() {
  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold mb-4">Active Signals</h2>
      <p className="text-muted-foreground">Trading signals will be displayed here</p>
    </Card>
  );
}
