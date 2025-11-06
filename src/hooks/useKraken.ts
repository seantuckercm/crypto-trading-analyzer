
/**
 * Kraken API Hook
 * 
 * React hook for interacting with Kraken API
 */

'use client';

import { useState, useEffect } from 'react';
import { KrakenClient } from '@/lib/kraken/client';

export function useKraken() {
  const [client, setClient] = useState<KrakenClient | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const krakenClient = new KrakenClient();
    setClient(krakenClient);
    setLoading(false);
  }, []);

  return { client, loading };
}
