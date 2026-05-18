'use client';

import { USDC_ISSUER_TESTNET } from '@stellar-paylink/sdk';

export interface AssetSelection {
  code: string;
  issuer?: string;
  label: string;
}

export const ASSETS: AssetSelection[] = [
  { code: 'XLM', label: 'XLM — Stellar Lumens' },
  { code: 'USDC', issuer: USDC_ISSUER_TESTNET, label: 'USDC — USD Coin (Testnet)' },
];

interface AssetSelectorProps {
  value: string;
  onChange: (asset: AssetSelection) => void;
}

export function AssetSelector({ value, onChange }: AssetSelectorProps) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {ASSETS.map((asset) => (
        <button
          key={asset.code}
          type="button"
          onClick={() => onChange(asset)}
          className={`flex flex-col items-start p-3 rounded-xl border transition-all duration-200 text-left ${
            value === asset.code
              ? 'bg-brand-primary/10 border-brand-primary/60 text-text-primary'
              : 'bg-bg-secondary border-white/10 text-text-secondary hover:border-white/20'
          }`}
        >
          <span className="font-semibold text-sm">{asset.code}</span>
          <span className="text-xs text-text-muted mt-0.5">
            {asset.code === 'XLM' ? 'Native' : 'Testnet'}
          </span>
        </button>
      ))}
    </div>
  );
}
