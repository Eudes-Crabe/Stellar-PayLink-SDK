import { createPayLink } from '../src/createPayLink';
import { parsePayLink } from '../src/parsePayLink';
import { buildAsset } from '../src/utils';
import { USDC_ISSUER_TESTNET } from '../src/constants';

const VALID_RECIPIENT =
  'GDQP2KPQGKIHYJGXNUIYOMHARUARCA7DJT5FO2FFOOKY3B2WSQHG4W37';

describe('parsePayLink', () => {
  it('round-trips an XLM payment link', () => {
    const { url } = createPayLink({
      recipient: VALID_RECIPIENT,
      amount: '42',
      asset: buildAsset('XLM'),
      memo: 'test memo',
    });

    const result = parsePayLink(url);

    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
    expect(result.paymentRequest?.recipient).toBe(VALID_RECIPIENT);
    expect(result.paymentRequest?.amount).toBe('42');
    expect(result.paymentRequest?.asset.code).toBe('XLM');
    expect(result.paymentRequest?.memo).toBe('test memo');
  });

  it('round-trips a USDC payment link', () => {
    const { url } = createPayLink({
      recipient: VALID_RECIPIENT,
      amount: '100',
      asset: buildAsset('USDC', USDC_ISSUER_TESTNET),
    });

    const result = parsePayLink(url);

    expect(result.valid).toBe(true);
    expect(result.paymentRequest?.asset.code).toBe('USDC');
    expect(result.paymentRequest?.asset.issuer).toBe(USDC_ISSUER_TESTNET);
  });

  it('returns invalid for a completely bad URL', () => {
    const result = parsePayLink('not-a-url');
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
    expect(result.paymentRequest).toBeUndefined();
  });

  it('returns invalid when recipient param is missing', () => {
    const result = parsePayLink(
      'https://stellarpaylink.app/pay/abc?amount=10&asset=XLM'
    );
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes('recipient'))).toBe(true);
  });

  it('returns invalid when amount param is missing', () => {
    const result = parsePayLink(
      `https://stellarpaylink.app/pay/abc?recipient=${VALID_RECIPIENT}&asset=XLM`
    );
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes('amount'))).toBe(true);
  });

  it('returns invalid for expired link', () => {
    const past = new Date(Date.now() - 5000).toISOString();
    const url = `https://stellarpaylink.app/pay/abc?recipient=${VALID_RECIPIENT}&amount=10&asset=XLM&expires=${past}`;
    const result = parsePayLink(url);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes('expired'))).toBe(true);
  });

  it('parses metadata when present', () => {
    const meta = JSON.stringify({ orderId: '999' });
    const url = `https://stellarpaylink.app/pay/abc?recipient=${VALID_RECIPIENT}&amount=10&asset=XLM&meta=${encodeURIComponent(meta)}`;
    const result = parsePayLink(url);
    expect(result.valid).toBe(true);
    expect(result.paymentRequest?.metadata?.orderId).toBe('999');
  });

  it('parses description from desc param', () => {
    const { url } = createPayLink({
      recipient: VALID_RECIPIENT,
      amount: '5',
      description: 'Freelance payment',
    });
    const result = parsePayLink(url);
    expect(result.paymentRequest?.description).toBe('Freelance payment');
  });
});
