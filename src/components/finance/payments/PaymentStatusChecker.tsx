import React, { useEffect, useState } from 'react';
import { usePaymentGateway } from '@/hooks/usePaymentGateway';
import { Loader } from 'lucide-react';

type PaymentStatusCheckerProps = {
  type: string;
  transactionId: string;
  onStatusChange: (status: string) => void;
};

export function PaymentStatusChecker({
  type,
  transactionId,
  onStatusChange
}: PaymentStatusCheckerProps) {
  const [status, setStatus] = useState<string>('');
  const { checkPaymentStatus } = usePaymentGateway();

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const newStatus = await checkPaymentStatus(type, transactionId);
        setStatus(newStatus);
        onStatusChange(newStatus);
      } catch (error) {
        console.error('Error checking payment status:', error);
      }
    };

    const interval = setInterval(checkStatus, 5000);
    return () => clearInterval(interval);
  }, [type, transactionId, onStatusChange]);

  return (
    <div className="flex items-center gap-2 text-sm">
      <Loader className="h-4 w-4 animate-spin text-primary" />
      <span className="text-gray">
        Verificando estado del pago...
      </span>
    </div>
  );
}