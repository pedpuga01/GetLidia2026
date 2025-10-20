import React from 'react';
import { PaymentGatewayConfig } from './PaymentGatewayConfig';

export function PaymentGateways() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-medium text-navy">Pasarelas de Pago</h2>
        <p className="mt-1 text-sm text-gray">
          Configura las integraciones con pasarelas de pago para procesar transacciones.
        </p>
      </div>

      <div className="space-y-6">
        <PaymentGatewayConfig type="webpay" />
        <PaymentGatewayConfig type="mercadopago" />
      </div>

      <div className="rounded-md bg-light p-4">
        <div className="flex">
          <div className="ml-3">
            <h3 className="text-sm font-medium text-navy">Modo Sandbox</h3>
            <div className="mt-2 text-sm text-gray">
              <p>
                Las integraciones están configuradas en modo sandbox (pruebas) por defecto.
                Contacta a soporte cuando estés listo para pasar a producción.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}