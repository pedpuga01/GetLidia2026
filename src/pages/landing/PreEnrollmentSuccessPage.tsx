import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import { Button } from '@/shared/components/ui/Button';

export function PreEnrollmentSuccessPage() {
  return (
    <div className="min-h-screen bg-light flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <div className="text-center">
            <CheckCircle className="mx-auto h-12 w-12 text-green-500" />
            <h2 className="mt-6 text-3xl font-extrabold text-navy">
              ¡Registro Exitoso!
            </h2>
            <p className="mt-2 text-sm text-gray">
              Hemos recibido tu solicitud de prematrícula. Nos contactaremos contigo pronto para continuar con el proceso.
            </p>
            <div className="mt-6">
              <Link to="/">
                <Button
                  variant="outline"
                  icon={ArrowLeft}
                >
                  Volver al Inicio
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}