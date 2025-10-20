import React, { useState } from 'react';
import { CreditCard, AlertCircle } from 'lucide-react';
import { Input } from '@/shared/components/ui/Input';
import { Button } from '@/shared/components/ui/Button';
import { usePaymentGatewayStore } from '@/stores/usePaymentGatewayStore';
import { PaymentGatewayType } from '@/types/payment-gateway';
import { useToast } from '@/shared/hooks/useToast';

type PaymentGatewayConfigProps = {
  type: PaymentGatewayType;
};

export function PaymentGatewayConfig({ type }: PaymentGatewayConfigProps) {
  const { configs, updateCredentials, toggleGateway } = usePaymentGatewayStore();
  const toast = useToast();
  
  const config = configs.find(c => c.type === type);
  const [isEditing, setIsEditing] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    try {
      const credentials = type === 'webpay' 
        ? {
            apiKey: formData.get('apiKey') as string,
            commerceCode: formData.get('commerceCode') as string,
            secretKey: formData.get('secretKey') as string,
          }
        : {
            apiKey: formData.get('apiKey') as string,
            merchantId: formData.get('merchantId') as string,
          };

      await updateCredentials(type, credentials);
      setIsEditing(false);
      toast.success({
        title: 'Configuración actualizada',
        message: 'Las credenciales se han guardado correctamente'
      });
    } catch (error) {
      toast.error({
        title: 'Error',
        message: 'No se pudieron guardar las credenciales'
      });
    }
  };

  if (!config) return null;

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-light p-2">
            <CreditCard className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-medium text-navy">
              {type === 'webpay' ? 'Webpay Plus' : 'Mercado Pago'}
            </h3>
            <p className="text-sm text-gray">
              {type === 'webpay' 
                ? 'Integración con Transbank para pagos con tarjetas' 
                : 'Integración con Mercado Pago para múltiples medios de pago'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant={config.isActive ? 'primary' : 'outline'}
            onClick={() => toggleGateway(config.id)}
          >
            {config.isActive ? 'Activado' : 'Desactivado'}
          </Button>
        </div>
      </div>

      {config.isActive && (
        <>
          {!isEditing ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm text-gray">
                <AlertCircle className="h-4 w-4" />
                <span>Las credenciales están configuradas y ocultas por seguridad</span>
              </div>
              <Button
                variant="outline"
                onClick={() => setIsEditing(true)}
              >
                Editar Credenciales
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="API Key"
                name="apiKey"
                type="password"
                required
                autoComplete="off"
              />

              {type === 'webpay' ? (
                <>
                  <Input
                    label="Código de Comercio"
                    name="commerceCode"
                    required
                    autoComplete="off"
                  />
                  <Input
                    label="Secret Key"
                    name="secretKey"
                    type="password"
                    required
                    autoComplete="off"
                  />
                </>
              ) : (
                <Input
                  label="Merchant ID"
                  name="merchantId"
                  required
                  autoComplete="off"
                />
              )}

              <div className="flex justify-end gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsEditing(false)}
                >
                  Cancelar
                </Button>
                <Button type="submit">
                  Guardar Credenciales
                </Button>
              </div>
            </form>
          )}
        </>
      )}
    </div>
  );
}