import React from 'react';
import { BarChart, Users, Calendar, CreditCard } from 'lucide-react';

const features = [
  {
    name: 'Gestión de Estudiantes',
    description: 'Administra perfiles, asistencia y progreso académico de forma eficiente.',
    icon: Users,
  },
  {
    name: 'Control Financiero',
    description: 'Automatiza pagos y mantén un registro detallado de ingresos y gastos.',
    icon: CreditCard,
  },
  {
    name: 'Calendario Integrado',
    description: 'Organiza clases y eventos con un sistema de calendario intuitivo.',
    icon: Calendar,
  },
  {
    name: 'Reportes Avanzados',
    description: 'Obtén insights valiosos con reportes detallados y análisis.',
    icon: BarChart,
  },
];

export function Features() {
  return (
    <div className="py-12 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">
            Todo lo que necesitas en un solo lugar
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray lg:mx-auto">
            Lidia ofrece todas las herramientas necesarias para gestionar tu academia de música de manera profesional.
          </p>
        </div>

        <div className="mt-10">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.name} className="pt-6">
                <div className="flow-root bg-white rounded-lg px-6 pb-8">
                  <div className="-mt-6">
                    <div>
                      <span className="inline-flex items-center justify-center p-3 bg-primary rounded-md shadow-lg">
                        <feature.icon className="h-6 w-6 text-white" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-8 text-lg font-medium text-navy tracking-tight">
                      {feature.name}
                    </h3>
                    <p className="mt-5 text-base text-gray">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}