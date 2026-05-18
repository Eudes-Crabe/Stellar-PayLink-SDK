'use client';

import { useState, useCallback } from 'react';
import { getTransactionStatus } from '@/lib/stellar/transaction';
import { getExplorerLink } from '@/lib/stellar/explorer';

export interface PaymentStatusState {
  txHash: string | null;
  explorerLink: string | null;
  confirmed: boolean;
  checking: boolean;
  error: string | null;
}

export function usePaymentStatus() {
  const [txHash, setTxHashState] = useState<string | null>(null);
  const [explorerLink, setExplorerLink] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const setTxHash = useCallback((hash: string) => {
    setTxHashState(hash);
    setExplorerLink(getExplorerLink(hash));
  }, []);

  const checkStatus = useCallback(async (hash: string) => {
    setChecking(true);
    setError(null);
    try {
      const status = await getTransactionStatus(hash);
      setConfirmed(status.successful);
      if (!status.found) {
        setError('Transaction not yet found on network. It may still be processing.');
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to fetch transaction status.'
      );
    } finally {
      setChecking(false);
    }
  }, []);

  return {
    txHash,
    explorerLink,
    confirmed,
    checking,
    error,
    setTxHash,
    checkStatus,
  };
}
