import { PaymentGateway, PaymentGatewayConfig, PaymentResult } from '@/types/payment-gateway';

export class MercadoPagoGateway implements PaymentGateway {
  private config: PaymentGatewayConfig | null = null;

  async initialize(config: PaymentGatewayConfig) {
    this.config = config;
  }

  async createPayment(amount: number, orderId: string): Promise<PaymentResult> {
    if (!this.config) {
      throw new Error('Gateway not initialized');
    }

    try {
      // Here we would integrate with MercadoPago's API
      // For now, return a mock success response
      return {
        success: true,
        transactionId: `MP-${Date.now()}`,
        redirectUrl: 'https://www.mercadopago.cl/checkout/mock',
      };
    } catch (error) {
      return {
        success: false,
        error: (error as Error).message,
      };
    }
  }

  async getPaymentStatus(transactionId: string): Promise<string> {
    if (!this.config) {
      throw new Error('Gateway not initialized');
    }

    // Here we would check the status with MercadoPago's API
    return 'PENDING';
  }
}