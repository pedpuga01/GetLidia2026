import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { PaymentList } from '@/components/finance/payments/PaymentList';
import { PaymentStats } from '@/components/finance/payments/PaymentStats';
import { PaymentFilters } from '@/components/finance/payments/PaymentFilters';
import { PaymentForm } from '@/components/finance/payments/PaymentForm';
import { ReportActions } from '@/components/finance/reports/ReportActions';
import { usePaymentStore } from '@/stores/usePaymentStore';
import { Button } from '@/shared/components/ui/Button';
import { useToast } from '@/shared/hooks/useToast';
import { Payment, PaymentStatus } from '@/types/payment';

export function PaymentsPage() {
  // ... código existente ...

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-navy">Gestión de Pagos</h1>
        <div className="flex gap-4">
          <ReportActions payments={filteredPayments} />
          <Button
            onClick={() => {
              setEditingPayment(null);
              setShowForm(true);
            }}
            icon={Plus}
          >
            Nuevo Pago
          </Button>
        </div>
      </div>

      {/* ... resto del código existente ... */}
    </div>
  );
}