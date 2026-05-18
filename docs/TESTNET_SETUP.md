# Testnet Setup Guide

This guide walks you through setting up Stellar testnet accounts and sending your first test payment.

---

## Prerequisites

- Node.js 18+
- A browser with the [Freighter wallet extension](https://freighter.app) installed

---

## 1. Install Freighter

1. Visit [freighter.app](https://freighter.app)
2. Install the browser extension for Chrome, Firefox, or Brave
3. Create a new wallet or restore from seed phrase
4. In Freighter settings, switch to **Testnet**

---

## 2. Fund your testnet account

Testnet accounts need to be funded before they can transact. Use the Stellar Friendbot:

```bash
curl "https://friendbot.stellar.org?addr=YOUR_PUBLIC_KEY"
```

Or visit the Stellar Laboratory:
```
https://laboratory.stellar.org/#account-creator?network=test
```

You'll receive 10,000 testnet XLM.

---

## 3. Set up a second account (as payer)

For testing the full flow, create a second testnet account to act as the payer:

1. In Freighter, click "Add wallet" → "Generate new wallet"
2. Fund it via Friendbot
3. Switch between accounts to test sending and receiving

---

## 4. Configure the app

```bash
cp .env.example apps/web/.env.local
```

Edit `apps/web/.env.local`:

```
NEXT_PUBLIC_STELLAR_NETWORK=testnet
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 5. Run the app

```bash
npm run dev
```

---

## 6. Test the full payment flow

1. Open [http://localhost:3000/create](http://localhost:3000/create)
2. Paste your testnet wallet address as the recipient
3. Enter amount `10` and select XLM
4. Click "Generate Payment Link"
5. Copy the link or click "Preview Checkout"
6. On the checkout page, connect Freighter (switch to your **second** account first)
7. Click "Pay 10 XLM" — Freighter will prompt you to sign
8. Confirm — the transaction will be submitted to testnet
9. View the transaction hash on [Stellar Expert Testnet](https://stellar.expert/explorer/testnet)

---

## Useful testnet tools

| Tool | URL |
|------|-----|
| Stellar Expert (testnet) | https://stellar.expert/explorer/testnet |
| Horizon Testnet API | https://horizon-testnet.stellar.org |
| Stellar Laboratory | https://laboratory.stellar.org/#?network=test |
| Friendbot (faucet) | https://friendbot.stellar.org |

---

## Switching to mainnet

To use the mainnet:

1. In Freighter, switch to **Mainnet**
2. In `apps/web/.env.local`:
   ```
   NEXT_PUBLIC_STELLAR_NETWORK=mainnet
   ```
3. For USDC payments, use `USDC_ISSUER_MAINNET` from the SDK constants

**Warning:** Mainnet transactions use real funds. Test thoroughly on testnet first.
