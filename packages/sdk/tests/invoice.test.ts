import { createInvoice } from '../src/invoice';
import { USDC_ISSUER_TESTNET } from '../src/constants';

const VALID_RECIPIENT =
  'GDQP2KPQGKIHYJGXNUIYOMHARUARCA7DJT5FO2FFOOKY3B2WSQHG4W37';

describe('createInvoice', () => {
  it('creates an invoice with a payment request', () => {
    const { invoice, url } = createInvoice({
      title: 'Design Services',
      description: 'Logo redesign for Q1',
      recipient: VALID_RECIPIENT,
      amount: '500',
      assetCode: 'XLM',
    });

    expect(invoice.title).toBe('Design Services');
    expect(invoice.recipient).toBe(VALID_RECIPIENT);
    expect(invoice.amount).toBe('500');
    expect(invoice.status).toBe('pending');
    expect(invoice.paymentRequest).toBeDefined();
    expect(invoice.id).toBe(invoice.paymentRequest.id);
    expect(url).toContain('/pay/');
  });

  it('creates a USDC invoice', () => {
    const { invoice } = createInvoice({
      title: 'Consulting Fee',
      recipient: VALID_RECIPIENT,
      amount: '1000',
      assetCode: 'USDC',
      assetIssuer: USDC_ISSUER_TESTNET,
    });

    expect(invoice.asset.code).toBe('USDC');
    expect(invoice.asset.issuer).toBe(USDC_ISSUER_TESTNET);
  });

  it('stores customer info in metadata', () => {
    const { invoice } = createInvoice({
      title: 'Invoice #001',
      recipient: VALID_RECIPIENT,
      amount: '200',
      customerName: 'Alice',
      customerEmail: 'alice@example.com',
    });

    expect(invoice.customerName).toBe('Alice');
    expect(invoice.customerEmail).toBe('alice@example.com');
    expect(invoice.paymentRequest.metadata?.customerName).toBe('Alice');
    expect(invoice.paymentRequest.metadata?.customerEmail).toBe('alice@example.com');
  });

  it('uses due date as expiry on the payment request', () => {
    const dueDate = new Date(Date.now() + 7 * 24 * 3600 * 1000);
    const { invoice } = createInvoice({
      title: 'Web Dev Invoice',
      recipient: VALID_RECIPIENT,
      amount: '750',
      dueDate,
    });

    expect(invoice.dueDate?.toISOString()).toBe(dueDate.toISOString());
    expect(invoice.paymentRequest.expiresAt?.toISOString()).toBe(
      dueDate.toISOString()
    );
  });

  it('auto-truncates title to 28 chars for memo when no memo provided', () => {
    const longTitle = 'This is a very long invoice title that exceeds limits';
    const { invoice } = createInvoice({
      title: longTitle,
      recipient: VALID_RECIPIENT,
      amount: '100',
    });
    expect(invoice.memo!.length).toBeLessThanOrEqual(28);
  });

  it('throws for invalid recipient', () => {
    expect(() =>
      createInvoice({
        title: 'Bad Invoice',
        recipient: 'NOT_VALID',
        amount: '100',
      })
    ).toThrow();
  });
});
