import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Payment } from '@/types/payment';
import { formatCurrency } from '@/shared/utils/currency';

type PaymentMethodChartProps = {
  payments: Payment[];
};

const COLORS = ['#F00A28', '#0B132D', '#8D99AE', '#EDF2F4'];

export function PaymentMethodChart({ payments }: PaymentMethodChartProps) {
  const data = React.useMemo(() => {
    const methods = payments.reduce((acc, payment) => {
      if (!payment.paymentMethod) return acc;
      
      if (!acc[payment.paymentMethod]) {
        acc[payment.paymentMethod] = {
          count: 0,
          amount: 0
        };
      }
      
      acc[payment.paymentMethod].count++;
      acc[payment.paymentMethod].amount += payment.amount;
      
      return acc;
    }, {} as Record<string, { count: number; amount: number }>);

    return Object.entries(methods).map(([method, stats]) => ({
      name: method === 'cash' ? 'Efectivo' :
            method === 'transfer' ? 'Transferencia' :
            method === 'webpay' ? 'Webpay' :
            'Mercado Pago',
      value: stats.amount,
      count: stats.count,
    }));
  }, [payments]);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-4 shadow-lg rounded-lg border border-gray">
          <p className="text-sm font-medium text-navy">{data.name}</p>
          <p className="text-sm text-gray">
            Monto: {formatCurrency(data.value)}
          </p>
          <p className="text-sm text-gray">
            Transacciones: {data.count}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-96">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={120}
            fill="#8884d8"
            dataKey="value"
            label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}