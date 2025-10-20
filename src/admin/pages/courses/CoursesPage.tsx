import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { CourseList } from '@/components/courses/CourseList';
import { CourseFilters } from '@/components/courses/CourseFilters';
import { CourseStats } from '@/components/courses/CourseStats';
import { CourseModal } from '@/components/courses/CourseModal';
import { useCourseStore } from '@/stores/useCourseStore';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/shared/hooks/useToast';
import { Course } from '@/types/course';

export function CoursesPage() {
  const [showModal, setShowModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [status, setStatus] = useState('all');
  
  const { courses, fetchCourses, addCourse, updateCourse, deleteCourse } = useCourseStore();
  const toast = useToast();

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const filteredCourses = courses.filter(course => 
    status === 'all' ? true : course.status === status
  );

  const handleSubmit = async (data: any) => {
    try {
      if (editingCourse) {
        await updateCourse(editingCourse.id, data);
        toast.success({
          title: 'Curso actualizado',
          message: 'El curso se ha actualizado correctamente'
        });
      } else {
        await addCourse(data);
        toast.success({
          title: 'Curso creado',
          message: 'El curso se ha creado correctamente'
        });
      }
      setShowModal(false);
      setEditingCourse(null);
    } catch (error) {
      toast.error({
        title: 'Error',
        message: (error as Error).message
      });
    }
  };

  const handleDelete = async (course: Course) => {
    if (window.confirm('¿Está seguro de eliminar este curso? Esta acción no se puede deshacer.')) {
      try {
        await deleteCourse(course.id);
        toast.success({
          title: 'Curso eliminado',
          message: 'El curso ha sido eliminado correctamente'
        });
      } catch (error) {
        toast.error({
          title: 'Error',
          message: 'No se pudo eliminar el curso'
        });
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-navy">Gestión de Cursos</h1>
        <Button
          onClick={() => {
            setEditingCourse(null);
            setShowModal(true);
          }}
          icon={Plus}
        >
          Nuevo Curso
        </Button>
      </div>

      <CourseStats courses={courses} />

      <div className="bg-white shadow-sm rounded-lg">
        <div className="p-6">
          <CourseFilters
            status={status}
            onStatusChange={setStatus}
          />

          <div className="mt-6">
            <CourseList
              courses={filteredCourses}
              onEdit={(course) => {
                setEditingCourse(course);
                setShowModal(true);
              }}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </div>

      <CourseModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingCourse(null);
        }}
        course={editingCourse}
        onSubmit={handleSubmit}
      />
    </div>
  );
}