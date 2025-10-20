import React from 'react';
import { Teacher } from '@/types/teacher';
import { formatCurrency } from '@/lib/formatters';

type RateUpdateFormProps = {
  teacher: Teacher;
  onSubmit: (newRate: number, reason: string) => void;
};

export function RateUpdateForm({ teacher, onSubmit }: RateUpdateFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newRate = Number(formData.get('newRate'));
    const reason = formData.get('reason') as string;

    if (newRate <= 0) {
      alert('El valor hora debe ser mayor a 0');
      return;
    }

    onSubmit(newRate, reason);
    e.currentTarget.reset();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="currentRate" className="block text-sm font-medium text-gray-700">
          Valor Hora Actual
        </label>
        <input
          type="text"
          id="currentRate"
          value={formatCurrency(teacher.hourlyRate)}
          disabled
          className="mt-1 block w-full rounded-md border-gray-300 bg-gray-50 shadow-sm sm:text-sm"
        />
      </div>

      <div>
        <label htmlFor="newRate" className="block text-sm font-medium text-gray-700">
          Nuevo Valor Hora
        </label>
        <input
          type="number"
          name="newRate"
          id="newRate"
          required
          min="1"
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
        />
      </div>

      <div>
        <label htmlFor="reason" className="block text-sm font-medium text-gray-700">
          Razón del Cambio
        </label>
        <input
          type="text"
          name="reason"
          id="reason"
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
        />
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          Actualizar Valor Hora
        </button>
      </div>
    </form>
  );
}