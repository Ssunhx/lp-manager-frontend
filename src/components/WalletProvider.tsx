import React, { useMemo } from 'react';
import {
  ConnectionProvider,
  WalletProvider,
} from '@solana/wallet-adapter-react';
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui';
import { NightlyWalletAdapter } from '@solana/wallet-adapter-nightly';
import { OKXWalletAdapter } from './OKXWalletAdapter';
import { clusterApiUrl } from '@solana/web3.js';

// Import default styles that can be overridden by your app
require('@solana/wallet-adapter-react-ui/styles.css');

interface WalletProviderWrapperProps {
  children: React.ReactNode;
}

export const WalletProviderWrapper: React.FC<WalletProviderWrapperProps> = ({ children }) => {
  // Use Sonic mainnet RPC endpoint
  const endpoint = useMemo(() => 'https://api.mainnet-alpha.sonic.game', []);

  // Only include Nightly and OKX wallets
  const wallets = useMemo(
    () => [
      new NightlyWalletAdapter(),
      new OKXWalletAdapter(),
    ],
    []
  );

  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={wallets} autoConnect={false}>
        <WalletModalProvider>
          {children}
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
};
