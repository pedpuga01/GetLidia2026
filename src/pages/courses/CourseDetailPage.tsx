import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Pencil } from 'lucide-react';
import { useCourseStore } from '@/stores/useCourseStore';
import { formatCurrency } from '@/lib/formatters';

export function CourseDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = useCourseStore(state => state.courses.find(c => c.id === id));

  if (!course) {
    return <div>Curso no encontrado</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/courses')}
            className="inline-flex items-center text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-3xl font-bold text-gray-900">
            {course.name}
          </h1>
        </div>
        <button
          onClick={() => navigate(`/courses/${id}/edit`)}
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <Pencil className="-ml-1 mr-2 h-5 w-5" />
          Editar Curso
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Información del Curso</h2>
          <dl className="grid grid-cols-1 gap-4">
            <div>
              <dt className="text-sm font-medium text-gray-500">Tipo</dt>
              <dd className="text-lg text-gray-900">
                {course.type === 'group' ? 'Grupal' : 'Individual'}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Sala</dt>
              <dd className="text-lg text-gray-900">{course.room}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Precio</dt>
              <dd className="text-lg text-gray-900">{formatCurrency(course.price)}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Estado</dt>
              <dd>
                <span className={`px-2 inline-flex text-sm font-semibold rounded-full ${
                  course.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {course.status === 'active' ? 'Activo' : 'Inactivo'}
                </span>
              </dd>
            </div>
          </dl>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Horario</h2>
          <dl className="grid grid-cols-1 gap-4">
            <div>
              <dt className="text-sm font-medium text-gray-500">Días</dt>
              <dd className="text-lg text-gray-900">
                {course.schedule.days.join(', ')}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Horario</dt>
              <dd className="text-lg text-gray-900">
                {course.schedule.startTime} - {course.schedule.endTime}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Cupo Máximo</dt>
              <dd className="text-lg text-gray-900">{course.maxStudents} estudiantes</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}