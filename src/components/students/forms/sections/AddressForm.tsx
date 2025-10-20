import React from 'react';
import { regions } from '@/data/regions';

type AddressFormProps = {
  address?: {
    street: string;
    number: string;
    unit?: string;
    commune: string;
    region: number;
  };
};

export function AddressForm({ address }: AddressFormProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-lg font-medium text-gray-900">Dirección</h2>
      
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="street" className="block text-sm font-medium text-gray-700">
            Calle
          </label>
          <input
            type="text"
            name="street"
            id="street"
            required
            defaultValue={address?.street}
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
            required
            defaultValue={address?.number}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          />
        </div>

        <div>
          <label htmlFor="unit" className="block text-sm font-medium text-gray-700">
            Departamento/Casa
          </label>
          <input
            type="text"
            name="unit"
            id="unit"
            defaultValue={address?.unit}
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
            required
            defaultValue={address?.commune}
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
            required
            defaultValue={address?.region}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          >
            <option value="">Seleccione una región</option>
            {regions.map(region => (
              <option key={region.id} value={region.id}>
                {region.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}