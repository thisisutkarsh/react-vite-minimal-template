import React from 'react'
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './globals.css';
import ErrorBoundary from './components/ErrorBoundary';
import { RecoilRoot } from 'recoil'
import { ToastProvider } from './components/ui/ToastProvider';
import { initializePerformanceObserver } from './utils/performance';

initializePerformanceObserver();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <RecoilRoot>
        <ToastProvider />
        <App />
      </RecoilRoot>
    </ErrorBoundary>
  </React.StrictMode>,
);
