/**
 * Example: Generate Stellar payment links and invoices using the SDK.
 *
 * Run with:
 *   npx ts-node examples/generate-payment-link.ts
 */

import {
  createPayLink,
  createInvoice,
  parsePayLink,
  formatPaymentAmount,
  buildAsset,
  USDC_ISSUER_TESTNET,
  validatePaymentRequest,
  generateId,
} from '../src';

const RECIPIENT = 'GDQP2KPQGKIHYJGXNUIYOMHARUARCA7DJT5FO2FFOOKY3B2WSQHG4W37';

// ─── 1. Simple XLM Payment Link ───────────────────────────────────────────────

console.log('\n── 1. Simple XLM Payment Link ──────────────────────────────');

const { paymentRequest: xlmRequest, url: xlmUrl } = createPayLink({
  recipient: RECIPIENT,
  amount: '50',
  memo: 'coffee tip',
  description: 'Thank you for the coffee!',
});

console.log('ID:         ', xlmRequest.id);
console.log('Amount:     ', formatPaymentAmount(xlmRequest.amount, xlmRequest.asset));
console.log('URL:        ', xlmUrl);

// ─── 2. USDC Payment Link with Expiry ────────────────────────────────────────

console.log('\n── 2. USDC Payment Link with Expiry ────────────────────────');

const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

const { url: usdcUrl } = createPayLink({
  recipient: RECIPIENT,
  amount: '250',
  asset: buildAsset('USDC', USDC_ISSUER_TESTNET),
  description: 'Consulting fee — April 2025',
  expiresAt,
  successUrl: 'https://example.com/thanks',
  cancelUrl: 'https://example.com/cancelled',
});

console.log('Expires:    ', expiresAt.toISOString());
console.log('URL:        ', usdcUrl);

// ─── 3. Invoice Creation ──────────────────────────────────────────────────────

console.log('\n── 3. Invoice Creation ─────────────────────────────────────');

const { invoice, url: invoiceUrl } = createInvoice({
  title: 'Website Redesign — Q2 2025',
  description: 'Full frontend redesign including landing page and dashboard.',
  recipient: RECIPIENT,
  customerName: 'Alice Chen',
  customerEmail: 'alice@example.com',
  amount: '1500',
  assetCode: 'XLM',
  dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
  metadata: { project: 'acme-redesign', phase: '2' },
});

console.log('Invoice ID: ', invoice.id);
console.log('Title:      ', invoice.title);
console.log('Customer:   ', invoice.customerName);
console.log('Amount:     ', formatPaymentAmount(invoice.amount, invoice.asset));
console.log('Due:        ', invoice.dueDate?.toLocaleDateString());
console.log('URL:        ', invoiceUrl);

// ─── 4. Parse a Payment Link ──────────────────────────────────────────────────

console.log('\n── 4. Parse Payment Link ───────────────────────────────────');

const parsed = parsePayLink(xlmUrl);

if (parsed.valid && parsed.paymentRequest) {
  const { recipient, amount, asset, memo } = parsed.paymentRequest;
  console.log('Recipient:  ', recipient);
  console.log('Amount:     ', formatPaymentAmount(amount, asset));
  console.log('Memo:       ', memo ?? '(none)');
  console.log('Valid:      ', parsed.valid);
} else {
  console.error('Parse errors:', parsed.errors);
}

// ─── 5. Validate a Payment Request ────────────────────────────────────────────

console.log('\n── 5. Validation Examples ──────────────────────────────────');

const valid = validatePaymentRequest({
  id: generateId(),
  recipient: RECIPIENT,
  amount: '10',
  asset: buildAsset('XLM'),
  status: 'pending',
  createdAt: new Date(),
});
console.log('Valid request:', valid.valid);

const invalid = validatePaymentRequest({
  id: generateId(),
  recipient: 'BADADDRESS',
  amount: '0',
  asset: buildAsset('XLM'),
  status: 'pending',
  createdAt: new Date(),
});
console.log('Invalid request:', invalid.valid);
console.log('Errors:', invalid.errors);

console.log('\n✅ Done.\n');
