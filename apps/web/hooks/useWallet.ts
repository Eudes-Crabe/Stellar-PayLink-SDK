'use client';

import { useState, useCallback, useEffect } from 'react';
import {
  connectWallet,
  isWalletConnected,
  isWalletInstalled,
  WalletNotInstalledError,
} from '@/lib/stellar/wallet';

export interface WalletState {
  connected: boolean;
  address: string | null;
  network: string | null;
  installed: boolean;
  loading: boolean;
  error: string | null;
}

const INITIAL_STATE: WalletState = {
  connected: false,
  address: null,
  network: null,
  installed: false,
  loading: false,
  error: null,
};

export function useWallet() {
  const [wallet, setWallet] = useState<WalletState>(INITIAL_STATE);

  useEffect(() => {
    isWalletInstalled().then((installed) =>
      setWallet((prev) => ({ ...prev, installed }))
    );
  }, []);

  const connect = useCallback(async () => {
    setWallet((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const info = await connectWallet();
      setWallet({
        connected: true,
        address: info.address,
        network: info.network,
        installed: true,
        loading: false,
        error: null,
      });
    } catch (err) {
      const message =
        err instanceof WalletNotInstalledError
          ? 'Freighter is not installed. Visit freighter.app to install it.'
          : err instanceof Error
          ? err.message
          : 'Failed to connect wallet.';
      setWallet((prev) => ({
        ...prev,
        loading: false,
        error: message,
        connected: false,
      }));
    }
  }, []);

  const disconnect = useCallback(() => {
    setWallet(INITIAL_STATE);
  }, []);

  return { wallet, connect, disconnect };
}
