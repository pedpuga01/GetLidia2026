import React, { useState } from 'react';
import { Eye, MessageCircle, CheckCircle, XCircle } from 'lucide-react';
import { PreEnrollment } from '@/types/enrollment';
import { formatDate } from '@/shared/utils/date';
import { Button } from '@/shared/components/ui/Button';
import { PreEnrollmentModal } from './PreEnrollmentModal';
import { EnrollmentConversionModal } from './EnrollmentConversionModal';

type PreEnrollmentListProps = {
  preEnrollments: PreEnrollment[];
  onStatusChange: (id: string, status: string, notes?: string) => void;
};

export function PreEnrollmentList({ preEnrollments, onStatusChange }: PreEnrollmentListProps) {
  const [selectedPreEnrollment, setSelectedPreEnrollment] = useState<PreEnrollment | null>(null);
  const [convertingPreEnrollment, setConvertingPreEnrollment] = useState<PreEnrollment | null>(null);

  const handleConversionSuccess = (preEnrollmentId: string) => {
    onStatusChange(preEnrollmentId, 'converted');
    setConvertingPreEnrollment(null);
  };

  // ... resto del código existente ...

  return (
    <>
      <div className="overflow-x-auto">
        {/* ... tabla existente ... */}
        <Button
          variant="ghost"
          onClick={() => setConvertingPreEnrollment(preEnrollment)}
          icon={CheckCircle}
          className="text-green-600 hover:text-green-700"
        >
          Convertir
        </Button>
      </div>

      {selectedPreEnrollment && (
        <PreEnrollmentModal
          preEnrollment={selectedPreEnrollment}
          onClose={() => setSelectedPreEnrollment(null)}
          onStatusChange={onStatusChange}
        />
      )}

      {convertingPreEnrollment && (
        <EnrollmentConversionModal
          preEnrollment={convertingPreEnrollment}
          onClose={() => setConvertingPreEnrollment(null)}
          onSuccess={() => handleConversionSuccess(convertingPreEnrollment.id)}
        />
      )}
    </>
  );
}