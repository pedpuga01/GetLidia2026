import { useState } from 'react';
import { PaymentGatewayService } from '@/lib/payment-gateways/PaymentGatewayService';
import { useToast } from '@/shared/hooks/useToast';
import { PaymentGatewayConfig } from '@/types/payment-gateway';

const paymentService = new PaymentGatewayService();

export function usePaymentGateway() {
  const [isProcessing, setIsProcessing] = useState(false);
  const toast = useToast();

  const processPayment = async (
    type: string,
    amount: number,
    orderId: string,
    config: PaymentGatewayConfig
  ) => {
    setIsProcessing(true);
    try {
      await paymentService.initializeGateway(type, config);
      const result = await paymentService.processPayment(type, amount, orderId);

      if (result.success) {
        toast.success({
          title: 'Pago iniciado',
          message: `Transacción ID: ${result.transactionId}`
        });

        // Redirect to payment gateway if URL provided
        if (result.redirectUrl) {
          window.location.href = result.redirectUrl;
        }

        return result;
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      toast.error({
        title: 'Error en el pago',
        message: (error as Error).message
      });
      throw error;
    } finally {
      setIsProcessing(false);
    }
  };

  const checkPaymentStatus = async (type: string, transactionId: string) => {
    try {
      const status = await paymentService.getPaymentStatus(type, transactionId);
      return status;
    } catch (error) {
      toast.error({
        title: 'Error al verificar pago',
        message: (error as Error).message
      });
      throw error;
    }
  };

  return {
    isProcessing,
    processPayment,
    checkPaymentStatus
  };
}