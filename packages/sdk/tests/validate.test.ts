import {
  validateRecipient,
  validateAmount,
  validateAsset,
  validateMemo,
  validateExpiry,
  validatePaymentUrl,
  validatePaymentRequest,
} from '../src/validate';
import { buildAsset, generateId } from '../src/utils';
import { PaymentRequest } from '../src/types';
import { USDC_ISSUER_TESTNET } from '../src/constants';

const VALID_RECIPIENT =
  'GDQP2KPQGKIHYJGXNUIYOMHARUARCA7DJT5FO2FFOOKY3B2WSQHG4W37';

const makeRequest = (overrides: Partial<PaymentRequest> = {}): PaymentRequest => ({
  id: generateId(),
  recipient: VALID_RECIPIENT,
  amount: '10',
  asset: buildAsset('XLM'),
  status: 'pending',
  createdAt: new Date(),
  ...overrides,
});

// ─── validateRecipient ────────────────────────────────────────────────────────

describe('validateRecipient', () => {
  it('accepts a valid G-address', () => {
    expect(validateRecipient(VALID_RECIPIENT).valid).toBe(true);
  });

  it('rejects an empty string', () => {
    const result = validateRecipient('');
    expect(result.valid).toBe(false);
    expect(result.errors[0]).toMatch(/required/i);
  });

  it('rejects an address that does not start with G', () => {
    const result = validateRecipient('XAHJJJKMOKYE4RVPZEWZTKH5FVI4PA3VL7GK2LFNUBSGBV7MKJHBSBE');
    expect(result.valid).toBe(false);
  });

  it('rejects a short address', () => {
    expect(validateRecipient('GABC').valid).toBe(false);
  });

  it('rejects an address with invalid characters', () => {
    const bad = 'G' + '0'.repeat(55);
    expect(validateRecipient(bad).valid).toBe(false);
  });
});

// ─── validateAmount ───────────────────────────────────────────────────────────

describe('validateAmount', () => {
  it('accepts a valid amount', () => {
    expect(validateAmount('100').valid).toBe(true);
    expect(validateAmount('0.0000001').valid).toBe(true);
    expect(validateAmount('9999999').valid).toBe(true);
  });

  it('rejects zero', () => {
    expect(validateAmount('0').valid).toBe(false);
  });

  it('rejects negative numbers', () => {
    expect(validateAmount('-1').valid).toBe(false);
  });

  it('rejects empty string', () => {
    expect(validateAmount('').valid).toBe(false);
  });

  it('rejects non-numeric strings', () => {
    expect(validateAmount('abc').valid).toBe(false);
  });

  it('rejects amounts with more than 7 decimal places', () => {
    expect(validateAmount('0.00000001').valid).toBe(false);
  });

  it('accepts amounts with exactly 7 decimal places', () => {
    expect(validateAmount('1.1234567').valid).toBe(true);
  });
});

// ─── validateAsset ────────────────────────────────────────────────────────────

describe('validateAsset', () => {
  it('accepts XLM without issuer', () => {
    expect(validateAsset(buildAsset('XLM')).valid).toBe(true);
  });

  it('accepts USDC with issuer', () => {
    expect(validateAsset(buildAsset('USDC', USDC_ISSUER_TESTNET)).valid).toBe(true);
  });

  it('rejects USDC without issuer', () => {
    const result = validateAsset({ type: 'USDC', code: 'USDC' });
    expect(result.valid).toBe(false);
    expect(result.errors[0]).toMatch(/issuer/i);
  });

  it('rejects custom asset without issuer', () => {
    const result = validateAsset({ type: 'custom', code: 'MYTOKEN' });
    expect(result.valid).toBe(false);
  });
});

// ─── validateMemo ─────────────────────────────────────────────────────────────

describe('validateMemo', () => {
  it('accepts memo within 28 chars', () => {
    expect(validateMemo('short memo').valid).toBe(true);
  });

  it('accepts exactly 28 char memo', () => {
    expect(validateMemo('a'.repeat(28)).valid).toBe(true);
  });

  it('rejects memo longer than 28 chars', () => {
    const result = validateMemo('a'.repeat(29));
    expect(result.valid).toBe(false);
    expect(result.errors[0]).toMatch(/28/);
  });

  it('accepts undefined memo', () => {
    expect(validateMemo(undefined).valid).toBe(true);
  });
});

// ─── validateExpiry ───────────────────────────────────────────────────────────

describe('validateExpiry', () => {
  it('accepts a future date', () => {
    const future = new Date(Date.now() + 3600 * 1000);
    expect(validateExpiry(future).valid).toBe(true);
  });

  it('rejects a past date', () => {
    const past = new Date(Date.now() - 1000);
    const result = validateExpiry(past);
    expect(result.valid).toBe(false);
    expect(result.errors[0]).toMatch(/expired/i);
  });

  it('accepts undefined (no expiry)', () => {
    expect(validateExpiry(undefined).valid).toBe(true);
  });
});

// ─── validatePaymentUrl ───────────────────────────────────────────────────────

describe('validatePaymentUrl', () => {
  it('accepts a valid URL with required params', () => {
    const url = `https://stellarpaylink.app/pay/abc?recipient=${VALID_RECIPIENT}&amount=10`;
    expect(validatePaymentUrl(url).valid).toBe(true);
  });

  it('rejects a URL missing recipient', () => {
    const result = validatePaymentUrl('https://stellarpaylink.app/pay/abc?amount=10');
    expect(result.valid).toBe(false);
  });

  it('rejects a URL missing amount', () => {
    const result = validatePaymentUrl(`https://stellarpaylink.app/pay/abc?recipient=${VALID_RECIPIENT}`);
    expect(result.valid).toBe(false);
  });

  it('rejects a completely invalid URL', () => {
    expect(validatePaymentUrl('not-a-url').valid).toBe(false);
  });
});

// ─── validatePaymentRequest ───────────────────────────────────────────────────

describe('validatePaymentRequest', () => {
  it('validates a complete, correct request', () => {
    expect(validatePaymentRequest(makeRequest()).valid).toBe(true);
  });

  it('fails if recipient is invalid', () => {
    const result = validatePaymentRequest(makeRequest({ recipient: 'BAD' }));
    expect(result.valid).toBe(false);
  });

  it('fails if amount is invalid', () => {
    const result = validatePaymentRequest(makeRequest({ amount: '0' }));
    expect(result.valid).toBe(false);
  });

  it('fails if the link is expired', () => {
    const result = validatePaymentRequest(
      makeRequest({ expiresAt: new Date(Date.now() - 1000) })
    );
    expect(result.valid).toBe(false);
  });

  it('accumulates multiple errors', () => {
    const result = validatePaymentRequest(
      makeRequest({ recipient: 'BAD', amount: '0' })
    );
    expect(result.errors.length).toBeGreaterThanOrEqual(2);
  });
});
