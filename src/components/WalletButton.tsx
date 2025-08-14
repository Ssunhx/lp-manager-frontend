import React, { useState } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { WalletDisconnectButton } from '@solana/wallet-adapter-react-ui';
import { CustomWalletModal } from './CustomWalletModal';

export const WalletButton: React.FC = () => {
  const { wallet, connected, publicKey } = useWallet();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="wallet-buttons">
      {!connected ? (
        <>
          <button 
            className="wallet-adapter-button"
            onClick={() => setIsModalOpen(true)}
          >
            Select Wallet
          </button>
          <CustomWalletModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
          />
        </>
      ) : (
        <div className="wallet-connected">
          <div className="wallet-info">
            <span className="wallet-name">{wallet?.adapter?.name}</span>
            <span className="wallet-address">
              {publicKey?.toBase58().slice(0, 4)}...{publicKey?.toBase58().slice(-4)}
            </span>
          </div>
          <WalletDisconnectButton />
        </div>
      )}
    </div>
  );
};
