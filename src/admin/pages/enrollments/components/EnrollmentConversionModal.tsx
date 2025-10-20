import React from 'react';
import { Modal } from '@/shared/components/ui/Modal/Modal';
import { PreEnrollment } from '@/types/enrollment';
import { EnrollmentConversionForm } from './EnrollmentConversionForm';

type EnrollmentConversionModalProps = {
  preEnrollment: PreEnrollment;
  onClose: () => void;
  onSuccess: () => void;
};

export function EnrollmentConversionModal({
  preEnrollment,
  onClose,
  onSuccess
}: EnrollmentConversionModalProps) {
  return (
    <Modal isOpen={true} onClose={onClose} className="max-w-3xl">
      <Modal.Header>Convertir a Matrícula</Modal.Header>
      
      <Modal.Body>
        <EnrollmentConversionForm
          preEnrollment={preEnrollment}
          onSuccess={onSuccess}
          onCancel={onClose}
        />
      </Modal.Body>
    </Modal>
  );
}