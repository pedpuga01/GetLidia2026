import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function TeacherDocumentsPage() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/teachers')}
          className="inline-flex items-center text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-3xl font-bold text-gray-900">
          Documentos de Profesores
        </h1>
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        <p className="text-gray-500">Módulo en desarrollo</p>
      </div>
    </div>
  );
}