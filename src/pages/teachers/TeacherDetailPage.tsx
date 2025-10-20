import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Pencil } from 'lucide-react';
import { useTeacherStore } from '@/stores/useTeacherStore';
import { formatCurrency } from '@/lib/formatters';
import { regions } from '@/data/regions';

export function TeacherDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const teacher = useTeacherStore(state => state.teachers.find(t => t.id === id));

  if (!teacher) {
    return <div>Profesor no encontrado</div>;
  }

  const region = regions.find(r => r.id === teacher.address.region);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/teachers')}
            className="inline-flex items-center text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-3xl font-bold text-gray-900">
            {`${teacher.firstName} ${teacher.lastName}`}
          </h1>
        </div>
        <button
          onClick={() => navigate(`/teachers/${id}/edit`)}
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <Pencil className="-ml-1 mr-2 h-5 w-5" />
          Editar Profesor
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Información Personal</h2>
          <dl className="grid grid-cols-1 gap-4">
            <div>
              <dt className="text-sm font-medium text-gray-500">Email</dt>
              <dd className="text-lg text-gray-900">{teacher.email}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Teléfono</dt>
              <dd className="text-lg text-gray-900">{teacher.phone}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">RUT</dt>
              <dd className="text-lg text-gray-900">{teacher.documentId}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Estado</dt>
              <dd>
                <span className={`px-2 inline-flex text-sm font-semibold rounded-full ${
                  teacher.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {teacher.status === 'active' ? 'Activo' : 'Inactivo'}
                </span>
              </dd>
            </div>
          </dl>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Información Profesional</h2>
          <dl className="grid grid-cols-1 gap-4">
            <div>
              <dt className="text-sm font-medium text-gray-500">Especialidades</dt>
              <dd className="mt-1">
                <div className="flex flex-wrap gap-2">
                  {teacher.specialties.map((specialty, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Valor Hora</dt>
              <dd className="text-lg text-gray-900">{formatCurrency(teacher.hourlyRate)}</dd>
            </div>
          </dl>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Dirección</h2>
          <dl className="grid grid-cols-1 gap-4">
            <div>
              <dt className="text-sm font-medium text-gray-500">Calle y Número</dt>
              <dd className="text-lg text-gray-900">
                {`${teacher.address.street} ${teacher.address.number}`}
                {teacher.address.unit && `, ${teacher.address.unit}`}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Comuna</dt>
              <dd className="text-lg text-gray-900">{teacher.address.commune}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Región</dt>
              <dd className="text-lg text-gray-900">{region?.name}</dd>
            </div>
          </dl>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Datos Bancarios</h2>
          <dl className="grid grid-cols-1 gap-4">
            <div>
              <dt className="text-sm font-medium text-gray-500">Banco</dt>
              <dd className="text-lg text-gray-900">{teacher.bankInfo.bank}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Tipo de Cuenta</dt>
              <dd className="text-lg text-gray-900">{teacher.bankInfo.accountType}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Número de Cuenta</dt>
              <dd className="text-lg text-gray-900">{teacher.bankInfo.accountNumber}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}