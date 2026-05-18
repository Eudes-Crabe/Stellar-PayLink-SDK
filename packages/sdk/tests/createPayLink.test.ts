import { createPayLink } from '../src/createPayLink';
import { buildAsset } from '../src/utils';
import { USDC_ISSUER_TESTNET } from '../src/constants';

const VALID_RECIPIENT =
  'GDQP2KPQGKIHYJGXNUIYOMHARUARCA7DJT5FO2FFOOKY3B2WSQHG4W37';

describe('createPayLink', () => {
  it('generates a payment link for XLM', () => {
    const { paymentRequest, url } = createPayLink({
      recipient: VALID_RECIPIENT,
      amount: '10.5',
      asset: buildAsset('XLM'),
      memo: 'coffee',
      description: 'For the coffee',
    });

    expect(paymentRequest.recipient).toBe(VALID_RECIPIENT);
    expect(paymentRequest.amount).toBe('10.5');
    expect(paymentRequest.asset.code).toBe('XLM');
    expect(paymentRequest.status).toBe('pending');
    expect(url).toContain('/pay/');
    expect(url).toContain('recipient=');
    expect(url).toContain('amount=10.5');
  });

  it('generates a payment link for USDC', () => {
    const { paymentRequest, url } = createPayLink({
      recipient: VALID_RECIPIENT,
      amount: '50',
      asset: buildAsset('USDC', USDC_ISSUER_TESTNET),
    });

    expect(paymentRequest.asset.code).toBe('USDC');
    expect(paymentRequest.asset.issuer).toBe(USDC_ISSUER_TESTNET);
    expect(url).toContain('asset=USDC');
    expect(url).toContain('issuer=');
  });

  it('defaults asset to XLM when not provided', () => {
    const { paymentRequest } = createPayLink({
      recipient: VALID_RECIPIENT,
      amount: '5',
    });
    expect(paymentRequest.asset.code).toBe('XLM');
  });

  it('includes optional successUrl and cancelUrl', () => {
    const { url } = createPayLink({
      recipient: VALID_RECIPIENT,
      amount: '100',
      successUrl: 'https://example.com/success',
      cancelUrl: 'https://example.com/cancel',
    });
    expect(url).toContain('success=');
    expect(url).toContain('cancel=');
  });

  it('includes expiry in the URL', () => {
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000);
    const { url } = createPayLink({
      recipient: VALID_RECIPIENT,
      amount: '1',
      expiresAt,
    });
    expect(url).toContain('expires=');
  });

  it('throws for invalid recipient address', () => {
    expect(() =>
      createPayLink({ recipient: 'INVALID', amount: '10' })
    ).toThrow('Invalid Stellar wallet address');
  });

  it('throws for missing recipient', () => {
    expect(() => createPayLink({ recipient: '', amount: '10' })).toThrow(
      'Recipient wallet address is required'
    );
  });

  it('throws for invalid amount', () => {
    expect(() =>
      createPayLink({ recipient: VALID_RECIPIENT, amount: '-5' })
    ).toThrow('Invalid amount');
  });

  it('throws for zero amount', () => {
    expect(() =>
      createPayLink({ recipient: VALID_RECIPIENT, amount: '0' })
    ).toThrow('Invalid amount');
  });

  it('throws for expired payment link', () => {
    const pastDate = new Date(Date.now() - 1000);
    expect(() =>
      createPayLink({
        recipient: VALID_RECIPIENT,
        amount: '10',
        expiresAt: pastDate,
      })
    ).toThrow('Payment link has expired');
  });

  it('throws for memo exceeding 28 characters', () => {
    expect(() =>
      createPayLink({
        recipient: VALID_RECIPIENT,
        amount: '10',
        memo: 'this memo is way too long for stellar',
      })
    ).toThrow('Memo must be 28 characters or fewer');
  });

  it('uses custom base URL', () => {
    const { url } = createPayLink(
      { recipient: VALID_RECIPIENT, amount: '5' },
      'https://my-custom-domain.com'
    );
    expect(url.startsWith('https://my-custom-domain.com/pay/')).toBe(true);
  });

  it('uses provided invoiceId as payment id', () => {
    const { paymentRequest } = createPayLink({
      recipient: VALID_RECIPIENT,
      amount: '10',
      invoiceId: 'my-invoice-123',
    });
    expect(paymentRequest.id).toBe('my-invoice-123');
  });
});
