import React, { useState } from 'react';
import { Modal } from '@/components/ui/Modal/Modal';
import { PaymentProcessor } from './PaymentProcessor';
import { PaymentStatusChecker } from './PaymentStatusChecker';
import { useToast } from '@/shared/hooks/useToast';

type PaymentModalProps = {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  orderId: string;
  onPaymentComplete: (transactionId: string) => void;
};

export function PaymentModal({
  isOpen,
  onClose,
  amount,
  orderId,
  onPaymentComplete
}: PaymentModalProps) {
  const [currentStep, setCurrentStep] = useState<'process' | 'verify'>('process');
  const [paymentInfo, setPaymentInfo] = useState<{
    type: string;
    transactionId: string;
  } | null>(null);
  const toast = useToast();

  const handlePaymentSuccess = (transactionId: string) => {
    setPaymentInfo({
      type: 'webpay', // This should come from the selected gateway
      transactionId
    });
    setCurrentStep('verify');
  };

  const handlePaymentError = (error: Error) => {
    toast.error({
      title: 'Error en el pago',
      message: error.message
    });
  };

  const handleStatusChange = (status: string) => {
    if (status === 'COMPLETED') {
      if (paymentInfo) {
        onPaymentComplete(paymentInfo.transactionId);
      }
      onClose();
      toast.success({
        title: 'Pago completado',
        message: 'El pago se ha procesado correctamente'
      });
    }
  };

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose}
      className="max-w-2xl"
    >
      <Modal.Header>
        Procesar Pago
      </Modal.Header>

      <Modal.Body>
        {currentStep === 'process' ? (
          <PaymentProcessor
            amount={amount}
            orderId={orderId}
            onSuccess={handlePaymentSuccess}
            onError={handlePaymentError}
          />
        ) : paymentInfo && (
          <PaymentStatusChecker
            type={paymentInfo.type}
            transactionId={paymentInfo.transactionId}
            onStatusChange={handleStatusChange}
          />
        )}
      </Modal.Body>
    </Modal>
  );
}