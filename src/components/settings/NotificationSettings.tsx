import React from 'react';

const notificationTypes = [
  {
    id: 'payments',
    name: 'Pagos',
    description: 'Notificaciones relacionadas con pagos pendientes y vencidos',
    options: [
      { id: 'payment_due', name: 'Pagos próximos a vencer' },
      { id: 'payment_overdue', name: 'Pagos vencidos' },
      { id: 'payment_received', name: 'Pagos recibidos' },
    ],
  },
  {
    id: 'courses',
    name: 'Cursos',
    description: 'Notificaciones sobre cambios en los cursos',
    options: [
      { id: 'course_start', name: 'Inicio de curso' },
      { id: 'course_end', name: 'Fin de curso' },
      { id: 'course_changes', name: 'Cambios en el horario' },
    ],
  },
  {
    id: 'students',
    name: 'Alumnos',
    description: 'Notificaciones sobre la actividad de los alumnos',
    options: [
      { id: 'student_absence', name: 'Ausencias' },
      { id: 'student_enrollment', name: 'Nuevas matrículas' },
      { id: 'student_withdrawal', name: 'Retiros' },
    ],
  },
];

export function NotificationSettings() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-medium text-gray-900">Preferencias de Notificaciones</h2>
        <p className="mt-1 text-sm text-gray-500">
          Configura qué notificaciones deseas recibir y cómo recibirlas
        </p>
      </div>

      <div className="space-y-4">
        {notificationTypes.map((type) => (
          <div key={type.id} className="rounded-lg border border-gray-200 p-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-base font-medium text-gray-900">{type.name}</h3>
                <p className="mt-1 text-sm text-gray-500">{type.description}</p>
              </div>
              <div className="ml-4 flex items-center">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div className="mt-4 space-y-4">
              {type.options.map((option) => (
                <div key={option.id} className="flex items-start">
                  <div className="flex h-5 items-center">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="ml-3">
                    <label className="text-sm font-medium text-gray-700">{option.name}</label>
                    <div className="mt-2 flex gap-4">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="ml-2 text-sm text-gray-500">Email</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="ml-2 text-sm text-gray-500">WhatsApp</span>
                      </label>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="pt-6">
        <button
          type="submit"
          className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          Guardar Preferencias
        </button>
      </div>
    </div>
  );
}