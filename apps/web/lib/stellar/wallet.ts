/**
 * Stellar wallet integration helpers.
 *
 * This module provides a thin adapter for Freighter (the most popular Stellar
 * browser wallet extension). It checks whether Freighter is installed, requests
 * access, and retrieves the connected public key.
 *
 * Freighter API reference: https://docs.freighter.app/docs/guide/usingFreighterBrowser
 */

export interface WalletInfo {
  address: string;
  network: string;
}

declare global {
  interface Window {
    freighter?: {
      isConnected: () => Promise<boolean>;
      getPublicKey: () => Promise<string>;
      getNetwork: () => Promise<string>;
      signTransaction: (
        xdr: string,
        opts?: { network?: string; networkPassphrase?: string }
      ) => Promise<string>;
    };
  }
}

export class WalletNotInstalledError extends Error {
  constructor() {
    super(
      'Freighter wallet extension is not installed. Please install it from https://freighter.app to continue.'
    );
    this.name = 'WalletNotInstalledError';
  }
}

export class WalletNotConnectedError extends Error {
  constructor() {
    super('Wallet is not connected. Please connect your wallet first.');
    this.name = 'WalletNotConnectedError';
  }
}

export class WrongNetworkError extends Error {
  constructor(expected: string, actual: string) {
    super(
      `Wrong network. Expected "${expected}" but wallet is on "${actual}". Switch networks in Freighter and try again.`
    );
    this.name = 'WrongNetworkError';
  }
}

function getFreighter() {
  if (typeof window === 'undefined' || !window.freighter) {
    throw new WalletNotInstalledError();
  }
  return window.freighter;
}

export async function isWalletInstalled(): Promise<boolean> {
  return typeof window !== 'undefined' && !!window.freighter;
}

export async function isWalletConnected(): Promise<boolean> {
  try {
    return await getFreighter().isConnected();
  } catch {
    return false;
  }
}

export async function connectWallet(): Promise<WalletInfo> {
  const freighter = getFreighter();

  const connected = await freighter.isConnected();
  if (!connected) {
    // Freighter auto-prompts the user when getPublicKey() is called
  }

  const address = await freighter.getPublicKey();
  const network = await freighter.getNetwork();

  return { address, network };
}

export async function getWalletPublicKey(): Promise<string> {
  const freighter = getFreighter();
  const connected = await freighter.isConnected();
  if (!connected) throw new WalletNotConnectedError();
  return freighter.getPublicKey();
}

export async function signTransaction(
  xdr: string,
  networkPassphrase: string
): Promise<string> {
  const freighter = getFreighter();

  const connected = await freighter.isConnected();
  if (!connected) throw new WalletNotConnectedError();

  return freighter.signTransaction(xdr, { networkPassphrase });
}
