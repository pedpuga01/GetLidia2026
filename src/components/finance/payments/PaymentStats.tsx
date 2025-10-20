import React from 'react';
import { DollarSign, Clock, AlertTriangle, CheckCircle } from 'lucide-react';
import { Payment } from '@/types/payment';
import { formatCurrency } from '@/shared/utils/currency';

type PaymentStatsProps = {
  payments: Payment[];
};

export function PaymentStats({ payments }: PaymentStatsProps) {
  const totalPaid = payments
    .filter(p => p.status === 'paid')
    .reduce((sum, p) => sum + p.amount, 0);

  const totalPending = payments
    .filter(p => p.status === 'pending')
    .reduce((sum, p) => sum + p.amount, 0);

  const totalOverdue = payments
    .filter(p => p.status === 'overdue')
    .reduce((sum, p) => sum + p.amount, 0);

  const paymentRate = payments.length > 0
    ? (payments.filter(p => p.status === 'paid').length / payments.length) * 100
    : 0;

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-light p-3">
            <CheckCircle className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray">Total Pagado</p>
            <p className="text-2xl font-semibold text-navy">
              {formatCurrency(totalPaid)}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-light p-3">
            <Clock className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray">Pendiente</p>
            <p className="text-2xl font-semibold text-navy">
              {formatCurrency(totalPending)}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-light p-3">
            <AlertTriangle className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray">Vencido</p>
            <p className="text-2xl font-semibold text-navy">
              {formatCurrency(totalOverdue)}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-light p-3">
            <DollarSign className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray">Tasa de Pago</p>
            <p className="text-2xl font-semibold text-navy">
              {paymentRate.toFixed(1)}%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}