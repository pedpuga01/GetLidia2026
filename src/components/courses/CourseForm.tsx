import React, { useState } from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Course } from '@/types/course';
import { useTeacherStore } from '@/stores/useTeacherStore';

type CourseFormProps = {
  course?: Course;
  onSubmit: (data: any) => void;
  onCancel: () => void;
};

export function CourseForm({ course, onSubmit, onCancel }: CourseFormProps) {
  const { teachers } = useTeacherStore();
  const [duration, setDuration] = useState(course?.schedule.endTime ? 
    getDurationFromTimes(course.schedule.startTime, course.schedule.endTime) : 45);

  function getDurationFromTimes(start: string, end: string) {
    const [startHour, startMinute] = start.split(':').map(Number);
    const [endHour, endMinute] = end.split(':').map(Number);
    const startMinutes = startHour * 60 + startMinute;
    const endMinutes = endHour * 60 + endMinute;
    return endMinutes - startMinutes;
  }

  function calculateEndTime(startTime: string, durationMinutes: number) {
    const [hours, minutes] = startTime.split(':').map(Number);
    const totalMinutes = hours * 60 + minutes + durationMinutes;
    const endHours = Math.floor(totalMinutes / 60);
    const endMinutes = totalMinutes % 60;
    return `${endHours.toString().padStart(2, '0')}:${endMinutes.toString().padStart(2, '0')}`;
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const startTime = formData.get('startTime') as string;
    const endTime = calculateEndTime(startTime, duration);

    const courseData = {
      name: formData.get('name'),
      type: formData.get('type'),
      teacherId: formData.get('teacherId'),
      schedule: {
        days: formData.getAll('days'),
        startTime,
        endTime,
      },
      room: formData.get('room'),
      maxStudents: Number(formData.get('maxStudents')),
      price: Number(formData.get('price')),
      status: formData.get('status'),
    };

    onSubmit(courseData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input
            label="Nombre del Curso"
            name="name"
            required
            defaultValue={course?.name}
            className="border-gray"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-navy">Tipo</label>
          <select
            name="type"
            required
            defaultValue={course?.type}
            className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
          >
            <option value="group">Grupal</option>
            <option value="individual">Individual</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-navy">Profesor</label>
          <select
            name="teacherId"
            required
            defaultValue={course?.teacherId}
            className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
          >
            <option value="">Seleccione un profesor</option>
            {teachers.map(teacher => (
              <option key={teacher.id} value={teacher.id}>
                {teacher.firstName} {teacher.lastName}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-navy mb-2">Días</label>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'].map(day => (
              <label key={day} className="flex items-center">
                <input
                  type="checkbox"
                  name="days"
                  value={day}
                  defaultChecked={course?.schedule.days.includes(day)}
                  className="h-4 w-4 text-primary rounded border-gray focus:ring-primary"
                />
                <span className="ml-2 text-sm text-navy">{day}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <Input
            label="Hora Inicio"
            name="startTime"
            type="time"
            required
            defaultValue={course?.schedule.startTime}
            className="border-gray"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-navy">Duración (minutos)</label>
          <select
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
          >
            <option value="45">45 minutos</option>
            <option value="60">60 minutos</option>
            <option value="90">90 minutos</option>
            <option value="120">120 minutos</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-navy">Sala</label>
          <select
            name="room"
            required
            defaultValue={course?.room}
            className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
          >
            <option value="">Seleccione una sala</option>
            <option value="Sala 101">Sala 101</option>
            <option value="Sala 102">Sala 102</option>
            <option value="Sala 201">Sala 201</option>
          </select>
        </div>

        <div>
          <Input
            label="Cupo Máximo"
            name="maxStudents"
            type="number"
            required
            min="1"
            defaultValue={course?.maxStudents}
            className="border-gray"
          />
        </div>

        <div>
          <Input
            label="Precio"
            name="price"
            type="number"
            required
            min="0"
            defaultValue={course?.price}
            className="border-gray"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-navy">Estado</label>
          <select
            name="status"
            required
            defaultValue={course?.status ?? 'active'}
            className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
          >
            <option value="active">Activo</option>
            <option value="inactive">Inactivo</option>
          </select>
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
          {course ? 'Actualizar Curso' : 'Crear Curso'}
        </Button>
      </div>
    </form>
  );
}