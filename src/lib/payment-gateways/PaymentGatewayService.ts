import { PaymentGatewayConfig, PaymentResult } from '@/types/payment-gateway';
import { WebpayGateway } from './WebpayGateway';
import { MercadoPagoGateway } from './MercadoPagoGateway';

export class PaymentGatewayService {
  private gateways: Map<string, PaymentGateway>;

  constructor() {
    this.gateways = new Map();
    this.gateways.set('webpay', new WebpayGateway());
    this.gateways.set('mercadopago', new MercadoPagoGateway());
  }

  async initializeGateway(type: string, config: PaymentGatewayConfig) {
    const gateway = this.gateways.get(type);
    if (!gateway) {
      throw new Error(`Unknown gateway type: ${type}`);
    }
    await gateway.initialize(config);
  }

  async processPayment(type: string, amount: number, orderId: string): Promise<PaymentResult> {
    const gateway = this.gateways.get(type);
    if (!gateway) {
      throw new Error(`Unknown gateway type: ${type}`);
    }
    return gateway.createPayment(amount, orderId);
  }

  async getPaymentStatus(type: string, transactionId: string): Promise<string> {
    const gateway = this.gateways.get(type);
    if (!gateway) {
      throw new Error(`Unknown gateway type: ${type}`);
    }
    return gateway.getPaymentStatus(transactionId);
  }
}