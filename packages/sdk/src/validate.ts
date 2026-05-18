import { MAX_MEMO_LENGTH } from './constants';
import { Asset, PaymentRequest, ValidationResult } from './types';
import {
  isExpired,
  isValidAmount,
  isValidMemo,
  isValidStellarAddress,
} from './utils';

export function validateRecipient(recipient: string): ValidationResult {
  const errors: string[] = [];
  if (!recipient || recipient.trim() === '') {
    errors.push('Recipient wallet address is required.');
  } else if (!isValidStellarAddress(recipient)) {
    errors.push(
      'Invalid Stellar wallet address. Address must start with G and be 56 characters.'
    );
  }
  return { valid: errors.length === 0, errors };
}

export function validateAmount(amount: string): ValidationResult {
  const errors: string[] = [];
  if (!amount || amount.trim() === '') {
    errors.push('Amount is required.');
  } else if (!isValidAmount(amount)) {
    errors.push(
      'Invalid amount. Must be a positive number with up to 7 decimal places.'
    );
  }
  return { valid: errors.length === 0, errors };
}

export function validateAsset(asset: Asset): ValidationResult {
  const errors: string[] = [];
  if (!asset || !asset.code) {
    errors.push('Asset is required.');
  } else if (asset.type !== 'XLM' && !asset.issuer) {
    errors.push(`Asset issuer is required for ${asset.code}.`);
  }
  return { valid: errors.length === 0, errors };
}

export function validateMemo(memo?: string): ValidationResult {
  const errors: string[] = [];
  if (memo !== undefined && !isValidMemo(memo, MAX_MEMO_LENGTH)) {
    errors.push(
      `Memo must be ${MAX_MEMO_LENGTH} characters or fewer. Received ${memo.length}.`
    );
  }
  return { valid: errors.length === 0, errors };
}

export function validateExpiry(expiresAt?: Date): ValidationResult {
  const errors: string[] = [];
  if (expiresAt && isExpired(expiresAt)) {
    errors.push('Payment link has expired.');
  }
  return { valid: errors.length === 0, errors };
}

export function validatePaymentUrl(url: string): ValidationResult {
  const errors: string[] = [];
  try {
    const parsed = new URL(url);
    if (!parsed.searchParams.has('recipient')) {
      errors.push('Payment URL is missing required "recipient" parameter.');
    }
    if (!parsed.searchParams.has('amount')) {
      errors.push('Payment URL is missing required "amount" parameter.');
    }
  } catch {
    errors.push('Invalid payment URL format.');
  }
  return { valid: errors.length === 0, errors };
}

export function validatePaymentRequest(
  request: PaymentRequest
): ValidationResult {
  const allErrors: string[] = [];

  const recipientResult = validateRecipient(request.recipient);
  const amountResult = validateAmount(request.amount);
  const assetResult = validateAsset(request.asset);
  const memoResult = validateMemo(request.memo);
  const expiryResult = validateExpiry(request.expiresAt);

  allErrors.push(
    ...recipientResult.errors,
    ...amountResult.errors,
    ...assetResult.errors,
    ...memoResult.errors,
    ...expiryResult.errors
  );

  return { valid: allErrors.length === 0, errors: allErrors };
}
