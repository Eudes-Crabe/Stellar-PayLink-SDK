'use client';

import { useState, useCallback } from 'react';
import {
  createPayLink,
  buildAsset,
  type PaymentRequest,
  type PayLinkOptions,
} from '@stellar-paylink/sdk';

export interface UsePaymentLinkResult {
  paymentRequest: PaymentRequest | null;
  url: string | null;
  loading: boolean;
  error: string | null;
  generate: (options: PayLinkOptions, baseUrl?: string) => void;
  reset: () => void;
}

export function usePaymentLink(): UsePaymentLinkResult {
  const [paymentRequest, setPaymentRequest] = useState<PaymentRequest | null>(null);
  const [url, setUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generate = useCallback(
    (options: PayLinkOptions, baseUrl?: string) => {
      setLoading(true);
      setError(null);
      setPaymentRequest(null);
      setUrl(null);

      try {
        const result = createPayLink(options, baseUrl);
        setPaymentRequest(result.paymentRequest);
        setUrl(result.url);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Failed to generate payment link'
        );
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const reset = useCallback(() => {
    setPaymentRequest(null);
    setUrl(null);
    setError(null);
    setLoading(false);
  }, []);

  return { paymentRequest, url, loading, error, generate, reset };
}
