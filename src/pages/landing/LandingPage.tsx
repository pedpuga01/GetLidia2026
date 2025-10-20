import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LandingHero } from './components/LandingHero';
import { Features } from './components/Features';

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen font-primary">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-primary">Lidia</span>
            </div>
            <div className="flex items-center">
              <button
                onClick={() => navigate('/login')}
                className="ml-8 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
              >
                Iniciar Sesión
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main>
        <LandingHero />
        <Features />
      </main>

      <footer className="bg-navy py-12 text-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p>&copy; {new Date().getFullYear()} Lidia. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}