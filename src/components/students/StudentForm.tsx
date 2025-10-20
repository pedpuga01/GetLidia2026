import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Student } from '@/types/student';
import { useStudentStore } from '@/stores/useStudentStore';
import { PersonalInfoForm } from './forms/PersonalInfoForm';
import { AddressForm } from './forms/AddressForm';

type StudentFormProps = {
  student?: Student;
};

export function StudentForm({ student }: StudentFormProps) {
  const navigate = useNavigate();
  const addStudent = useStudentStore((state) => state.addStudent);
  const updateStudent = useStudentStore((state) => state.updateStudent);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const newStudent = {
      firstName: formData.get('firstName') as string,
      lastName: formData.get('lastName') as string,
      secondLastName: formData.get('secondLastName') as string,
      documentId: formData.get('documentId') as string,
      email: formData.get('email') as string,
      birthDate: formData.get('birthDate') as string,
      status: 'active' as const,
      hasGuardian: false,
      enrollmentDate: student?.enrollmentDate || new Date().toISOString(),
      address: {
        street: formData.get('street') as string,
        number: formData.get('number') as string,
        unit: formData.get('unit') as string,
        commune: formData.get('commune') as string,
        region: Number(formData.get('region')),
      },
      courses: student?.courses || [],
      discounts: student?.discounts || [],
    };

    if (student) {
      updateStudent(student.id, newStudent);
    } else {
      addStudent(newStudent);
    }

    navigate('/students');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <PersonalInfoForm student={student} />
      <AddressForm address={student?.address} />

      <div className="flex justify-end gap-4">
        <button
          type="button"
          onClick={() => navigate('/students')}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Guardar
        </button>
      </div>
    </form>
  );
}