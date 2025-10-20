import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useStudentStore } from '@/stores/useStudentStore';
import { formatDate } from '@/lib/dateUtils';
import { regions } from '@/data/regions';

export function StudentDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const student = useStudentStore(state => state.students.find(s => s.id === id));

  if (!student) {
    return <div>Alumno no encontrado</div>;
  }

  const region = regions.find(r => r.id === student.address.region);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/students')}
          className="inline-flex items-center text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-3xl font-bold text-gray-900">
          Detalle del Alumno
        </h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Información Personal</h2>
          <dl className="grid grid-cols-1 gap-4">
            <div>
              <dt className="text-sm font-medium text-gray-500">Nombre Completo</dt>
              <dd className="text-lg text-gray-900">
                {`${student.firstName} ${student.lastName} ${student.secondLastName}`}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">RUT/Pasaporte</dt>
              <dd className="text-lg text-gray-900">{student.documentId}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Email</dt>
              <dd className="text-lg text-gray-900">{student.email}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Fecha de Nacimiento</dt>
              <dd className="text-lg text-gray-900">{formatDate(student.birthDate)}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Estado</dt>
              <dd>
                <span className={`px-2 inline-flex text-sm font-semibold rounded-full ${
                  student.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {student.status === 'active' ? 'Activo' : 'Inactivo'}
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Fecha de Matrícula</dt>
              <dd className="text-lg text-gray-900">{formatDate(student.enrollmentDate)}</dd>
            </div>
          </dl>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Dirección</h2>
          <dl className="grid grid-cols-1 gap-4">
            <div>
              <dt className="text-sm font-medium text-gray-500">Calle y Número</dt>
              <dd className="text-lg text-gray-900">
                {`${student.address.street} ${student.address.number}`}
                {student.address.unit && `, ${student.address.unit}`}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Comuna</dt>
              <dd className="text-lg text-gray-900">{student.address.commune}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Región</dt>
              <dd className="text-lg text-gray-900">{region?.name}</dd>
            </div>
          </dl>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Cursos</h2>
          {student.courses.length > 0 ? (
            <ul className="space-y-4">
              {student.courses.map(course => (
                <li key={course.id} className="border-b pb-4 last:border-0">
                  <div className="font-medium text-gray-900">{course.name}</div>
                  <div className="text-sm text-gray-500">{course.schedule}</div>
                  <div className="text-sm text-gray-500">
                    {new Intl.NumberFormat('es-CL', {
                      style: 'currency',
                      currency: 'CLP'
                    }).format(course.price)}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No hay cursos registrados</p>
          )}
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Descuentos</h2>
          {student.discounts.length > 0 ? (
            <ul className="space-y-4">
              {student.discounts.map(discount => (
                <li key={discount.id} className="border-b pb-4 last:border-0">
                  <div className="font-medium text-gray-900">
                    {discount.amount}{discount.isPercentage ? '%' : ' CLP'}
                  </div>
                  <div className="text-sm text-gray-500">{discount.reason}</div>
                  <div className="text-sm text-gray-500">
                    {formatDate(discount.createdAt)}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No hay descuentos aplicados</p>
          )}
        </div>
      </div>
    </div>
  );
}