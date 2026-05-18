# Security Policy

## Supported Versions

| Version | Supported |
|---------|-----------|
| 0.1.x   | ✅ Yes    |

---

## Reporting a Vulnerability

Please **do not** open a public GitHub issue for security vulnerabilities.

Instead, report them privately by emailing the maintainers or using [GitHub Security Advisories](https://github.com/stellar-paylink/stellar-paylink-sdk/security/advisories).

Include:
- A clear description of the vulnerability
- Steps to reproduce
- Potential impact

We will respond within 72 hours and publish a fix as quickly as possible.

---

## Security notes

### Private keys

This SDK **never** handles private keys. All transaction signing is done by the user's own wallet extension (Freighter). The SDK only builds and serializes unsigned transaction XDR, which is then passed to Freighter for signing.

### Payment link URLs

Payment links encode recipient, amount, asset, and metadata in URL query parameters. They are not encrypted. Do not include sensitive personal information in payment link metadata. URLs are safe to share publicly.

### Client-side validation

The SDK validates payment requests client-side, but these checks are for UX only. Backend implementations should always re-validate payment amounts and statuses by querying Horizon directly — never trust client-reported payment status.

### Testnet vs mainnet

The default network is `testnet`. Switching to mainnet requires an explicit environment variable change (`NEXT_PUBLIC_STELLAR_NETWORK=mainnet`). This is intentional to prevent accidental mainnet transactions during development.

### Dependency security

Run `npm audit` regularly. Critical dependencies:
- `stellar-sdk` — official Stellar SDK, maintained by the Stellar Development Foundation
- `next` — Next.js by Vercel

---

## Known limitations

- Payment links can be shared publicly and paid by anyone — there is no payer authentication
- Expired links can still be opened but payment will be blocked client-side
- Custom asset support requires manual trustline setup by the payer
