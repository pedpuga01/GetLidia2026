import React from 'react';
import { formatCurrency } from '@/shared/utils/currency';
import { formatDate } from '@/shared/utils/date';

type Transaction = {
  id: string;
  date: string;
  type: 'payment' | 'expense' | 'other_income';
  category: string;
  description: string;
  amount: number;
  status: string;
};

type ReportTableProps = {
  transactions: Transaction[];
};

export function ReportTable({ transactions }: ReportTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray">
        <thead className="bg-light">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Fecha
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Tipo
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Categoría
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Descripción
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Monto
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Estado
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray">
          {transactions.map((transaction) => (
            <tr key={transaction.id}>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray">
                {formatDate(transaction.date)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                  transaction.type === 'payment' ? 'bg-green-100 text-green-800' :
                  transaction.type === 'expense' ? 'bg-red-100 text-red-800' :
                  'bg-blue-100 text-blue-800'
                }`}>
                  {transaction.type === 'payment' ? 'Pago' :
                   transaction.type === 'expense' ? 'Gasto' :
                   'Otro Ingreso'}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-navy">
                {transaction.category}
              </td>
              <td className="px-6 py-4 text-sm text-navy">
                {transaction.description}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-navy">
                {formatCurrency(transaction.amount)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                  transaction.status === 'paid' || transaction.status === 'received'
                    ? 'bg-green-100 text-green-800'
                    : transaction.status === 'pending'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-red-100 text-red-800'
                }`}>
                  {transaction.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}