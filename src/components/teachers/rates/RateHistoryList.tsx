import React from 'react';
import { RateHistory } from '@/types/teacher';
import { formatCurrency } from '@/lib/formatters';
import { formatDateTime } from '@/lib/dateUtils';

type RateHistoryListProps = {
  history: RateHistory[];
};

export function RateHistoryList({ history }: RateHistoryListProps) {
  return (
    <div className="overflow-hidden bg-white shadow sm:rounded-md">
      <ul role="list" className="divide-y divide-gray-200">
        {history.map((record) => (
          <li key={record.id}>
            <div className="px-4 py-4 sm:px-6">
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <p className="text-sm font-medium text-gray-900">
                    {formatCurrency(record.previousRate)} → {formatCurrency(record.newRate)}
                  </p>
                  <p className="text-sm text-gray-500">{record.reason}</p>
                </div>
                <div className="text-sm text-gray-500">
                  {formatDateTime(record.createdAt)}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}