import React, { useState } from 'react';
import { useWallet, useConnection } from '@solana/wallet-adapter-react';
import { PublicKey } from '@solana/web3.js';
import { WalletInfo } from './WalletInfo';

// SONIC Token mint address
const SONIC_MINT = new PublicKey('mrujEYaN1oyQXDHeYNxBYpxWKVkQ2XsGxfznpifu4aL');

interface LPPosition {
  id: string;
  poolName: string;
  tokenA: string;
  tokenB: string;
  liquidity: number;
  value: number;
  apy: number;
}

export const LPManager: React.FC = () => {
  const { connected, publicKey } = useWallet();
  const { connection } = useConnection();
  const [balance, setBalance] = useState<number>(0);
  const [lpPositions, setLpPositions] = useState<LPPosition[]>([
    {
      id: 'sonic-chill-1',
      poolName: 'SONIC/CHILL',
      tokenA: 'SONIC',
      tokenB: 'CHILL',
      liquidity: 1250.45,
      value: 2840.67,
      apy: 12.5
    },
    {
      id: 'sonic-fomo-1',
      poolName: 'SONIC/FOMO',
      tokenA: 'SONIC',
      tokenB: 'FOMO',
      liquidity: 890.23,
      value: 1560.89,
      apy: 18.7
    }
  ]);
  const [withdrawModalOpen, setWithdrawModalOpen] = useState(false);
  const [addLiquidityModalOpen, setAddLiquidityModalOpen] = useState(false);
  const [selectedPosition, setSelectedPosition] = useState<LPPosition | null>(null);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawPercentage, setWithdrawPercentage] = useState(25);
  const [isWithdrawing, setIsWithdrawing] = useState(false);
  const [addLiquidityAmount, setAddLiquidityAmount] = useState('');
  const [addLiquidityValue, setAddLiquidityValue] = useState('');
  const [isAddingLiquidity, setIsAddingLiquidity] = useState(false);

  React.useEffect(() => {
    if (connected && publicKey) {
      // Fetch real SONIC token balance
      const fetchSonicBalance = async () => {
        try {
          console.log('Fetching SONIC balance for:', publicKey.toBase58());
          console.log('SONIC Token Mint:', SONIC_MINT.toBase58());
          
          // Get token accounts by owner and mint
          const tokenAccounts = await connection.getTokenAccountsByOwner(
            publicKey,
            {
              mint: SONIC_MINT,
            }
          );
          
          console.log('Found token accounts:', tokenAccounts.value.length);
          
          if (tokenAccounts.value.length > 0) {
            // Get the first token account (should be the associated token account)
            const tokenAccount = tokenAccounts.value[0];
            const accountInfo = await connection.getAccountInfo(tokenAccount.pubkey);
            
            if (accountInfo && accountInfo.data) {
              // Parse token account data using proper layout
              const data = accountInfo.data;
              
              // Token account layout (total 165 bytes):
              // - mint: 32 bytes (offset 0)
              // - owner: 32 bytes (offset 32) 
              // - amount: 8 bytes (offset 64) - little endian u64
              // - delegate?: 36 bytes (offset 72)
              // - state: 1 byte (offset 108)
              // - isNative?: 12 bytes (offset 109)
              // - delegatedAmount: 8 bytes (offset 121)
              // - closeAuthority?: 36 bytes (offset 129)
              
              if (data.length >= 72) {
                // Amount is at offset 64, 8 bytes little-endian
                const amountBytes = data.slice(64, 72);
                
                // Convert little-endian bytes to BigInt for precision
                let amount = BigInt(0);
                let multiplier = BigInt(1);
                for (let i = 0; i < 8; i++) {
                  amount += BigInt(amountBytes[i]) * multiplier;
                  multiplier *= BigInt(256);
                }
                
                // Convert to number with 9 decimal places for SONIC
                const sonicBalance = Number(amount) / Math.pow(10, 9);
                setBalance(sonicBalance);
                
                console.log('Raw amount (wei):', amount.toString());
                console.log('SONIC Balance:', sonicBalance);
              } else {
                console.log('Invalid token account data length:', data.length);
                setBalance(0);
              }
            } else {
              setBalance(0);
            }
          } else {
            console.log('No SONIC token account found');
            setBalance(0);
          }
          
        } catch (error) {
          console.error('Error fetching SONIC balance:', error);
          setBalance(0);
        }
      };
      
      fetchSonicBalance();
    }
  }, [connected, publicKey, connection]);

  const handleWithdrawClick = (position: LPPosition) => {
    setSelectedPosition(position);
    setWithdrawModalOpen(true);
    setWithdrawAmount('');
    setWithdrawPercentage(25);
  };

  const handleAddLiquidityClick = (position: LPPosition) => {
    setSelectedPosition(position);
    setAddLiquidityModalOpen(true);
    setAddLiquidityAmount('');
    setAddLiquidityValue('');
  };

  const handleWithdrawPercentageChange = (percentage: number) => {
    setWithdrawPercentage(percentage);
    if (selectedPosition) {
      const amount = (selectedPosition.liquidity * percentage) / 100;
      setWithdrawAmount(amount.toFixed(6));
    }
  };

  const handleWithdrawAmountChange = (amount: string) => {
    setWithdrawAmount(amount);
    if (selectedPosition && amount) {
      const percentage = (parseFloat(amount) / selectedPosition.liquidity) * 100;
      setWithdrawPercentage(Math.min(100, Math.max(0, percentage)));
    }
  };

  const handleAddLiquidityAmountChange = (amount: string) => {
    setAddLiquidityAmount(amount);
    if (amount && selectedPosition) {
      // Calculate estimated value based on current position ratio
      const currentRatio = selectedPosition.value / selectedPosition.liquidity;
      const estimatedValue = parseFloat(amount) * currentRatio;
      setAddLiquidityValue(estimatedValue.toFixed(2));
    } else {
      setAddLiquidityValue('');
    }
  };

  const handleAddLiquidityValueChange = (value: string) => {
    setAddLiquidityValue(value);
    if (value && selectedPosition) {
      // Calculate estimated amount based on current position ratio
      const currentRatio = selectedPosition.liquidity / selectedPosition.value;
      const estimatedAmount = parseFloat(value) * currentRatio;
      setAddLiquidityAmount(estimatedAmount.toFixed(6));
    } else {
      setAddLiquidityAmount('');
    }
  };

  const handleAddLiquiditySubmit = async () => {
    if (!selectedPosition || !addLiquidityAmount) return;
    
    setIsAddingLiquidity(true);
    try {
      // Simulate add liquidity transaction
      console.log(`Adding ${addLiquidityAmount} LP tokens to ${selectedPosition.poolName}`);
      
      // Simulate transaction delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Update the LP position
      const addAmountNum = parseFloat(addLiquidityAmount);
      const addValueNum = parseFloat(addLiquidityValue);
      const updatedPositions = lpPositions.map(pos => {
        if (pos.id === selectedPosition.id) {
          return {
            ...pos,
            liquidity: pos.liquidity + addAmountNum,
            value: pos.value + addValueNum
          };
        }
        return pos;
      });
      
      setLpPositions(updatedPositions);
      setAddLiquidityModalOpen(false);
      setSelectedPosition(null);
      
    } catch (error) {
      console.error('Add liquidity failed:', error);
    } finally {
      setIsAddingLiquidity(false);
    }
  };

  const handleWithdrawSubmit = async () => {
    if (!selectedPosition || !withdrawAmount) return;
    
    setIsWithdrawing(true);
    try {
      // Simulate withdraw transaction
      console.log(`Withdrawing ${withdrawAmount} LP tokens from ${selectedPosition.poolName}`);
      
      // Simulate transaction delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Update the LP position
      const withdrawAmountNum = parseFloat(withdrawAmount);
      const updatedPositions = lpPositions.map(pos => {
        if (pos.id === selectedPosition.id) {
          const newLiquidity = pos.liquidity - withdrawAmountNum;
          const newValue = (newLiquidity / pos.liquidity) * pos.value;
          return {
            ...pos,
            liquidity: newLiquidity,
            value: newValue
          };
        }
        return pos;
      }).filter(pos => pos.liquidity > 0); // Remove positions with 0 liquidity
      
      setLpPositions(updatedPositions);
      setWithdrawModalOpen(false);
      setSelectedPosition(null);
      
    } catch (error) {
      console.error('Withdraw failed:', error);
    } finally {
      setIsWithdrawing(false);
    }
  };

  if (!connected) {
    return (
      <div className="lp-manager-disconnected">
        <h2>LP Portfolio Manager</h2>
        <p>Please connect your wallet to view your liquidity positions</p>
        <WalletInfo />
      </div>
    );
  }

  return (
    <div className="lp-manager">
      <div className="lp-header">
        <h2>LP Portfolio Manager</h2>
        <div className="wallet-info">
          <p>Connected: {publicKey?.toBase58().slice(0, 8)}...{publicKey?.toBase58().slice(-8)}</p>
          <p>Balance: {balance.toFixed(4)} SONIC</p>
        </div>
      </div>

      <div className="portfolio-summary">
        <div className="summary-card">
          <h3>Total Portfolio Value</h3>
          <p className="value">${lpPositions.reduce((acc, pos) => acc + pos.value, 0).toLocaleString()}</p>
        </div>
        <div className="summary-card">
          <h3>Total Positions</h3>
          <p className="value">{lpPositions.length}</p>
        </div>
        <div className="summary-card">
          <h3>Average APY</h3>
          <p className="value">{(lpPositions.reduce((acc, pos) => acc + pos.apy, 0) / lpPositions.length).toFixed(1)}%</p>
        </div>
      </div>

      <div className="lp-positions">
        <h3>Your LP Positions</h3>
        <div className="positions-grid">
          {lpPositions.map((position, index) => (
            <div key={index} className="position-card">
              <div className="position-header">
                <h4>{position.poolName}</h4>
                <span className="apy">{position.apy}% APY</span>
              </div>
              <div className="position-details">
                <div className="detail-item">
                  <span className="label">Liquidity:</span>
                  <span className="value">{position.liquidity.toLocaleString()}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Value:</span>
                  <span className="value">${position.value.toLocaleString()}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Tokens:</span>
                  <span className="value">{position.tokenA} / {position.tokenB}</span>
                </div>
              </div>
              <div className="position-actions">
                <button 
                  className="btn btn-primary"
                  onClick={() => handleAddLiquidityClick(position)}
                >
                  Add Liquidity
                </button>
                <button 
                  className="btn btn-secondary"
                  onClick={() => handleWithdrawClick(position)}
                >
                  Withdraw LP
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="add-position">
        <h3>Add New Position</h3>
        <div className="add-position-form">
          <select className="form-select">
            <option value="">Select Pool</option>
            <option value="sol-usdc">SOL/USDC</option>
            <option value="ray-sol">RAY/SOL</option>
            <option value="srm-usdc">SRM/USDC</option>
          </select>
          <input type="number" placeholder="Amount" className="form-input" />
          <button className="btn btn-primary">Add Liquidity</button>
        </div>
      </div>

      {/* Withdraw LP Modal */}
      {withdrawModalOpen && selectedPosition && (
        <div className="modal-overlay" onClick={() => setWithdrawModalOpen(false)}>
          <div className="withdraw-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Withdraw LP from {selectedPosition.poolName}</h3>
              <button 
                className="close-button"
                onClick={() => setWithdrawModalOpen(false)}
              >
                ×
              </button>
            </div>
            
            <div className="modal-content">
              <div className="position-info">
                <div className="info-item">
                  <span className="label">Total Liquidity:</span>
                  <span className="value">{selectedPosition.liquidity.toLocaleString()}</span>
                </div>
                <div className="info-item">
                  <span className="label">Total Value:</span>
                  <span className="value">${selectedPosition.value.toLocaleString()}</span>
                </div>
                <div className="info-item">
                  <span className="label">Current APY:</span>
                  <span className="value">{selectedPosition.apy}%</span>
                </div>
              </div>

              <div className="withdraw-controls">
                <div className="percentage-buttons">
                  <span className="section-label">Quick Select:</span>
                  <div className="button-group">
                    {[25, 50, 75, 100].map(percent => (
                      <button
                        key={percent}
                        className={`percentage-btn ${withdrawPercentage === percent ? 'active' : ''}`}
                        onClick={() => handleWithdrawPercentageChange(percent)}
                      >
                        {percent}%
                      </button>
                    ))}
                  </div>
                </div>

                <div className="amount-input">
                  <label htmlFor="withdraw-amount">Withdraw Amount:</label>
                  <input
                    id="withdraw-amount"
                    type="number"
                    value={withdrawAmount}
                    onChange={(e) => handleWithdrawAmountChange(e.target.value)}
                    placeholder="Enter amount to withdraw"
                    max={selectedPosition.liquidity}
                    min="0"
                    step="0.000001"
                  />
                </div>

                <div className="withdraw-preview">
                  <div className="preview-item">
                    <span className="label">Withdraw Percentage:</span>
                    <span className="value">{withdrawPercentage.toFixed(2)}%</span>
                  </div>
                  <div className="preview-item">
                    <span className="label">Estimated Value:</span>
                    <span className="value">
                      ${((selectedPosition.value * withdrawPercentage) / 100).toLocaleString()}
                    </span>
                  </div>
                  <div className="preview-item">
                    <span className="label">Remaining LP:</span>
                    <span className="value">
                      {(selectedPosition.liquidity - (parseFloat(withdrawAmount) || 0)).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button 
                className="btn btn-secondary"
                onClick={() => setWithdrawModalOpen(false)}
                disabled={isWithdrawing}
              >
                Cancel
              </button>
              <button 
                className="btn btn-primary"
                onClick={handleWithdrawSubmit}
                disabled={!withdrawAmount || parseFloat(withdrawAmount) <= 0 || isWithdrawing}
              >
                {isWithdrawing ? 'Processing...' : 'Withdraw LP'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Liquidity Modal */}
      {addLiquidityModalOpen && selectedPosition && (
        <div className="modal-overlay" onClick={() => setAddLiquidityModalOpen(false)}>
          <div className="add-liquidity-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add Liquidity to {selectedPosition.poolName}</h3>
              <button 
                className="close-button"
                onClick={() => setAddLiquidityModalOpen(false)}
              >
                ×
              </button>
            </div>
            
            <div className="modal-content">
              <div className="position-info">
                <div className="info-item">
                  <span className="label">Current Liquidity:</span>
                  <span className="value">{selectedPosition.liquidity.toLocaleString()}</span>
                </div>
                <div className="info-item">
                  <span className="label">Current Value:</span>
                  <span className="value">${selectedPosition.value.toLocaleString()}</span>
                </div>
                <div className="info-item">
                  <span className="label">Current APY:</span>
                  <span className="value">{selectedPosition.apy}%</span>
                </div>
                <div className="info-item">
                  <span className="label">Your SONIC Balance:</span>
                  <span className="value">{balance.toFixed(4)} SONIC</span>
                </div>
              </div>

              <div className="add-liquidity-controls">
                <div className="input-group">
                  <label htmlFor="add-liquidity-amount">Liquidity Amount:</label>
                  <input
                    id="add-liquidity-amount"
                    type="number"
                    value={addLiquidityAmount}
                    onChange={(e) => handleAddLiquidityAmountChange(e.target.value)}
                    placeholder="Enter Sonic tokens to add"
                    min="0"
                    step="0.000001"
                  />
                  <span className="input-hint">LP Tokens</span>
                </div>

                <div className="input-group">
                  <label htmlFor="add-liquidity-value">Estimated Value:</label>
                  <input
                    id="add-liquidity-value"
                    type="number"
                    value={addLiquidityValue}
                    onChange={(e) => handleAddLiquidityValueChange(e.target.value)}
                    placeholder="Enter USD value to add"
                    min="0"
                    step="0.01"
                  />
                  <span className="input-hint">USD</span>
                </div>

                <div className="quick-amounts">
                  <span className="section-label">Quick Add:</span>
                  <div className="button-group">
                    {[100, 500, 1000, 2000].map(value => (
                      <button
                        key={value}
                        className="quick-btn"
                        onClick={() => handleAddLiquidityValueChange(value.toString())}
                      >
                        ${value}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="add-liquidity-preview">
                  <div className="preview-item">
                    <span className="label">New Total Liquidity:</span>
                    <span className="value">
                      {(selectedPosition.liquidity + (parseFloat(addLiquidityAmount) || 0)).toLocaleString()}
                    </span>
                  </div>
                  <div className="preview-item">
                    <span className="label">New Total Value:</span>
                    <span className="value">
                      ${(selectedPosition.value + (parseFloat(addLiquidityValue) || 0)).toLocaleString()}
                    </span>
                  </div>
                  <div className="preview-item">
                    <span className="label">Increase Percentage:</span>
                    <span className="value">
                      {addLiquidityAmount ? 
                        ((parseFloat(addLiquidityAmount) / selectedPosition.liquidity) * 100).toFixed(2) + '%' 
                        : '0%'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button 
                className="btn btn-secondary"
                onClick={() => setAddLiquidityModalOpen(false)}
                disabled={isAddingLiquidity}
              >
                Cancel
              </button>
              <button 
                className="btn btn-primary"
                onClick={handleAddLiquiditySubmit}
                disabled={!addLiquidityAmount || parseFloat(addLiquidityAmount) <= 0 || isAddingLiquidity}
              >
                {isAddingLiquidity ? 'Processing...' : 'Add Liquidity'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
