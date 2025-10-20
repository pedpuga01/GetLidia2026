import React from 'react';
import { Bell, X } from 'lucide-react';
import { formatDate } from '@/shared/utils/date';
import { Button } from '@/shared/components/ui/Button';

type EnrollmentNotificationProps = {
  enrollment: {
    id: string;
    studentInfo: {
      firstName: string;
      lastName: string;
      email: string;
      phone?: string;
    };
    coursePreference: {
      courseType: string;
      schedule: {
        preferredDays: string[];
        preferredTimeSlot: string;
      };
    };
    createdAt: string;
  };
  onClose: () => void;
  onView: () => void;
};

export function EnrollmentNotification({ enrollment, onClose, onView }: EnrollmentNotificationProps) {
  return (
    <div className="fixed bottom-4 right-4 w-96 bg-white rounded-lg shadow-lg border-l-4 border-primary p-4">
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <Bell className="h-6 w-6 text-primary" />
        </div>
        <div className="ml-3 w-0 flex-1">
          <p className="text-sm font-medium text-navy">
            Nueva Prematrícula
          </p>
          <p className="mt-1 text-sm text-gray">
            {enrollment.studentInfo.firstName} {enrollment.studentInfo.lastName}
          </p>
          <p className="mt-1 text-sm text-gray">
            Curso: {enrollment.coursePreference.courseType}
          </p>
          <div className="mt-4 flex gap-3">
            <Button
              size="sm"
              onClick={onView}
            >
              Ver Detalles
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={onClose}
            >
              Cerrar
            </Button>
          </div>
        </div>
        <div className="ml-4 flex-shrink-0 flex">
          <button
            className="bg-white rounded-md inline-flex text-gray hover:text-navy"
            onClick={onClose}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}