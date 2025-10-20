import React from 'react';

const integrations = [
  {
    id: 'google-calendar',
    name: 'Google Calendar',
    description: 'Sincroniza los horarios de clases con Google Calendar',
    connected: false,
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp Business',
    description: 'Envía notificaciones automáticas por WhatsApp',
    connected: true,
  },
  {
    id: 'webpay',
    name: 'Webpay',
    description: 'Procesa pagos en línea con Webpay',
    connected: false,
  },
  {
    id: 'mercadopago',
    name: 'Mercado Pago',
    description: 'Procesa pagos en línea con Mercado Pago',
    connected: false,
  },
];

export function IntegrationSettings() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-medium text-gray-900">Integraciones</h2>
        <p className="mt-1 text-sm text-gray-500">
          Conecta la plataforma con otros servicios para ampliar sus funcionalidades
        </p>
      </div>

      <div className="space-y-4">
        {integrations.map((integration) => (
          <div
            key={integration.id}
            className="flex items-center justify-between rounded-lg border border-gray-200 p-4"
          >
            <div>
              <h3 className="text-base font-medium text-gray-900">{integration.name}</h3>
              <p className="mt-1 text-sm text-gray-500">{integration.description}</p>
            </div>
            <div className="ml-4">
              <button
                type="button"
                className={`inline-flex items-center rounded-md border px-4 py-2 text-sm font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
                  integration.connected
                    ? 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                    : 'border-transparent bg-indigo-600 text-white hover:bg-indigo-700'
                }`}
              >
                {integration.connected ? 'Desconectar' : 'Conectar'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}