import React from 'react';
import { AnalyticsDashboard } from '@/components/dashboard/analytics/AnalyticsDashboard';

export function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-navy">Análisis y Métricas</h1>
        <p className="mt-2 text-sm text-gray">
          Visualiza y analiza el rendimiento de tu academia
        </p>
      </div>

      <AnalyticsDashboard />
    </div>
  );
}