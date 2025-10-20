import React, { useState } from 'react';
import { Modal } from '@/shared/components/ui/Modal/Modal';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { PreEnrollment } from '@/types/enrollment';
import { formatDate } from '@/shared/utils/date';

type PreEnrollmentModalProps = {
  preEnrollment: PreEnrollment;
  onClose: () => void;
  onStatusChange: (id: string, status: string, notes?: string) => void;
};

export function PreEnrollmentModal({ 
  preEnrollment, 
  onClose,
  onStatusChange 
}: PreEnrollmentModalProps) {
  const [notes, setNotes] = useState(preEnrollment.notes || '');

  const handleStatusChange = (status: string) => {
    onStatusChange(preEnrollment.id, status, notes);
    onClose();
  };

  return (
    <Modal isOpen={true} onClose={onClose}>
      <Modal.Header>Detalles de Prematrícula</Modal.Header>
      
      <Modal.Body>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-medium text-navy">Información del Estudiante</h3>
            <dl className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-sm font-medium text-gray">Nombre Completo</dt>
                <dd className="text-sm text-navy">
                  {preEnrollment.studentInfo.firstName} {preEnrollment.studentInfo.lastName} {preEnrollment.studentInfo.secondLastName}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray">RUT</dt>
                <dd className="text-sm text-navy">{preEnrollment.studentInfo.documentId}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray">Email</dt>
                <dd className="text-sm text-navy">{preEnrollment.studentInfo.email}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray">Teléfono</dt>
                <dd className="text-sm text-navy">{preEnrollment.studentInfo.phone || '-'}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray">Fecha de Nacimiento</dt>
                <dd className="text-sm text-navy">{formatDate(preEnrollment.studentInfo.birthDate)}</dd>
              </div>
            </dl>
          </div>

          {preEnrollment.guardianInfo && (
            <div>
              <h3 className="text-lg font-medium text-navy">Información del Apoderado</h3>
              <dl className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <dt className="text-sm font-medium text-gray">Nombre Completo</dt>
                  <dd className="text-sm text-navy">
                    {preEnrollment.guardianInfo.firstName} {preEnrollment.guardianInfo.lastName} {preEnrollment.guardianInfo.secondLastName}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray">RUT</dt>
                  <dd className="text-sm text-navy">{preEnrollment.guardianInfo.documentId}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray">Email</dt>
                  <dd className="text-sm text-navy">{preEnrollment.guardianInfo.email}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray">Teléfono</dt>
                  <dd className="text-sm text-navy">{preEnrollment.guardianInfo.phone}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray">Relación</dt>
                  <dd className="text-sm text-navy">{preEnrollment.guardianInfo.relationship}</dd>
                </div>
              </dl>
            </div>
          )}

          <div>
            <h3 className="text-lg font-medium text-navy">Preferencias de Curso</h3>
            <dl className="mt-2 grid grid-cols-1 gap-4">
              <div>
                <dt className="text-sm font-medium text-gray">Tipo de Curso</dt>
                <dd className="text-sm text-navy">{preEnrollment.coursePreference.courseType}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray">Días Preferidos</dt>
                <dd className="text-sm text-navy">
                  {preEnrollment.coursePreference.schedule.preferredDays.join(', ')}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray">Horario Preferido</dt>
                <dd className="text-sm text-navy">
                  {preEnrollment.coursePreference.schedule.preferredTimeSlot}
                </dd>
              </div>
              {preEnrollment.coursePreference.comments && (
                <div>
                  <dt className="text-sm font-medium text-gray">Comentarios</dt>
                  <dd className="text-sm text-navy">{preEnrollment.coursePreference.comments}</dd>
                </div>
              )}
            </dl>
          </div>

          <div>
            <Input
              label="Notas"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              as="textarea"
              rows={3}
            />
          </div>
        </div>
      </Modal.Body>

      <Modal.Footer>
        {preEnrollment.status === 'pending' && (
          <>
            <Button
              variant="outline"
              onClick={() => handleStatusChange('contacted')}
            >
              Marcar como Contactado
            </Button>
            <Button
              variant="primary"
              onClick={() => handleStatusChange('converted')}
            >
              Convertir a Matrícula
            </Button>
            <Button
              variant="danger"
              onClick={() => handleStatusChange('cancelled')}
            >
              Cancelar Prematrícula
            </Button>
          </>
        )}
        <Button variant="outline" onClick={onClose}>
          Cerrar
        </Button>
      </Modal.Footer>
    </Modal>
  );
}