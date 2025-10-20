import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { month: 'Ene', enrollments: 15, conversions: 12 },
  { month: 'Feb', enrollments: 20, conversions: 15 },
  { month: 'Mar', enrollments: 25, conversions: 18 },
  { month: 'Abr', enrollments: 22, conversions: 17 },
  { month: 'May', enrollments: 30, conversions: 24 },
  { month: 'Jun', enrollments: 28, conversions: 22 },
];

export function EnrollmentTrends() {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="text-lg font-medium text-navy mb-6">Tendencia de Matrículas</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line 
              type="monotone" 
              dataKey="enrollments" 
              stroke="#F00A28" 
              name="Prematrículas"
            />
            <Line 
              type="monotone" 
              dataKey="conversions" 
              stroke="#0B132D" 
              name="Conversiones"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}