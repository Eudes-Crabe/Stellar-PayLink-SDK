'use client';

import { QRCodeSVG } from 'qrcode.react';

interface QRCodeDisplayProps {
  value: string;
  size?: number;
  caption?: string;
}

export function QRCodeDisplay({ value, size = 200, caption }: QRCodeDisplayProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="p-4 bg-white rounded-2xl glow-accent">
        <QRCodeSVG
          value={value}
          size={size}
          bgColor="#ffffff"
          fgColor="#050816"
          level="M"
          includeMargin={false}
        />
      </div>
      {caption && (
        <p className="text-text-muted text-xs text-center">{caption}</p>
      )}
    </div>
  );
}
