import { PaymentGateway, PaymentGatewayConfig, PaymentResult } from '@/types/payment-gateway';

export class WebpayGateway implements PaymentGateway {
  private config: PaymentGatewayConfig | null = null;

  async initialize(config: PaymentGatewayConfig) {
    this.config = config;
  }

  async createPayment(amount: number, orderId: string): Promise<PaymentResult> {
    if (!this.config) {
      throw new Error('Gateway not initialized');
    }

    try {
      // Here we would integrate with Webpay's API
      // For now, return a mock success response
      return {
        success: true,
        transactionId: `WP-${Date.now()}`,
        redirectUrl: 'https://webpay.transbank.cl/mock-payment',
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

    // Here we would check the status with Webpay's API
    return 'INITIALIZED';
  }
}