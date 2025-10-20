import React from 'react';
import { Modal } from '@/components/ui/Modal/Modal';
import { TeacherForm } from './TeacherForm';
import { Teacher } from '@/types/teacher';

type TeacherModalProps = {
  isOpen: boolean;
  onClose: () => void;
  teacher?: Teacher;
  onSubmit: (data: any) => void;
  mode: 'create' | 'edit' | 'view';
};

export function TeacherModal({ isOpen, onClose, teacher, onSubmit, mode }: TeacherModalProps) {
  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose}
      className="max-w-4xl"
    >
      <Modal.Header>
        {mode === 'create' ? 'Nuevo Profesor' : 
         mode === 'edit' ? 'Editar Profesor' : 
         'Detalles del Profesor'}
      </Modal.Header>
      
      <Modal.Body>
        <TeacherForm 
          teacher={teacher}
          onSubmit={onSubmit}
          onCancel={onClose}
          readOnly={mode === 'view'}
        />
      </Modal.Body>
    </Modal>
  );
}