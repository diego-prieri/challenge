import React from 'react';
import type { AppProps } from 'next/app';
import '../styles/main.scss';

// Suppress fetchPriority warning in development
if (typeof window !== 'undefined') {
  const originalError = console.error;
  console.error = (...args) => {
    if (typeof args[0] === 'string' && args[0].includes('fetchPriority')) {
      return;
    }
    originalError.apply(console, args);
  };
}

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}
