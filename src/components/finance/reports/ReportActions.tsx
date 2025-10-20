import React from 'react';
import { Download } from 'lucide-react';
import { Button } from '@/shared/components/ui/Button';
import { downloadCsv, generatePaymentsCsv } from '@/shared/utils/csv';
import { Payment } from '@/types/payment';

type ReportActionsProps = {
  payments: Payment[];
  academyName?: string;
};

export function ReportActions({ payments, academyName }: ReportActionsProps) {
  const handleExportPayments = () => {
    const csvData = generatePaymentsCsv(payments);
    const prefix = academyName ? `${academyName}_pagos` : 'pagos';
    downloadCsv(csvData, prefix);
  };

  return (
    <div className="flex justify-end">
      <Button
        variant="outline"
        onClick={handleExportPayments}
        icon={Download}
      >
        Exportar Pagos
      </Button>
    </div>
  );
}