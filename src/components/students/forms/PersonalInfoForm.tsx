import React from 'react';
import { Student } from '@/types/student';

type PersonalInfoFormProps = {
  student?: Student;
};

export function PersonalInfoForm({ student }: PersonalInfoFormProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-lg font-medium text-gray-900">Información Personal</h2>
      
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
            Nombres
          </label>
          <input
            type="text"
            name="firstName"
            id="firstName"
            required
            defaultValue={student?.firstName}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          />
        </div>

        <div>
          <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
            Apellido Paterno
          </label>
          <input
            type="text"
            name="lastName"
            id="lastName"
            required
            defaultValue={student?.lastName}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          />
        </div>

        <div>
          <label htmlFor="secondLastName" className="block text-sm font-medium text-gray-700">
            Apellido Materno
          </label>
          <input
            type="text"
            name="secondLastName"
            id="secondLastName"
            required
            defaultValue={student?.secondLastName}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          />
        </div>

        <div>
          <label htmlFor="documentId" className="block text-sm font-medium text-gray-700">
            RUT/Pasaporte
          </label>
          <input
            type="text"
            name="documentId"
            id="documentId"
            required
            defaultValue={student?.documentId}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Correo Electrónico
          </label>
          <input
            type="email"
            name="email"
            id="email"
            required
            defaultValue={student?.email}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          />
        </div>

        <div>
          <label htmlFor="birthDate" className="block text-sm font-medium text-gray-700">
            Fecha de Nacimiento
          </label>
          <input
            type="date"
            name="birthDate"
            id="birthDate"
            required
            defaultValue={student?.birthDate}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          />
        </div>
      </div>
    </div>
  );
}