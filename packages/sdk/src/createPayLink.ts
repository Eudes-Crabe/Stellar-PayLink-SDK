import { PayLinkOptions, PaymentRequest } from './types';
import { buildAsset, generateId } from './utils';
import {
  validateAmount,
  validateAsset,
  validateExpiry,
  validateMemo,
  validateRecipient,
} from './validate';

export interface CreatePayLinkResult {
  paymentRequest: PaymentRequest;
  url: string;
}

/**
 * Builds a PaymentRequest object and encodes it as a shareable URL.
 * Throws if required fields are invalid.
 */
export function createPayLink(
  options: PayLinkOptions,
  baseUrl: string = 'https://stellarpaylink.app'
): CreatePayLinkResult {
  const asset = options.asset ?? buildAsset('XLM');

  // Validate all inputs before building
  const recipientErrors = validateRecipient(options.recipient).errors;
  const amountErrors = validateAmount(options.amount).errors;
  const assetErrors = validateAsset(asset).errors;
  const memoErrors = validateMemo(options.memo).errors;
  const expiryErrors = validateExpiry(options.expiresAt).errors;

  const allErrors = [
    ...recipientErrors,
    ...amountErrors,
    ...assetErrors,
    ...memoErrors,
    ...expiryErrors,
  ];

  if (allErrors.length > 0) {
    throw new Error(`Invalid payment link options:\n${allErrors.join('\n')}`);
  }

  const paymentRequest: PaymentRequest = {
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

  const url = buildPayLinkUrl(paymentRequest, baseUrl);

  return { paymentRequest, url };
}

export function buildPayLinkUrl(
  req: PaymentRequest,
  baseUrl: string
): string {
  const params = new URLSearchParams();

  params.set('id', req.id);
  params.set('recipient', req.recipient);
  params.set('amount', req.amount);
  params.set('asset', req.asset.code);

  if (req.asset.issuer) params.set('issuer', req.asset.issuer);
  if (req.memo) params.set('memo', req.memo);
  if (req.description) params.set('desc', req.description);
  if (req.expiresAt) params.set('expires', req.expiresAt.toISOString());
  if (req.successUrl) params.set('success', req.successUrl);
  if (req.cancelUrl) params.set('cancel', req.cancelUrl);
  if (req.metadata) {
    params.set('meta', JSON.stringify(req.metadata));
  }

  const cleanBase = baseUrl.replace(/\/$/, '');
  return `${cleanBase}/pay/${req.id}?${params.toString()}`;
}
