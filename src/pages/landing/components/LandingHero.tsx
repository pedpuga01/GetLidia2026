import React from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';

export function LandingHero() {
  return (
    <div className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 pb-8 sm:pb-16 md:pb-20 lg:w-full lg:pb-28 xl:pb-32">
          <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl tracking-tight font-extrabold text-navy sm:text-5xl md:text-6xl">
                <span className="block">Gestiona tu academia</span>
                <span className="block text-primary">de manera profesional</span>
              </h1>
              <p className="mt-3 text-base text-gray sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                Lidia te ayuda a administrar tu academia de música con herramientas profesionales, 
                permitiéndote enfocarte en lo que realmente importa: tus estudiantes.
              </p>
              
              <div className="mt-8 space-y-4">
                {[
                  'Gestión integral de estudiantes y profesores',
                  'Control financiero y pagos automatizados',
                  'Seguimiento del progreso académico',
                  'Reportes detallados y análisis'
                ].map((benefit) => (
                  <div key={benefit} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span className="ml-2 text-gray">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex justify-center lg:justify-start gap-4">
                <button className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-primary hover:bg-primary-dark">
                  Comenzar ahora
                  <ArrowRight className="ml-2 h-5 w-5" />
                </button>
                <button className="inline-flex items-center px-6 py-3 border border-gray text-base font-medium rounded-md text-gray hover:bg-light">
                  Ver demo
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}