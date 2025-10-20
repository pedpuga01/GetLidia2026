import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useCourseStore } from '@/stores/useCourseStore';
import { CourseForm } from '@/components/courses/CourseForm';

export function CourseFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = useCourseStore(state => state.courses.find(c => c.id === id));
  const isEditing = Boolean(id && id !== 'new');

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/courses')}
          className="inline-flex items-center text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-3xl font-bold text-gray-900">
          {isEditing ? 'Editar Curso' : 'Nuevo Curso'}
        </h1>
      </div>

      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <CourseForm course={course} />
        </div>
      </div>
    </div>
  );
}