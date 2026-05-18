import Link from 'next/link';
import { Zap } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-bg-secondary mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-brand flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-heading font-bold text-text-primary text-sm">
              Stellar PayLink SDK
            </span>
          </div>

          <p className="text-text-muted text-sm">
            Open-source Stellar payment infrastructure. MIT License.
          </p>

          <div className="flex items-center gap-6 text-sm text-text-muted">
            <Link href="/create" className="hover:text-text-primary transition-colors">
              Create Link
            </Link>
            <Link href="/invoice" className="hover:text-text-primary transition-colors">
              Invoice
            </Link>
            <Link
              href="https://github.com/stellar-paylink/stellar-paylink-sdk"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-text-primary transition-colors"
            >
              GitHub
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
