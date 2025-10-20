import React from 'react';
import { Modal } from '@/components/ui/Modal/Modal';
import { StudentForm } from './forms/StudentForm';
import { Student } from '@/types/student';

type StudentModalProps = {
  isOpen: boolean;
  onClose: () => void;
  student?: Student;
  onSubmit: (data: any) => void;
};

export function StudentModal({ isOpen, onClose, student, onSubmit }: StudentModalProps) {
  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose}
      className="max-w-4xl"
    >
      <Modal.Header>
        {student ? 'Editar Alumno' : 'Nuevo Alumno'}
      </Modal.Header>
      
      <Modal.Body>
        <StudentForm 
          student={student}
          onSubmit={(data) => {
            onSubmit(data);
            onClose();
          }}
          onCancel={onClose}
        />
      </Modal.Body>
    </Modal>
  );
}