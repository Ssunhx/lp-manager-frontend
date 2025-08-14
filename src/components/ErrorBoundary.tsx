import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <div className="error-content">
            <h2>🚨 Application Encountered Some Issues</h2>
            <p>Sorry, the application encountered an error. Please try the following solutions:</p>
            <ul>
              <li>Refresh the page</li>
              <li>Clear browser cache</li>
              <li>Check if wallet extension is working properly</li>
              <li>Ensure you're using a modern browser</li>
            </ul>
            <button 
              onClick={() => window.location.reload()}
              className="btn btn-primary"
            >
              🔄 Refresh Page
            </button>
            {this.state.error && (
              <details style={{ marginTop: '1rem' }}>
                <summary>Error Details</summary>
                <pre style={{ 
                  background: '#f5f5f5', 
                  padding: '1rem', 
                  borderRadius: '4px',
                  overflow: 'auto',
                  fontSize: '0.8rem'
                }}>
                  {this.state.error.message}
                </pre>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
