import React from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Room } from '@/types/room';

type RoomFormProps = {
  room?: Room | null;
  onSubmit: (data: any) => void;
  onCancel: () => void;
};

const AVAILABLE_EQUIPMENT = [
  { id: 'projector', name: 'Proyector' },
  { id: 'whiteboard', name: 'Pizarra Tradicional' },
  { id: 'smartboard', name: 'Pizarra Interactiva' },
  { id: 'audio', name: 'Sistema de Audio' },
  { id: 'ac', name: 'Aire Acondicionado' },
  { id: 'computer', name: 'Computador' },
];

export function RoomForm({ room, onSubmit, onCancel }: RoomFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const roomData = {
      name: formData.get('name'),
      capacity: Number(formData.get('capacity')),
      floor: formData.get('floor'),
      status: formData.get('status'),
      notes: formData.get('notes'),
      equipment: AVAILABLE_EQUIPMENT
        .filter(eq => formData.get(`equipment-${eq.id}`) === 'on')
        .map(eq => ({
          name: eq.name,
          status: 'working',
        })),
    };

    onSubmit(roomData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input
            label="Nombre de la Sala"
            name="name"
            required
            defaultValue={room?.name}
            className="border-gray"
          />
        </div>

        <Input
          label="Capacidad"
          name="capacity"
          type="number"
          required
          min="1"
          defaultValue={room?.capacity}
          className="border-gray"
        />

        <Input
          label="Piso"
          name="floor"
          required
          defaultValue={room?.floor}
          className="border-gray"
        />

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-navy">Estado</label>
          <select
            name="status"
            required
            defaultValue={room?.status ?? 'active'}
            className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
          >
            <option value="active">Activa</option>
            <option value="maintenance">En Mantención</option>
            <option value="inactive">Inactiva</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <h4 className="text-sm font-medium text-navy mb-4">Equipamiento</h4>
          <div className="grid grid-cols-2 gap-4">
            {AVAILABLE_EQUIPMENT.map(equipment => (
              <label key={equipment.id} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name={`equipment-${equipment.id}`}
                  defaultChecked={room?.equipment.some(e => e.name === equipment.name)}
                  className="h-4 w-4 text-primary rounded border-gray focus:ring-primary"
                />
                <span className="text-sm text-navy">{equipment.name}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="sm:col-span-2">
          <Input
            label="Notas"
            name="notes"
            as="textarea"
            rows={3}
            defaultValue={room?.notes}
            className="border-gray"
          />
        </div>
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
          {room ? 'Actualizar Sala' : 'Crear Sala'}
        </Button>
      </div>
    </form>
  );
}