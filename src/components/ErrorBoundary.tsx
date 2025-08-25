import React from 'react';

type ErrorBoundaryState = { hasError: boolean; error?: unknown };

class ErrorBoundary extends React.Component<React.PropsWithChildren, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: unknown, errorInfo: unknown) {
    // Hook for logging services if needed
    // console.error('ErrorBoundary caught', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            padding: 24,
            display: 'flex',
            minHeight: '100vh',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: 8,
            textAlign: 'center',
          }}
        >
          <h2 style={{ margin: 0 }}>Something went wrong.</h2>
          <p style={{ opacity: 0.75, margin: 0 }}>Please refresh the page.</p>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
