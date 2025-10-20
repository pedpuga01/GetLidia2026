import React from 'react';
import { Modal } from '@/components/ui/Modal/Modal';
import { CourseForm } from './CourseForm';
import { Course } from '@/types/course';

type CourseModalProps = {
  isOpen: boolean;
  onClose: () => void;
  course?: Course | null;
  onSubmit: (data: any) => void;
};

export function CourseModal({ isOpen, onClose, course, onSubmit }: CourseModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <Modal.Header>
        {course ? 'Editar Curso' : 'Nuevo Curso'}
      </Modal.Header>
      <Modal.Body>
        <CourseForm
          course={course}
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