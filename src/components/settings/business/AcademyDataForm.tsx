import React from 'react';
import { AddressForm } from './AddressForm';

export function AcademyDataForm() {
  return (
    <form className="space-y-6">
      <div>
        <h2 className="text-lg font-medium text-gray-900">Datos de la Academia</h2>
        <p className="mt-1 text-sm text-gray-500">
          Información general y legal de tu academia
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="col-span-2">
          <label htmlFor="commercialName" className="block text-sm font-medium text-gray-700">
            Nombre Comercial
          </label>
          <input
            type="text"
            name="commercialName"
            id="commercialName"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          />
        </div>

        <div className="col-span-2">
          <label htmlFor="legalName" className="block text-sm font-medium text-gray-700">
            Razón Social
          </label>
          <input
            type="text"
            name="legalName"
            id="legalName"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          />
        </div>

        <div>
          <label htmlFor="rut" className="block text-sm font-medium text-gray-700">
            RUT
          </label>
          <input
            type="text"
            name="rut"
            id="rut"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          />
        </div>
      </div>

      <AddressForm />

      <div className="border-t border-gray-200 pt-6">
        <h3 className="text-lg font-medium text-gray-900">Datos del Administrador</h3>
        
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="adminFirstName" className="block text-sm font-medium text-gray-700">
              Nombres
            </label>
            <input
              type="text"
              name="adminFirstName"
              id="adminFirstName"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
          </div>

          <div>
            <label htmlFor="adminLastName" className="block text-sm font-medium text-gray-700">
              Apellidos
            </label>
            <input
              type="text"
              name="adminLastName"
              id="adminLastName"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
          </div>

          <div>
            <label htmlFor="adminEmail" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              name="adminEmail"
              id="adminEmail"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
          </div>

          <div>
            <label htmlFor="adminPhone" className="block text-sm font-medium text-gray-700">
              Teléfono
            </label>
            <input
              type="tel"
              name="adminPhone"
              id="adminPhone"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          Guardar Cambios
        </button>
      </div>
    </form>
  );
}