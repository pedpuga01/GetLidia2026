import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { CourseList } from '@/components/courses/CourseList';
import { CourseFilters } from '@/components/courses/CourseFilters';
import { CourseStats } from '@/components/courses/CourseStats';
import { useCourseStore } from '@/stores/useCourseStore';
import { Course } from '@/types/course';

export function CoursesPage() {
  const navigate = useNavigate();
  const [status, setStatus] = useState('all');
  const { courses, deleteCourse } = useCourseStore();

  const filteredCourses = courses.filter(course => 
    status === 'all' ? true : course.status === status
  );

  const handleView = (course: Course) => {
    navigate(`/courses/${course.id}`);
  };

  const handleEdit = (course: Course) => {
    navigate(`/courses/${course.id}/edit`);
  };

  const handleDelete = (course: Course) => {
    if (window.confirm('¿Está seguro de eliminar este curso?')) {
      deleteCourse(course.id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Gestión de Cursos</h1>
        <button
          onClick={() => navigate('/courses/new')}
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <Plus className="-ml-1 mr-2 h-5 w-5" />
          Crear Nuevo Curso
        </button>
      </div>

      <CourseStats courses={courses} />

      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <div className="flex justify-between items-center mb-4">
            <CourseFilters status={status} onStatusChange={setStatus} />
          </div>
          <CourseList 
            courses={filteredCourses}
            onView={handleView}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </div>
  );
}