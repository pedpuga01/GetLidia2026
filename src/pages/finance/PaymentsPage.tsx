import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { PaymentList } from '@/components/finance/payments/PaymentList';
import { PaymentStats } from '@/components/finance/payments/PaymentStats';
import { PaymentFilters } from '@/components/finance/payments/PaymentFilters';
import { useFinanceStore } from '@/stores/useFinanceStore';
import { PaymentStatus } from '@/types/finance';

export function PaymentsPage() {
  const navigate = useNavigate();
  const [status, setStatus] = useState<PaymentStatus | 'all'>('all');
  const { payments } = useFinanceStore();

  const filteredPayments = payments.filter(payment => 
    status === 'all' ? true : payment.status === status
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Gestión de Pagos</h1>
        <button
          onClick={() => navigate('/finance/payments/new')}
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <Plus className="-ml-1 mr-2 h-5 w-5" />
          Registrar Nuevo Pago
        </button>
      </div>

      <PaymentStats payments={payments} />

      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <div className="flex justify-between items-center mb-4">
            <PaymentFilters status={status} onStatusChange={setStatus} />
          </div>
          <PaymentList payments={filteredPayments} />
        </div>
      </div>
    </div>
  );
}