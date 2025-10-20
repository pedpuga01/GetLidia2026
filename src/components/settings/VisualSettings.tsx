import React from 'react';

const colorSchemes = [
  { id: 'blue', name: 'Azul', primary: '#3B82F6', secondary: '#60A5FA' },
  { id: 'green', name: 'Verde', primary: '#10B981', secondary: '#34D399' },
  { id: 'purple', name: 'Morado', primary: '#8B5CF6', secondary: '#A78BFA' },
  { id: 'red', name: 'Rojo', primary: '#EF4444', secondary: '#F87171' },
];

export function VisualSettings() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-medium text-gray-900">Personalización Visual</h2>
        <p className="mt-1 text-sm text-gray-500">
          Personaliza los colores y el aspecto visual de la plataforma
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Esquema de Colores</label>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {colorSchemes.map((scheme) => (
            <div
              key={scheme.id}
              className="relative flex cursor-pointer rounded-lg border p-4 hover:border-indigo-500 focus:outline-none"
            >
              <div className="flex w-full items-center justify-between">
                <div className="flex items-center">
                  <div className="text-sm">
                    <p className="font-medium text-gray-900">{scheme.name}</p>
                    <div className="mt-2 flex gap-2">
                      <div
                        className="h-6 w-6 rounded-full"
                        style={{ backgroundColor: scheme.primary }}
                      />
                      <div
                        className="h-6 w-6 rounded-full"
                        style={{ backgroundColor: scheme.secondary }}
                      />
                    </div>
                  </div>
                </div>
                <input
                  type="radio"
                  name="color-scheme"
                  value={scheme.id}
                  className="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-500"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Logo de la Academia</label>
        <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-300 px-6 py-10">
          <div className="text-center">
            <div className="mt-4 flex text-sm text-gray-600">
              <label
                htmlFor="file-upload"
                className="relative cursor-pointer rounded-md bg-white font-medium text-indigo-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-500 focus-within:ring-offset-2 hover:text-indigo-500"
              >
                <span>Subir un archivo</span>
                <input id="file-upload" name="file-upload" type="file" className="sr-only" />
              </label>
              <p className="pl-1">o arrastra y suelta</p>
            </div>
            <p className="text-xs text-gray-500">PNG, JPG, GIF hasta 10MB</p>
          </div>
        </div>
      </div>

      <div className="pt-6">
        <button
          type="submit"
          className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          Guardar Cambios
        </button>
      </div>
    </div>
  );
}