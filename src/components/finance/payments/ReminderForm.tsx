import React from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

type ReminderFormProps = {
  onSubmit: (data: {
    type: 'due_soon' | 'overdue' | 'payment_received';
    daysBefore?: number;
    channels: string[];
    messageTemplate: string;
    isEnabled: boolean;
  }) => void;
  onCancel: () => void;
  initialData?: any;
};

export function ReminderForm({ onSubmit, onCancel, initialData }: ReminderFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const reminderData = {
      type: formData.get('type') as 'due_soon' | 'overdue' | 'payment_received',
      daysBefore: formData.get('type') === 'due_soon' ? Number(formData.get('daysBefore')) : undefined,
      channels: Array.from(formData.getAll('channels')) as string[],
      messageTemplate: formData.get('messageTemplate') as string,
      isEnabled: formData.get('isEnabled') === 'on',
    };

    onSubmit(reminderData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-navy">Tipo de Recordatorio</label>
        <select
          name="type"
          required
          defaultValue={initialData?.type}
          className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
        >
          <option value="due_soon">Próximo a Vencer</option>
          <option value="overdue">Vencido</option>
          <option value="payment_received">Pago Recibido</option>
        </select>
      </div>

      <div>
        <Input
          label="Días de Anticipación"
          name="daysBefore"
          type="number"
          min="1"
          max="30"
          defaultValue={initialData?.daysBefore}
          className="border-gray"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-navy">Canales de Notificación</label>
        <div className="space-y-2">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="channels"
              value="email"
              defaultChecked={initialData?.channels?.includes('email')}
              className="h-4 w-4 text-primary rounded border-gray focus:ring-primary"
            />
            <span className="text-sm text-navy">Email</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="channels"
              value="whatsapp"
              defaultChecked={initialData?.channels?.includes('whatsapp')}
              className="h-4 w-4 text-primary rounded border-gray focus:ring-primary"
            />
            <span className="text-sm text-navy">WhatsApp</span>
          </label>
        </div>
      </div>

      <div>
        <Input
          label="Plantilla de Mensaje"
          name="messageTemplate"
          as="textarea"
          rows={4}
          required
          defaultValue={initialData?.messageTemplate}
          className="border-gray"
          placeholder="Variables disponibles: {nombre}, {monto}, {fecha_vencimiento}, {dias_restantes}"
        />
      </div>

      <div>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="isEnabled"
            defaultChecked={initialData?.isEnabled}
            className="h-4 w-4 text-primary rounded border-gray focus:ring-primary"
          />
          <span className="text-sm text-navy">Activar Recordatorio</span>
        </label>
      </div>

      <div className="flex justify-end gap-4">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
        >
          Cancelar
        </Button>
        <Button type="submit">
          {initialData ? 'Actualizar Recordatorio' : 'Crear Recordatorio'}
        </Button>
      </div>
    </form>
  );
}