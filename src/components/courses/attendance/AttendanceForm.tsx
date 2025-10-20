import React from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { AttendanceStatus } from '@/types/course';

type AttendanceFormProps = {
  courseId: string;
  students: Array<{
    id: string;
    firstName: string;
    lastName: string;
  }>;
  onSubmit: (data: {
    date: string;
    records: Array<{
      studentId: string;
      status: AttendanceStatus;
      notes?: string;
    }>;
  }) => void;
  onCancel: () => void;
};

export function AttendanceForm({ courseId, students, onSubmit, onCancel }: AttendanceFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const records = students.map(student => ({
      studentId: student.id,
      status: formData.get(`status-${student.id}`) as AttendanceStatus,
      notes: formData.get(`notes-${student.id}`) as string,
    }));

    onSubmit({
      date: formData.get('date') as string,
      records,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Input
          label="Fecha"
          name="date"
          type="date"
          required
          defaultValue={new Date().toISOString().split('T')[0]}
          className="border-gray"
        />
      </div>

      <div className="space-y-4">
        {students.map(student => (
          <div key={student.id} className="p-4 bg-light rounded-lg">
            <div className="font-medium text-navy mb-2">
              {student.firstName} {student.lastName}
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-navy">Estado</label>
                <select
                  name={`status-${student.id}`}
                  required
                  className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
                >
                  <option value="present">Presente</option>
                  <option value="justified_absence">Ausencia Justificada</option>
                  <option value="unjustified_absence">Ausencia No Justificada</option>
                </select>
              </div>
              <Input
                label="Notas"
                name={`notes-${student.id}`}
                className="border-gray"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end gap-4">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
        >
          Cancelar
        </Button>
        <Button type="submit">
          Registrar Asistencia
        </Button>
      </div>
    </form>
  );
}