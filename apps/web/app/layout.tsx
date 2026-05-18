import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Stellar PayLink SDK',
  description:
    'Open-source Stellar payment links, invoices, QR codes, and checkout — like Stripe Payment Links for Stellar.',
  keywords: ['stellar', 'xlm', 'usdc', 'payments', 'payment links', 'invoices', 'web3'],
  authors: [{ name: 'Stellar PayLink SDK Contributors' }],
  openGraph: {
    title: 'Stellar PayLink SDK',
    description: 'Generate Stellar payment links, invoices, and QR codes in seconds.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-bg-primary antialiased">{children}</body>
    </html>
  );
}
