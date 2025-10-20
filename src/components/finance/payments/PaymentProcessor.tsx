import React, { useState } from 'react';
import { usePaymentGateway } from '@/hooks/usePaymentGateway';
import { usePaymentGatewayStore } from '@/stores/usePaymentGatewayStore';
import { Button } from '@/components/ui/Button';
import { CreditCard } from 'lucide-react';

type PaymentProcessorProps = {
  amount: number;
  orderId: string;
  onSuccess: (transactionId: string) => void;
  onError: (error: Error) => void;
};

export function PaymentProcessor({ 
  amount, 
  orderId, 
  onSuccess, 
  onError 
}: PaymentProcessorProps) {
  const [selectedGateway, setSelectedGateway] = useState<string>('');
  const { configs } = usePaymentGatewayStore();
  const { processPayment, isProcessing } = usePaymentGateway();

  const activeGateways = configs.filter(c => c.isActive);

  const handlePayment = async () => {
    const config = configs.find(c => c.type === selectedGateway);
    if (!config) return;

    try {
      const result = await processPayment(
        selectedGateway,
        amount,
        orderId,
        config
      );
      if (result.success) {
        onSuccess(result.transactionId);
      }
    } catch (error) {
      onError(error as Error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {activeGateways.map(gateway => (
          <button
            key={gateway.type}
            onClick={() => setSelectedGateway(gateway.type)}
            className={`p-4 border rounded-lg text-left ${
              selectedGateway === gateway.type 
                ? 'border-primary bg-light' 
                : 'border-gray hover:border-primary'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-light p-2">
                <CreditCard className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-navy">
                  {gateway.type === 'webpay' ? 'Webpay Plus' : 'Mercado Pago'}
                </p>
                <p className="text-sm text-gray">
                  {gateway.type === 'webpay' 
                    ? 'Pago con tarjetas' 
                    : 'Múltiples medios de pago'}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="flex justify-end">
        <Button
          onClick={handlePayment}
          disabled={!selectedGateway || isProcessing}
          isLoading={isProcessing}
        >
          Procesar Pago
        </Button>
      </div>
    </div>
  );
}