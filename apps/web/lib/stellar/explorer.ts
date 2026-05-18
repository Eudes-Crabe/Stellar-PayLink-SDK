import { STELLAR_EXPLORER_BASE } from './config';

export function getExplorerLink(txHash: string): string {
  return `${STELLAR_EXPLORER_BASE}/${txHash}`;
}

export function getAccountExplorerLink(address: string): string {
  const base = STELLAR_EXPLORER_BASE.replace('/tx', '/account');
  return `${base}/${address}`;
}
