import React from 'react';
import { ToastProvider } from '../components/common/Toast.jsx';
import { ThemeProvider } from '../context/ThemeContext.jsx';

export default function Providers({ children }) {
  return (
    <ThemeProvider>
      <ToastProvider>{children}</ToastProvider>
    </ThemeProvider>
  );
}
