# Payment Flow

This document describes the full end-to-end payment flow from link creation to confirmed transaction.

---

## Flow diagram

```
Creator                  SDK                    Payer                Stellar Network
  │                       │                       │                        │
  │ createPayLink(opts)   │                       │                        │
  │──────────────────────►│                       │                        │
  │  { url, request }     │                       │                        │
  │◄──────────────────────│                       │                        │
  │                       │                       │                        │
  │ Share url / QR code   │                       │                        │
  │──────────────────────────────────────────────►│                        │
  │                       │                       │                        │
  │                       │  parsePayLink(url)    │                        │
  │                       │◄──────────────────────│                        │
  │                       │  { paymentRequest }   │                        │
  │                       │──────────────────────►│                        │
  │                       │                       │                        │
  │                       │          connect wallet (Freighter)            │
  │                       │                       │                        │
  │                       │  sendXlmPayment(...)  │                        │
  │                       │◄──────────────────────│                        │
  │                       │  buildTransaction     │                        │
  │                       │──────────────────────►│                        │
  │                       │  signTransaction      │                        │
  │                       │◄──────────────────────│                        │
  │                       │  submitTransaction    │                        │
  │                       │──────────────────────────────────────────────►│
  │                       │                       │    txHash              │
  │                       │◄──────────────────────────────────────────────│
  │                       │  success + txHash     │                        │
  │                       │──────────────────────►│                        │
```

---

## Step-by-step

### 1. Payment link creation

The creator calls `createPayLink()` with:
- Their Stellar wallet address (recipient)
- Amount and asset (XLM, USDC, or custom)
- Optional memo, description, expiry, redirect URLs

The SDK validates all fields and returns:
- A `PaymentRequest` object
- A shareable URL like `/pay/{id}?recipient=...&amount=...&asset=...`

The creator shares the URL or QR code.

---

### 2. Checkout page load

The payer opens the payment URL. The checkout page (`/pay/[id]`) calls `parsePayLink(url)`:
- Decodes all URL parameters
- Validates the payment request
- Checks expiry

If invalid or expired, an appropriate error state is shown.

If valid, the payment details are displayed:
- Recipient address (truncated)
- Amount and asset
- Memo and description
- Expiry date (if set)

---

### 3. Wallet connection

The payer clicks "Connect Stellar Wallet". The `useWallet` hook calls `connectWallet()`:
- Checks if Freighter is installed
- Calls `freighter.isConnected()` and `freighter.getPublicKey()`
- Returns the wallet address and network

If Freighter is not installed, a link to freighter.app is shown.

---

### 4. Transaction building

When the payer clicks "Pay", the app calls `sendXlmPayment()` or `sendAssetPayment()`:

1. `buildPaymentTransaction()` loads the payer's account from Horizon, constructs a `TransactionBuilder` with:
   - A `payment` operation to the recipient
   - Memo (if provided)
   - 3-minute timeout
2. The XDR is passed to `signTransaction()` which calls `freighter.signTransaction()`
3. Freighter shows the user the transaction details and prompts to confirm

---

### 5. Transaction submission

After signing, `submitSignedTransaction()` sends the signed XDR to Horizon:
- Stellar processes it in ~5 seconds
- Returns the transaction hash on success
- Throws on failure (insufficient balance, bad destination, rejected by user)

---

### 6. Success state

On success:
- The transaction hash is shown
- A link to Stellar Expert explorer is generated via `getExplorerLink(txHash)`
- The checkout page transitions to the success state

---

## Error handling

| Error | Cause | Shown to user |
|-------|-------|---------------|
| `WalletNotInstalledError` | Freighter not installed | "Install Freighter" prompt |
| `WalletNotConnectedError` | Wallet not authorized | "Connect wallet" button |
| `WrongNetworkError` | Wallet on wrong network | "Switch to testnet" message |
| Horizon `op_no_destination` | Recipient account not funded | "Invalid recipient" |
| Horizon `op_underfunded` | Insufficient balance | "Insufficient balance" |
| User rejected | Payer dismissed Freighter | "Transaction cancelled" |
| Link expired | Past expiry date | "Payment link expired" |
| Invalid URL | Missing params | "Invalid payment link" |
