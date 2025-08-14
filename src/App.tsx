import React from 'react';
import './App.css';
import { ErrorBoundary } from './components/ErrorBoundary';
import { WalletProviderWrapper } from './components/WalletProvider';
import { WalletButton } from './components/WalletButton';
import { LPManager } from './components/LPManager';

function App() {
  return (
    <ErrorBoundary>
      <WalletProviderWrapper>
        <div className="App">
          <header className="App-header">
            <div className="header-content">
              <h1>oneClickLP</h1>
              <WalletButton />
            </div>
          </header>
          <main className="App-main">
            <LPManager />
          </main>
        </div>
      </WalletProviderWrapper>
    </ErrorBoundary>
  );
}

export default App;
