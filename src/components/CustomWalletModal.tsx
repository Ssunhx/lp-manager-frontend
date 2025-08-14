import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { useWallet } from '@solana/wallet-adapter-react';

interface CustomWalletModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CustomWalletModal: React.FC<CustomWalletModalProps> = ({ isOpen, onClose }) => {
  const { select, connect, wallets, connected, wallet, disconnect } = useWallet();
  const [connecting, setConnecting] = useState<string | null>(null);
  const [errorText, setErrorText] = useState<string | null>(null);

  // 只显示我们想要的钱包
  const allowedWallets = ['Nightly', 'OKX Wallet'];
  
  const filteredWallets = wallets.filter(wallet => 
    allowedWallets.includes(wallet.adapter.name)
  );

  const handleWalletClick = async (walletName: string) => {
    if (connecting) return;
    
    console.log('Connecting to:', walletName);
    
    setConnecting(walletName);
    setErrorText(null);
    
    // 先清理可能存在的旧连接状态，确保干净的开始
    try {
      if (wallet && wallet.adapter.name !== walletName) {
        await disconnect();
        await new Promise(r => setTimeout(r, 100));
      }
    } catch (cleanupError) {
      // 忽略清理错误
    }
    
    try {
      // 0) 基础校验：目标钱包是否存在且已安装
      const target = wallets.find((w) => w.adapter.name === walletName);
      if (!target) {
        setErrorText('Selected wallet is not available in this session.');
        setConnecting(null);
        return;
      }
      if (target.readyState !== 'Installed') {
        if (walletName === 'Nightly') {
          window.open('https://nightly.app/download', '_blank');
        } else if (walletName === 'OKX Wallet') {
          window.open('https://www.okx.com/download', '_blank');
        }
        setErrorText(`${walletName} is not installed.`);
        setConnecting(null);
        return;
      }

      select(walletName as any);
      
      // 等待选择生效
      const start = Date.now();
      // eslint-disable-next-line no-constant-condition
      while (true) {
        if (wallet?.adapter?.name === walletName && target.readyState === 'Installed') break;
        if (Date.now() - start > 1500) break;
        // eslint-disable-next-line no-await-in-loop
        await new Promise((r) => setTimeout(r, 50));
      }
      
      // 开始连接
      try {
        await connect();
      } catch (e) {
        // 回退：直接使用目标适配器连接
        // eslint-disable-next-line no-await-in-loop
        await target.adapter.connect();
      }
    } catch (error) {
      // 安全地处理错误类型
      const anyErr = error as any;
      const errorMessage = anyErr?.message ?? (error instanceof Error ? error.message : String(error));
      const errorCode = anyErr?.code ?? anyErr?.error?.code;
      
      // 如果是用户取消，不要关闭模态框，但要清理适配器状态
      const rejected =
        /reject|denied|cancel/i.test(String(errorMessage)) ||
        errorCode === 4001 || // EIP-1193 user rejected
        errorCode === 'USER_REJECTED' ||
        errorCode === 'UserRejected' ||
        errorCode === 'USER_REJECTION';
      if (rejected) {
        // 清理可能的错误状态，防止下次连接时冲突
        try {
          await disconnect();
        } catch (disconnectError) {
          // 忽略断开连接的错误
        }
        setConnecting(null);
        setErrorText('Connection cancelled. Please try again.');
        return;
      }
      
      // 其他错误：不关闭模态框，显示错误
      setErrorText(errorMessage || 'Connection failed. Please try again.');
    } finally {
      // 无论结果如何都重置连接中状态，防止一直停留在 Connecting
      setConnecting(null);
    }
  };

  // 监听连接状态，连接成功后关闭模态框
  React.useEffect(() => {
    if (connected && isOpen) {
      onClose();
    }
  }, [connected, isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000
      }}
      onClick={connecting ? undefined : onClose}
    >
      <div 
        style={{
          backgroundColor: '#2d3748',
          color: 'white',
          borderRadius: '12px',
          padding: '24px',
          minWidth: '400px',
          maxWidth: '500px'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ marginBottom: '24px', textAlign: 'center', position: 'relative' }}>
          <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 500 }}>
            Connect a wallet on Solana to continue
          </h3>
          <button 
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '-8px',
              right: '-8px',
              background: 'none',
              border: 'none',
              color: 'white',
              fontSize: '20px',
              cursor: 'pointer',
              padding: '4px'
            }}
          >×</button>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {filteredWallets.map((wallet) => {
            const isInstalled = wallet.readyState === 'Installed';
            const isConnecting = connecting === wallet.adapter.name;
            
            return (
              <button
                key={wallet.adapter.name}
                onClick={() => handleWalletClick(wallet.adapter.name)}
                disabled={!isInstalled || isConnecting}
                style={{
                  padding: '12px 16px',
                  border: 'none',
                  borderRadius: '8px',
                  background: isInstalled ? '#5a67d8' : '#4a5568',
                  color: 'white',
                  cursor: isInstalled && !isConnecting ? 'pointer' : 'not-allowed',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '14px',
                  opacity: !isInstalled ? 0.6 : 1
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ 
                    width: '24px', 
                    height: '24px', 
                    borderRadius: '4px',
                    background: '#4a5568',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {wallet.adapter.name === 'Nightly' && '🌙'}
                    {wallet.adapter.name === 'OKX Wallet' && '🔷'}
                  </div>
                  <span>{wallet.adapter.name}</span>
                </div>
                <span style={{ fontSize: '12px', opacity: 0.8 }}>
                  {isConnecting ? 'Connecting...' : isInstalled ? 'Detected' : 'Not Installed'}
                </span>
              </button>
            );
          })}
        </div>
        
        {errorText && (
          <div style={{
            marginTop: '10px',
            padding: '10px',
            backgroundColor: '#742a2a',
            color: '#fed7d7',
            borderRadius: '6px',
            fontSize: '12px'
          }}>
            {errorText}
          </div>
        )}

        {filteredWallets.length === 0 && (
          <div style={{ textAlign: 'center', color: '#a0aec0', fontSize: '14px' }}>
            Please install Nightly or OKX Wallet to continue.
          </div>
        )}
        
        <div style={{ 
          marginTop: '16px', 
          padding: '12px', 
          backgroundColor: '#4a5568', 
          borderRadius: '8px',
          fontSize: '12px',
          color: '#e2e8f0'
        }}>
          💡 <strong>oneClickLP</strong> exclusively supports Nightly and OKX wallets for optimal performance.
        </div>
        

      </div>
    </div>,
    document.body
  );
};