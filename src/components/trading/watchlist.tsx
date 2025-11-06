
/**
 * Watchlist Component
 * 
 * Displays and manages user's watchlist
 */

'use client';

import { Card } from '@/components/ui/card';

export function Watchlist() {
  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold mb-4">Watchlist</h2>
      <p className="text-muted-foreground">Watchlist will be displayed here</p>
    </Card>
  );
}
