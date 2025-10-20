import React from 'react';
import { Teacher } from '@/types/teacher';
import { Room } from '@/types/room';

type CalendarFiltersProps = {
  teachers: Teacher[];
  rooms: Room[];
  selectedTeacherId?: string;
  selectedRoomId?: string;
  eventType: 'all' | 'class' | 'reservation' | 'maintenance';
  onTeacherChange: (id?: string) => void;
  onRoomChange: (id?: string) => void;
  onEventTypeChange: (type: 'all' | 'class' | 'reservation' | 'maintenance') => void;
};

export function CalendarFilters({
  teachers,
  rooms,
  selectedTeacherId,
  selectedRoomId,
  eventType,
  onTeacherChange,
  onRoomChange,
  onEventTypeChange
}: CalendarFiltersProps) {
  return (
    <div className="flex gap-4">
      <select
        value={selectedTeacherId || ''}
        onChange={(e) => onTeacherChange(e.target.value || undefined)}
        className="block w-48 rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
      >
        <option value="">Todos los profesores</option>
        {teachers.map(teacher => (
          <option key={teacher.id} value={teacher.id}>
            {teacher.firstName} {teacher.lastName}
          </option>
        ))}
      </select>

      <select
        value={selectedRoomId || ''}
        onChange={(e) => onRoomChange(e.target.value || undefined)}
        className="block w-48 rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
      >
        <option value="">Todas las salas</option>
        {rooms.map(room => (
          <option key={room.id} value={room.id}>
            {room.name}
          </option>
        ))}
      </select>

      <select
        value={eventType}
        onChange={(e) => onEventTypeChange(e.target.value as any)}
        className="block w-48 rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
      >
        <option value="all">Todos los eventos</option>
        <option value="class">Clases</option>
        <option value="reservation">Reservas</option>
        <option value="maintenance">Mantención</option>
      </select>
    </div>
  );
}