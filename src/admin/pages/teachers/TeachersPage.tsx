import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { TeacherList } from '@/components/teachers/TeacherList';
import { TeacherFilters } from '@/components/teachers/TeacherFilters';
import { TeacherStats } from '@/components/teachers/TeacherStats';
import { TeacherModal } from '@/components/teachers/TeacherModal';
import { useTeacherStore } from '@/stores/useTeacherStore';
import { Teacher } from '@/types/teacher';
import { Button } from '@/shared/components/ui/Button';
import { useToast } from '@/shared/hooks/useToast';

export function TeachersPage() {
  const [status, setStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | undefined>();
  const [modalMode, setModalMode] = useState<'create' | 'edit' | 'view'>('create');
  
  const { teachers, addTeacher, updateTeacher, deleteTeacher } = useTeacherStore();
  const toast = useToast();

  const filteredTeachers = teachers.filter(teacher => {
    const matchesStatus = status === 'all' ? true : teacher.status === status;
    const matchesSearch = searchTerm === '' ? true : 
      `${teacher.firstName} ${teacher.lastName}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleCreateTeacher = () => {
    setSelectedTeacher(undefined);
    setModalMode('create');
    setShowModal(true);
  };

  const handleViewTeacher = (teacher: Teacher) => {
    setSelectedTeacher(teacher);
    setModalMode('view');
    setShowModal(true);
  };

  const handleEditTeacher = (teacher: Teacher) => {
    setSelectedTeacher(teacher);
    setModalMode('edit');
    setShowModal(true);
  };

  const handleDeleteTeacher = async (teacher: Teacher) => {
    if (window.confirm('¿Está seguro de eliminar este profesor? Esta acción no se puede deshacer.')) {
      try {
        await deleteTeacher(teacher.id);
        toast.success({
          title: 'Profesor eliminado',
          message: 'El profesor ha sido eliminado correctamente'
        });
      } catch (error) {
        toast.error({
          title: 'Error',
          message: 'No se pudo eliminar el profesor'
        });
      }
    }
  };

  const handleSubmit = async (data: any) => {
    try {
      if (modalMode === 'create') {
        await addTeacher(data);
        toast.success({
          title: 'Profesor creado',
          message: 'El profesor ha sido registrado correctamente'
        });
      } else if (modalMode === 'edit' && selectedTeacher) {
        await updateTeacher(selectedTeacher.id, data);
        toast.success({
          title: 'Profesor actualizado',
          message: 'Los datos han sido actualizados correctamente'
        });
      }
      setShowModal(false);
    } catch (error) {
      toast.error({
        title: 'Error',
        message: (error as Error).message
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-navy">Gestión de Profesores</h1>
        <Button
          onClick={handleCreateTeacher}
          icon={Plus}
        >
          Nuevo Profesor
        </Button>
      </div>

      <TeacherStats teachers={teachers} />

      <div className="bg-white shadow-sm rounded-lg">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <div className="flex gap-4 items-center flex-1 max-w-lg">
              <TeacherFilters status={status} onStatusChange={setStatus} />
              <input
                type="text"
                placeholder="Buscar profesor..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
              />
            </div>
          </div>
          <TeacherList 
            teachers={filteredTeachers}
            onView={handleViewTeacher}
            onEdit={handleEditTeacher}
            onDelete={handleDeleteTeacher}
          />
        </div>
      </div>

      <TeacherModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        teacher={selectedTeacher}
        onSubmit={handleSubmit}
        mode={modalMode}
      />
    </div>
  );
}