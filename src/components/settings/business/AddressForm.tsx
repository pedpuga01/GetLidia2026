import React from 'react';
import { regions } from '@/data/regions';

export function AddressForm() {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900">Dirección</h3>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="col-span-2">
          <label htmlFor="street" className="block text-sm font-medium text-gray-700">
            Calle
          </label>
          <input
            type="text"
            name="street"
            id="street"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          />
        </div>

        <div>
          <label htmlFor="number" className="block text-sm font-medium text-gray-700">
            Número
          </label>
          <input
            type="text"
            name="number"
            id="number"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          />
        </div>

        <div>
          <label htmlFor="unit" className="block text-sm font-medium text-gray-700">
            Oficina/Depto
          </label>
          <input
            type="text"
            name="unit"
            id="unit"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          />
        </div>

        <div>
          <label htmlFor="commune" className="block text-sm font-medium text-gray-700">
            Comuna
          </label>
          <input
            type="text"
            name="commune"
            id="commune"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          />
        </div>

        <div>
          <label htmlFor="region" className="block text-sm font-medium text-gray-700">
            Región
          </label>
          <select
            id="region"
            name="region"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          >
            <option value="">Seleccione una región</option>
            {regions.map(region => (
              <option key={region.id} value={region.id}>{region.name}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}