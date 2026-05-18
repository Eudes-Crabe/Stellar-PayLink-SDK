# Contributing to Stellar PayLink SDK

Thank you for your interest in contributing! This project is designed to be modular and PR-friendly — each part can be worked on independently.

---

## Getting started

### 1. Fork and clone

```bash
git clone https://github.com/your-username/stellar-paylink-sdk
cd stellar-paylink-sdk
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment

```bash
cp .env.example apps/web/.env.local
```

### 4. Run the frontend

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Run SDK tests

```bash
cd packages/sdk
npm test
```

---

## Project structure

The repo is a monorepo with two workspaces:

| Workspace | Path | What to change |
|-----------|------|----------------|
| SDK | `packages/sdk/` | Core TypeScript SDK, types, validation |
| Frontend | `apps/web/` | Next.js pages, components, hooks |

Stellar integration lives in `apps/web/lib/stellar/`.

---

## How to pick an issue

1. Browse [open issues](https://github.com/stellar-paylink/stellar-paylink-sdk/issues)
2. Look for issues labelled **good first issue** if you're new to the project
3. Comment on the issue to let others know you're working on it
4. Open a PR when ready

---

## PR guidelines

- Keep PRs focused — one feature or fix per PR
- Write or update tests for any SDK changes
- Follow the existing code style (TypeScript strict mode)
- Add a clear description to your PR explaining what and why
- Reference the related issue with `Closes #123`

---

## SDK changes

When adding or changing SDK behaviour:

1. Edit `packages/sdk/src/`
2. Add or update tests in `packages/sdk/tests/`
3. Run `npm test` and ensure all tests pass
4. Update `packages/sdk/README.md` if the public API changes

---

## Frontend changes

When adding or changing frontend pages or components:

1. Edit `apps/web/app/` or `apps/web/components/`
2. Keep to the design system in `tailwind.config.ts` (colors, fonts, spacing)
3. Test on mobile viewport (the app must be responsive)

---

## Design system

All UI must follow the design tokens defined in `tailwind.config.ts`:

| Token | Value | Use for |
|-------|-------|---------|
| `bg-bg-primary` | `#050816` | Page backgrounds |
| `bg-bg-secondary` | `#080D1F` | Section backgrounds |
| `bg-bg-card` | `#0F172A` | Cards |
| `brand-primary` | `#6D5DFB` | Primary buttons, active states |
| `brand-accent` | `#00D1FF` | Accent highlights |
| `text-text-primary` | `#F8FAFC` | Main text |
| `text-text-secondary` | `#CBD5E1` | Body text |
| `text-text-muted` | `#94A3B8` | Labels, captions |
| `status-success` | `#22C55E` | Success states |
| `status-warning` | `#F59E0B` | Expiry warnings |
| `status-danger` | `#EF4444` | Errors |

---

## Commit style

```
feat: add QR code download button
fix: reject USDC payment without issuer
docs: update TESTNET_SETUP.md
test: add validateMemo edge cases
```

---

## Questions?

Open a [GitHub Discussion](https://github.com/stellar-paylink/stellar-paylink-sdk/discussions) or file an issue. All skill levels welcome.
