import React from 'react';
import { PreEnrollmentForm } from './PreEnrollmentForm';
import { Music } from 'lucide-react';

export function PreEnrollmentPage() {
  return (
    <div className="min-h-screen bg-light">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Music className="h-8 w-8 text-primary" />
              <span className="ml-2 text-2xl font-bold text-navy">Lidia</span>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow-sm rounded-lg p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-navy">Prematrícula</h1>
            <p className="mt-2 text-gray">
              Complete el formulario para iniciar su proceso de matrícula
            </p>
          </div>

          <PreEnrollmentForm />
        </div>
      </main>

      <footer className="bg-navy py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-light">
            <p>&copy; {new Date().getFullYear()} Lidia. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}