// ─── Asset ────────────────────────────────────────────────────────────────────

export type AssetType = 'XLM' | 'USDC' | 'custom';

export interface Asset {
  type: AssetType;
  code: string;
  issuer?: string; // required for USDC and custom assets
}

// ─── Payment Status ────────────────────────────────────────────────────────────

export type PaymentStatus =
  | 'pending'
  | 'completed'
  | 'failed'
  | 'expired'
  | 'cancelled';

// ─── Pay Link Options ──────────────────────────────────────────────────────────

export interface PayLinkOptions {
  recipient: string;
  amount: string;
  asset?: Asset;
  memo?: string;
  description?: string;
  invoiceId?: string;
  expiresAt?: Date;
  successUrl?: string;
  cancelUrl?: string;
  metadata?: Record<string, string>;
}

// ─── Payment Request ───────────────────────────────────────────────────────────

export interface PaymentRequest {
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

// ─── Invoice ───────────────────────────────────────────────────────────────────

export interface Invoice {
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

// ─── Transaction Result ────────────────────────────────────────────────────────

export interface TransactionResult {
  success: boolean;
  transactionHash?: string;
  ledger?: number;
  timestamp?: Date;
  error?: string;
  errorCode?: string;
}

// ─── Parsed Pay Link ───────────────────────────────────────────────────────────

export interface ParsedPayLink {
  valid: boolean;
  errors: string[];
  paymentRequest?: PaymentRequest;
}

// ─── Validation Result ─────────────────────────────────────────────────────────

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}
