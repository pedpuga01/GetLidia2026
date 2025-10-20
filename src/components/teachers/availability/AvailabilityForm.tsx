import React from 'react';
import { TeacherAvailability } from '@/types/teacher';

type AvailabilityFormProps = {
  availability: TeacherAvailability[];
  onSubmit: (availability: TeacherAvailability[]) => void;
};

const DAYS_OF_WEEK = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'] as const;

export function AvailabilityForm({ availability, onSubmit }: AvailabilityFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const newAvailability: TeacherAvailability[] = [];
    
    DAYS_OF_WEEK.forEach(day => {
      const startTime = formData.get(`${day}-start`) as string;
      const endTime = formData.get(`${day}-end`) as string;
      
      if (startTime && endTime) {
        newAvailability.push({
          id: crypto.randomUUID(),
          dayOfWeek: day,
          startTime,
          endTime,
        });
      }
    });

    onSubmit(newAvailability);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {DAYS_OF_WEEK.map(day => {
        const dayAvailability = availability.find(a => a.dayOfWeek === day);
        
        return (
          <div key={day} className="grid grid-cols-3 gap-4 items-center">
            <div className="text-sm font-medium text-gray-700">{day}</div>
            <div>
              <input
                type="time"
                name={`${day}-start`}
                defaultValue={dayAvailability?.startTime}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              />
            </div>
            <div>
              <input
                type="time"
                name={`${day}-end`}
                defaultValue={dayAvailability?.endTime}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              />
            </div>
          </div>
        );
      })}

      <div className="flex justify-end">
        <button
          type="submit"
          className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          Guardar Disponibilidad
        </button>
      </div>
    </form>
  );
}