# @stellar-paylink/sdk

Core TypeScript SDK for generating and parsing Stellar payment links and invoices.

Think of it as **Stripe Payment Links, but open-source for Stellar.**

---

## Installation

```bash
npm install @stellar-paylink/sdk
```

---

## Quick Start

### Generate a Payment Link

```typescript
import { createPayLink } from '@stellar-paylink/sdk';

const { paymentRequest, url } = createPayLink({
  recipient: 'GDQP2KPQGKIHYJGXNUIYOMHARUARCA7DJT5FO2FFOOKY3B2WSQHG4W37',
  amount: '50',
  memo: 'invoice-001',
  description: 'Freelance design work',
});

console.log(url);
// https://stellarpaylink.app/pay/abc123?recipient=GD...&amount=50&asset=XLM&memo=invoice-001
```

### Generate a USDC Payment Link

```typescript
import { createPayLink, buildAsset, USDC_ISSUER_TESTNET } from '@stellar-paylink/sdk';

const { url } = createPayLink({
  recipient: 'GDQP2KPQGKIHYJGXNUIYOMHARUARCA7DJT5FO2FFOOKY3B2WSQHG4W37',
  amount: '100',
  asset: buildAsset('USDC', USDC_ISSUER_TESTNET),
  description: 'USDC payment for services',
  expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
});
```

### Create an Invoice

```typescript
import { createInvoice } from '@stellar-paylink/sdk';

const { invoice, url } = createInvoice({
  title: 'Website Redesign — Q2 2025',
  description: 'Full redesign of landing page and dashboard',
  recipient: 'GDQP2KPQGKIHYJGXNUIYOMHARUARCA7DJT5FO2FFOOKY3B2WSQHG4W37',
  customerName: 'Alice Chen',
  customerEmail: 'alice@example.com',
  amount: '1500',
  assetCode: 'XLM',
  dueDate: new Date('2025-07-01'),
});

console.log(invoice.id);    // unique invoice ID
console.log(url);           // shareable payment link
```

### Parse a Payment Link

```typescript
import { parsePayLink } from '@stellar-paylink/sdk';

const result = parsePayLink('https://stellarpaylink.app/pay/abc123?recipient=GD...&amount=50&asset=XLM');

if (result.valid) {
  const { recipient, amount, asset, memo, expiresAt } = result.paymentRequest!;
  console.log(`Pay ${amount} ${asset.code} to ${recipient}`);
} else {
  console.error('Invalid link:', result.errors);
}
```

### Validate a Payment Request

```typescript
import { validatePaymentRequest, buildAsset, generateId } from '@stellar-paylink/sdk';

const result = validatePaymentRequest({
  id: generateId(),
  recipient: 'GDQP2KPQGKIHYJGXNUIYOMHARUARCA7DJT5FO2FFOOKY3B2WSQHG4W37',
  amount: '25',
  asset: buildAsset('XLM'),
  status: 'pending',
  createdAt: new Date(),
});

if (!result.valid) {
  console.error(result.errors);
}
```

### Format a Payment Amount

```typescript
import { formatPaymentAmount, buildAsset } from '@stellar-paylink/sdk';

console.log(formatPaymentAmount('1500.5', buildAsset('XLM')));
// "1,500.5 XLM"
```

---

## API Reference

### `createPayLink(options, baseUrl?): CreatePayLinkResult`

Generates a shareable payment link URL and a `PaymentRequest` object.

**Options:**

| Field         | Type      | Required | Description                              |
|---------------|-----------|----------|------------------------------------------|
| `recipient`   | `string`  | ✅       | Stellar wallet address (G...)            |
| `amount`      | `string`  | ✅       | Payment amount (up to 7 decimal places)  |
| `asset`       | `Asset`   |          | Default: XLM                             |
| `memo`        | `string`  |          | Max 28 characters                        |
| `description` | `string`  |          | Human-readable description               |
| `invoiceId`   | `string`  |          | Custom ID; auto-generated if not set     |
| `expiresAt`   | `Date`    |          | Payment link expiry date                 |
| `successUrl`  | `string`  |          | Redirect URL after successful payment    |
| `cancelUrl`   | `string`  |          | Redirect URL after cancelled payment     |
| `metadata`    | `Record<string, string>` |  | Arbitrary key-value metadata |

---

### `parsePayLink(url): ParsedPayLink`

Parses a Stellar PayLink URL and validates all fields.

Returns `{ valid, errors, paymentRequest }`.

---

### `createInvoice(options, baseUrl?): CreateInvoiceResult`

Creates a structured `Invoice` with an embedded `PaymentRequest` and URL.

---

### `validatePaymentRequest(request): ValidationResult`

Validates a `PaymentRequest` object. Returns `{ valid, errors }`.

---

### `buildAsset(code, issuer?): Asset`

Helper to build an `Asset` object.

```typescript
buildAsset('XLM')
buildAsset('USDC', USDC_ISSUER_TESTNET)
buildAsset('MYTOKEN', 'GABCISSUER...')
```

---

### `formatPaymentAmount(amount, asset): string`

Formats an amount with locale-aware thousands separators and asset code.

---

### `isPaymentExpired(expiresAt?): boolean`

Returns `true` if the payment link has passed its expiry date.

Exported as `isExpired` from the package.

---

## TypeScript Types

```typescript
import type {
  PaymentRequest,
  Invoice,
  Asset,
  AssetType,
  PaymentStatus,
  PayLinkOptions,
  TransactionResult,
  ParsedPayLink,
  ValidationResult,
} from '@stellar-paylink/sdk';
```

---

## Constants

```typescript
import {
  USDC_ISSUER_TESTNET,   // USDC issuer on Stellar testnet
  USDC_ISSUER_MAINNET,   // USDC issuer on Stellar mainnet
  MAX_MEMO_LENGTH,       // 28
  SUPPORTED_ASSET_CODES, // ['XLM', 'USDC']
} from '@stellar-paylink/sdk';
```

---

## Supported Assets

| Asset | Network   | Issuer Required |
|-------|-----------|-----------------|
| XLM   | Any       | No              |
| USDC  | Testnet   | Yes (`USDC_ISSUER_TESTNET`) |
| USDC  | Mainnet   | Yes (`USDC_ISSUER_MAINNET`) |
| Custom| Any       | Yes             |

---

## Running Tests

```bash
cd packages/sdk
npm test
```

---

## License

MIT — see [LICENSE](../../LICENSE)
