import React from 'react';
import { Users } from 'lucide-react';

const retentionData = [
  { period: '1-3 meses', rate: 95 },
  { period: '4-6 meses', rate: 88 },
  { period: '7-12 meses', rate: 82 },
  { period: '+12 meses', rate: 75 },
];

export function StudentRetention() {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-medium text-navy">Retención de Alumnos</h3>
        <Users className="h-5 w-5 text-primary" />
      </div>

      <div className="space-y-6">
        {retentionData.map((data) => (
          <div key={data.period}>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium text-navy">{data.period}</span>
              <span className="text-sm text-gray">{data.rate}%</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full">
              <div
                className="h-2 bg-primary rounded-full"
                style={{ width: `${data.rate}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-gray">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray">Tasa Promedio</p>
            <p className="text-2xl font-semibold text-navy">
              {(retentionData.reduce((acc, curr) => acc + curr.rate, 0) / retentionData.length).toFixed(1)}%
            </p>
          </div>
          <div>
            <p className="text-sm text-gray">Objetivo</p>
            <p className="text-2xl font-semibold text-navy">85%</p>
          </div>
        </div>
      </div>
    </div>
  );
}