import { PaymentRequest, PayLinkOptions } from './types';
import { buildAsset, generateId } from './utils';

/**
 * Constructs a raw PaymentRequest object from PayLinkOptions
 * without generating a URL. Useful for server-side storage.
 */
export function buildPaymentRequest(options: PayLinkOptions): PaymentRequest {
  const asset = options.asset ?? buildAsset('XLM');

  return {
    id: options.invoiceId ?? generateId(),
    recipient: options.recipient,
    amount: options.amount,
    asset,
    memo: options.memo,
    description: options.description,
    status: 'pending',
    createdAt: new Date(),
    expiresAt: options.expiresAt,
    successUrl: options.successUrl,
    cancelUrl: options.cancelUrl,
    metadata: options.metadata,
  };
}
