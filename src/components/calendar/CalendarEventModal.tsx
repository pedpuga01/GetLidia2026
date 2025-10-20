import React from 'react';
import { Modal } from '@/components/ui/Modal/Modal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { CalendarEvent } from '@/types/calendar';
import { Teacher } from '@/types/teacher';
import { Room } from '@/types/room';

type CalendarEventModalProps = {
  isOpen: boolean;
  onClose: () => void;
  event?: CalendarEvent | null;
  onSubmit: (data: any) => void;
  teachers: Teacher[];
  rooms: Room[];
};

export function CalendarEventModal({
  isOpen,
  onClose,
  event,
  onSubmit,
  teachers,
  rooms
}: CalendarEventModalProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const eventData = {
      title: formData.get('title'),
      type: formData.get('type'),
      teacherId: formData.get('teacherId'),
      roomId: formData.get('roomId'),
      startDate: formData.get('startDate'),
      startTime: formData.get('startTime'),
      endTime: formData.get('endTime'),
      notes: formData.get('notes'),
    };

    onSubmit(eventData);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <Modal.Header>
        {event ? 'Editar Evento' : 'Nuevo Evento'}
      </Modal.Header>
      <Modal.Body>
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Título"
            name="title"
            required
            defaultValue={event?.title}
            className="border-gray"
          />

          <div>
            <label className="block text-sm font-medium text-navy">Tipo</label>
            <select
              name="type"
              required
              defaultValue={event?.type || 'class'}
              className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
            >
              <option value="class">Clase</option>
              <option value="reservation">Reserva</option>
              <option value="maintenance">Mantención</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-navy">Profesor</label>
            <select
              name="teacherId"
              className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
              defaultValue={event?.teacherId}
            >
              <option value="">Seleccione un profesor</option>
              {teachers.map(teacher => (
                <option key={teacher.id} value={teacher.id}>
                  {teacher.firstName} {teacher.lastName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-navy">Sala</label>
            <select
              name="roomId"
              required
              className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
              defaultValue={event?.roomId}
            >
              <option value="">Seleccione una sala</option>
              {rooms.map(room => (
                <option key={room.id} value={room.id}>
                  {room.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <Input
              label="Fecha"
              name="startDate"
              type="date"
              required
              defaultValue={event?.start.split('T')[0]}
              className="border-gray"
            />
            <Input
              label="Hora Inicio"
              name="startTime"
              type="time"
              required
              defaultValue={event?.start.split('T')[1].slice(0, 5)}
              className="border-gray"
            />
            <Input
              label="Hora Fin"
              name="endTime"
              type="time"
              required
              defaultValue={event?.end.split('T')[1].slice(0, 5)}
              className="border-gray"
            />
          </div>

          <Input
            label="Notas"
            name="notes"
            as="textarea"
            rows={3}
            className="border-gray"
          />

          <div className="flex justify-end gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
            >
              Cancelar
            </Button>
            <Button type="submit">
              {event ? 'Actualizar' : 'Crear'}
            </Button>
          </div>
        </form>
      </Modal.Body>
    </Modal>
  );
}