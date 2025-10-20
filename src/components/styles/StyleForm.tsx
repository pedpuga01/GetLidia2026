import React from 'react';
import { MusicStyle } from '@/types/musicStyle';

type StyleFormProps = {
  style?: MusicStyle;
  onSubmit: (data: Omit<MusicStyle, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onCancel: () => void;
};

export function StyleForm({ style, onSubmit, onCancel }: StyleFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const data = {
      name: formData.get('name') as string,
      description: formData.get('description') as string,
      difficulty: formData.get('difficulty') as 'high' | 'medium' | 'low',
      requiredClasses: Number(formData.get('requiredClasses')),
    };

    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">
          Nombre del Estilo
        </label>
        <input
          type="text"
          name="name"
          id="name"
          required
          defaultValue={style?.name}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
        />
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700">
          Descripción
        </label>
        <textarea
          name="description"
          id="description"
          rows={3}
          required
          defaultValue={style?.description}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="difficulty" className="block text-sm font-medium text-gray-700">
            Dificultad
          </label>
          <select
            id="difficulty"
            name="difficulty"
            required
            defaultValue={style?.difficulty ?? 'medium'}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          >
            <option value="low">Baja</option>
            <option value="medium">Media</option>
            <option value="high">Alta</option>
          </select>
        </div>

        <div>
          <label htmlFor="requiredClasses" className="block text-sm font-medium text-gray-700">
            Clases Requeridas
          </label>
          <input
            type="number"
            name="requiredClasses"
            id="requiredClasses"
            required
            min="1"
            defaultValue={style?.requiredClasses ?? 5}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          />
        </div>
      </div>

      <div className="flex justify-end gap-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          {style ? 'Actualizar' : 'Crear'}
        </button>
      </div>
    </form>
  );
}