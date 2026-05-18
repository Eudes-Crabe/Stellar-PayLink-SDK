# SDK Reference

Full API reference for `@stellar-paylink/sdk`.

See also: [packages/sdk/README.md](../packages/sdk/README.md) for quick-start examples.

---

## createPayLink(options, baseUrl?)

Generates a shareable payment link URL and a `PaymentRequest` object.

Throws if any required field is invalid or the payment link is already expired.

**Parameters:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `recipient` | `string` | ✅ | Stellar wallet address (starts with `G`, 56 chars) |
| `amount` | `string` | ✅ | Payment amount (positive, max 7 decimal places) |
| `asset` | `Asset` | | Default: XLM. Use `buildAsset()` to create. |
| `memo` | `string` | | Max 28 characters. Included on the Stellar transaction. |
| `description` | `string` | | Human-readable description shown on checkout. |
| `invoiceId` | `string` | | Custom ID. Auto-generated if not provided. |
| `expiresAt` | `Date` | | Must be a future date. |
| `successUrl` | `string` | | Redirect after successful payment. |
| `cancelUrl` | `string` | | Redirect after cancelled payment. |
| `metadata` | `Record<string, string>` | | Arbitrary key-value data encoded in the URL. |

**Returns:** `{ paymentRequest: PaymentRequest, url: string }`

---

## parsePayLink(url)

Parses a Stellar PayLink URL and validates all parameters.

**Parameters:** `url: string`

**Returns:** `{ valid: boolean, errors: string[], paymentRequest?: PaymentRequest }`

- `valid: false` if any parameter is missing, invalid, or the link is expired
- `paymentRequest` is only set when `valid: true`

---

## createInvoice(options, baseUrl?)

Creates a structured `Invoice` with an embedded `PaymentRequest` and shareable URL.

**Parameters:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | `string` | ✅ | Invoice title |
| `description` | `string` | | Full description |
| `recipient` | `string` | ✅ | Stellar wallet address |
| `customerName` | `string` | | Customer name stored in metadata |
| `customerEmail` | `string` | | Customer email stored in metadata |
| `amount` | `string` | ✅ | Invoice amount |
| `assetCode` | `string` | | Default: `'XLM'` |
| `assetIssuer` | `string` | | Required for non-XLM assets |
| `memo` | `string` | | Auto-generated from title if omitted |
| `dueDate` | `Date` | | Used as payment link expiry |
| `metadata` | `Record<string, string>` | | Additional metadata |

**Returns:** `{ invoice: Invoice, url: string }`

---

## validatePaymentRequest(request)

Validates a complete `PaymentRequest`. Returns accumulated errors.

**Returns:** `{ valid: boolean, errors: string[] }`

---

## validateRecipient(address)

Validates a Stellar wallet address. Must start with `G` and be exactly 56 base32 characters.

---

## validateAmount(amount)

Validates a payment amount. Must be positive, non-zero, up to 7 decimal places.

---

## validateMemo(memo?)

Validates memo length. Max 28 characters (Stellar text memo limit).

---

## validateExpiry(expiresAt?)

Returns invalid if `expiresAt` is in the past.

---

## validatePaymentUrl(url)

Validates that a URL has the required `recipient` and `amount` query parameters.

---

## buildAsset(code, issuer?)

Creates an `Asset` object.

```typescript
buildAsset('XLM')                          // { type: 'XLM', code: 'XLM' }
buildAsset('USDC', USDC_ISSUER_TESTNET)   // { type: 'USDC', code: 'USDC', issuer: '...' }
buildAsset('TOKEN', 'GABCISSUER...')       // { type: 'custom', code: 'TOKEN', issuer: '...' }
```

---

## formatPaymentAmount(amount, asset)

Returns a human-readable string like `"1,500.50 XLM"`.

---

## isExpired(expiresAt?)

Returns `true` if `expiresAt` is in the past, `false` otherwise (including when `undefined`).

---

## generateId()

Generates a unique ID using timestamp + random suffix.

---

## Constants

```typescript
USDC_ISSUER_TESTNET  // USDC issuer address on Stellar testnet
USDC_ISSUER_MAINNET  // USDC issuer address on Stellar mainnet
MAX_MEMO_LENGTH      // 28
SUPPORTED_ASSET_CODES // ['XLM', 'USDC']
```

---

## Types

### PaymentRequest

```typescript
interface PaymentRequest {
  id: string;
  recipient: string;
  amount: string;
  asset: Asset;
  memo?: string;
  description?: string;
  status: PaymentStatus;
  createdAt: Date;
  expiresAt?: Date;
  successUrl?: string;
  cancelUrl?: string;
  metadata?: Record<string, string>;
}
```

### Invoice

```typescript
interface Invoice {
  id: string;
  title: string;
  description?: string;
  recipient: string;
  customerName?: string;
  customerEmail?: string;
  amount: string;
  asset: Asset;
  memo?: string;
  status: PaymentStatus;
  createdAt: Date;
  dueDate?: Date;
  paidAt?: Date;
  paymentRequest: PaymentRequest;
  metadata?: Record<string, string>;
}
```

### Asset

```typescript
interface Asset {
  type: 'XLM' | 'USDC' | 'custom';
  code: string;
  issuer?: string;
}
```

### PaymentStatus

```typescript
type PaymentStatus = 'pending' | 'completed' | 'failed' | 'expired' | 'cancelled';
```

### TransactionResult

```typescript
interface TransactionResult {
  success: boolean;
  transactionHash?: string;
  ledger?: number;
  timestamp?: Date;
  error?: string;
  errorCode?: string;
}
```
