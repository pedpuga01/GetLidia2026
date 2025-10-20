import React from 'react';
import { render } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ErrorBoundary } from '@/components/errors/ErrorBoundary';
import { ToastContainer } from '@/components/ui/Toast/ToastContainer';

export function renderWithProviders(ui: React.ReactElement) {
  return render(
    <BrowserRouter>
      <ErrorBoundary>
        {ui}
        <ToastContainer />
      </ErrorBoundary>
    </BrowserRouter>
  );
}