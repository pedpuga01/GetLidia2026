import React from 'react';
import { FinancialOverview } from '@/components/dashboard/FinancialOverview';
import { StudentStats } from '@/components/dashboard/StudentStats';
import { UpcomingActivities } from '@/components/dashboard/UpcomingActivities';

export function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
      </div>

      <FinancialOverview />
      
      <div className="grid gap-8 lg:grid-cols-2">
        <StudentStats />
        <UpcomingActivities />
      </div>
    </div>
  );
}