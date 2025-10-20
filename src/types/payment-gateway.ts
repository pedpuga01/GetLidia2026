export type PaymentGatewayType = 'webpay' | 'mercadopago';

export type PaymentGatewayConfig = {
  id: string;
  type: PaymentGatewayType;
  isActive: boolean;
  credentials: {
    apiKey: string;
    secretKey?: string;
    commerceCode?: string; // Para Webpay
    merchantId?: string;   // Para MercadoPago
  };
  environment: 'sandbox' | 'production';
  createdAt: string;
  updatedAt: string;
};

export type PaymentGatewayCredentials = {
  webpay?: {
    apiKey: string;
    commerceCode: string;
    secretKey: string;
  };
  mercadopago?: {
    apiKey: string;
    merchantId: string;
  };
};