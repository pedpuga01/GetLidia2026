import React from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useStudentStore } from '@/stores/useStudentStore';
import { useCourseStore } from '@/stores/useCourseStore';
import { formatCurrency } from '@/shared/utils/currency';

type PaymentFormProps = {
  onSubmit: (data: any) => void;
  onCancel: () => void;
  initialData?: any;
};

export function PaymentForm({ onSubmit, onCancel, initialData }: PaymentFormProps) {
  const { students } = useStudentStore();
  const { courses } = useCourseStore();
  const [selectedCourse, setSelectedCourse] = React.useState(initialData?.courseId || '');

  const selectedCourseData = courses.find(c => c.id === selectedCourse);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const paymentData = {
      studentId: formData.get('studentId'),
      courseId: formData.get('courseId'),
      amount: Number(formData.get('amount')),
      dueDate: formData.get('dueDate'),
      status: formData.get('status'),
      paymentMethod: formData.get('paymentMethod'),
      notes: formData.get('notes'),
    };

    onSubmit(paymentData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-navy">Estudiante</label>
          <select
            name="studentId"
            required
            defaultValue={initialData?.studentId}
            className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
          >
            <option value="">Seleccione un estudiante</option>
            {students.map(student => (
              <option key={student.id} value={student.id}>
                {student.firstName} {student.lastName} {student.secondLastName} - {student.documentId}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-navy">Curso</label>
          <select
            name="courseId"
            required
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
          >
            <option value="">Seleccione un curso</option>
            {courses.map(course => (
              <option key={course.id} value={course.id}>
                {course.name} - {formatCurrency(course.price)}
              </option>
            ))}
          </select>
        </div>

        <Input
          label="Monto"
          name="amount"
          type="number"
          required
          min="0"
          defaultValue={initialData?.amount || selectedCourseData?.price}
          className="border-gray"
        />

        <Input
          label="Fecha de Vencimiento"
          name="dueDate"
          type="date"
          required
          defaultValue={initialData?.dueDate?.split('T')[0]}
          className="border-gray"
        />

        <div>
          <label className="block text-sm font-medium text-navy">Estado</label>
          <select
            name="status"
            required
            defaultValue={initialData?.status || 'pending'}
            className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
          >
            <option value="pending">Pendiente</option>
            <option value="paid">Pagado</option>
            <option value="overdue">Vencido</option>
            <option value="cancelled">Cancelado</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-navy">Método de Pago</label>
          <select
            name="paymentMethod"
            className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
            defaultValue={initialData?.paymentMethod}
          >
            <option value="">Seleccionar método</option>
            <option value="cash">Efectivo</option>
            <option value="transfer">Transferencia</option>
            <option value="webpay">Webpay</option>
            <option value="mercadopago">Mercado Pago</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <Input
            label="Notas"
            name="notes"
            as="textarea"
            rows={3}
            defaultValue={initialData?.notes}
            className="border-gray"
          />
        </div>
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
          {initialData ? 'Actualizar Pago' : 'Registrar Pago'}
        </Button>
      </div>
    </form>
  );
}