import React from 'react';

export const WalletInfo: React.FC = () => {
  const supportedWallets = [
    { name: 'Nightly', url: 'https://nightly.app/download', icon: '🌙' },
    { name: 'OKX Wallet', url: 'https://www.okx.com/download', icon: '🔷' },
  ];

  return (
    <div className="wallet-info-section">
      <h3>Supported Wallets</h3>
      <p>Please install one of the following wallets to connect to the Solana network:</p>
      <div className="supported-wallets">
        {supportedWallets.map((wallet) => (
          <a
            key={wallet.name}
            href={wallet.url}
            target="_blank"
            rel="noopener noreferrer"
            className="wallet-link"
          >
            <span className="wallet-icon">{wallet.icon}</span>
            <span className="wallet-name">{wallet.name}</span>
          </a>
        ))}
      </div>
      <div className="wallet-note">
        <p>
          💡 <strong>Tip:</strong> oneClickLP exclusively supports Nightly and OKX wallets for optimal performance.
          Both wallets support mobile and will automatically appear in the wallet selection interface after installation.
        </p>
      </div>
    </div>
  );
};
