import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useStudentStore } from '@/stores/useStudentStore';
import { StudentTable } from '@/components/students/table/StudentTable';
import { StudentFilterBar } from '@/components/students/filters/StudentFilterBar';
import { StudentStats } from '@/components/students/StudentStats';
import { StudentModal } from '@/components/students/StudentModal';
import { Button } from '@/shared/components/ui/Button';
import { useToast } from '@/shared/hooks/useToast';

export function StudentsPage() {
  const navigate = useNavigate();
  const { students, addStudent } = useStudentStore();
  const [showModal, setShowModal] = useState(false);
  const toast = useToast();

  const handleCreateStudent = async (data: any) => {
    try {
      await addStudent(data);
      toast.success({
        title: 'Alumno creado',
        message: 'El alumno se ha registrado correctamente'
      });
      setShowModal(false);
    } catch (error) {
      toast.error({
        title: 'Error',
        message: (error as Error).message
      });
    }
  };

  const handleViewStudent = (id: string) => {
    navigate(`/admin/students/${id}`);
  };

  const handleEditStudent = (id: string) => {
    navigate(`/admin/students/${id}/edit`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-navy">Gestión de Alumnos</h1>
        <Button 
          onClick={() => setShowModal(true)}
          icon={Plus}
        >
          Nuevo Alumno
        </Button>
      </div>

      <StudentStats students={students} />

      <div className="bg-white shadow-sm rounded-lg">
        <div className="p-6">
          <StudentFilterBar
            students={students}
            onSearch={() => {}}
            onFilter={() => {}}
          />

          <div className="mt-6">
            <StudentTable
              students={students}
              onView={handleViewStudent}
              onEdit={handleEditStudent}
            />
          </div>
        </div>
      </div>

      <StudentModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleCreateStudent}
      />
    </div>
  );
}