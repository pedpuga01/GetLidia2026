import React from 'react';
import { AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { formatCurrency } from '@/lib/formatters';

type PaymentStatus = {
  overdue: number;
  pending: number;
  upToDate: number;
  overdueAmount: number;
  pendingAmount: number;
};

export function PaymentStatusCard() {
  // Estos datos vendrían de tu store
  const paymentStatus: PaymentStatus = {
    overdue: 15,
    pending: 25,
    upToDate: 110,
    overdueAmount: 1500000,
    pendingAmount: 2500000,
  };

  const total = paymentStatus.overdue + paymentStatus.pending + paymentStatus.upToDate;
  const overduePercentage = (paymentStatus.overdue / total) * 100;
  const pendingPercentage = (paymentStatus.pending / total) * 100;

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Estado de Pagos</h3>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-500" />
            <span className="text-sm font-medium text-gray-700">En Mora</span>
          </div>
          <div className="text-right">
            <span className="text-sm font-medium text-red-600">{paymentStatus.overdue} alumnos</span>
            <p className="text-sm text-gray-500">{formatCurrency(paymentStatus.overdueAmount)}</p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-yellow-500" />
            <span className="text-sm font-medium text-gray-700">Pendientes</span>
          </div>
          <div className="text-right">
            <span className="text-sm font-medium text-yellow-600">{paymentStatus.pending} alumnos</span>
            <p className="text-sm text-gray-500">{formatCurrency(paymentStatus.pendingAmount)}</p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <span className="text-sm font-medium text-gray-700">Al Día</span>
          </div>
          <div className="text-right">
            <span className="text-sm font-medium text-green-600">{paymentStatus.upToDate} alumnos</span>
          </div>
        </div>

        <div className="mt-4">
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-red-500"
              style={{ width: `${overduePercentage}%` }}
            />
            <div
              className="h-full bg-yellow-500"
              style={{ width: `${pendingPercentage}%`, marginTop: '-8px' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}