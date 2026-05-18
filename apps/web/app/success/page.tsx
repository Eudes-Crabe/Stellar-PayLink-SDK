'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, ExternalLink, Home, Plus } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { getExplorerLink } from '@/lib/stellar/explorer';

function SuccessContent() {
  const params = useSearchParams();

  const amount = params.get('amount') ?? '';
  const asset = params.get('asset') ?? 'XLM';
  const recipient = params.get('recipient') ?? '';
  const txHash = params.get('txHash') ?? '';
  const memo = params.get('memo') ?? '';

  const explorerLink = txHash ? getExplorerLink(txHash) : null;

  return (
    <main className="flex-1 flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full space-y-5 animate-fade-in">
        {/* Success hero */}
        <div className="card text-center py-12 glow-primary">
          <div className="w-16 h-16 rounded-full bg-status-success/20 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-status-success" />
          </div>
          <h1 className="font-heading font-bold text-2xl text-text-primary mb-2">
            Payment Complete
          </h1>
          {amount && (
            <p className="text-text-secondary">
              You sent{' '}
              <span className="font-bold text-text-primary">
                {amount} {asset}
              </span>{' '}
              successfully.
            </p>
          )}
        </div>

        {/* Transaction details */}
        <div className="card space-y-3">
          <h2 className="font-heading font-semibold text-text-primary text-sm">
            Transaction Details
          </h2>
          {amount && (
            <DetailRow label="Amount" value={`${amount} ${asset}`} />
          )}
          {recipient && (
            <DetailRow
              label="Recipient"
              value={`${recipient.slice(0, 10)}...${recipient.slice(-8)}`}
              mono
            />
          )}
          {asset && <DetailRow label="Asset" value={asset} />}
          {memo && <DetailRow label="Memo" value={memo} />}
          {txHash && (
            <DetailRow
              label="Tx Hash"
              value={`${txHash.slice(0, 12)}...${txHash.slice(-8)}`}
              mono
            />
          )}
        </div>

        {/* Explorer link */}
        {explorerLink && (
          <a
            href={explorerLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-accent flex items-center justify-center gap-2 w-full"
          >
            <ExternalLink className="w-4 h-4" />
            View on Stellar Expert
          </a>
        )}

        {/* Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Link
            href="/"
            className="btn-secondary flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            Home
          </Link>
          <Link
            href="/create"
            className="btn-primary flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            New Link
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function SuccessPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Suspense fallback={<div className="flex-1" />}>
        <SuccessContent />
      </Suspense>
      <Footer />
    </div>
  );
}

function DetailRow({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
      <span className="text-text-muted text-sm">{label}</span>
      <span
        className={`text-text-primary text-sm ${mono ? 'font-mono text-xs' : 'font-medium'}`}
      >
        {value}
      </span>
    </div>
  );
}
