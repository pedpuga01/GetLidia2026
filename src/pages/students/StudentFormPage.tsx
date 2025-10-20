import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useStudentStore } from '@/stores/useStudentStore';
import { StudentForm } from '@/components/students/forms/StudentForm';
import { Button } from '@/shared/components/ui/Button';

export function StudentFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { students } = useStudentStore();
  const student = id ? students.find(s => s.id === id) : undefined;
  const isEditing = Boolean(student);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          onClick={() => navigate('/admin/students')}
          icon={ArrowLeft}
        >
          Volver
        </Button>
        <h1 className="text-3xl font-bold text-navy">
          {isEditing ? 'Editar Alumno' : 'Nuevo Alumno'}
        </h1>
      </div>

      <div className="bg-white shadow-sm rounded-lg">
        <div className="p-6">
          <StudentForm student={student} />
        </div>
      </div>
    </div>
  );
}