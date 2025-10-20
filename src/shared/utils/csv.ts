import { Payment } from '@/types/payment';

export function downloadCsv(data: any[], filename: string) {
  const csvContent = 'data:text/csv;charset=utf-8,' + data.join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function generatePaymentsCsv(payments: Payment[]) {
  const headers = [
    'ID',
    'Estudiante',
    'Curso',
    'Monto',
    'Estado',
    'Fecha Vencimiento',
    'Fecha Pago',
    'Método Pago',
    'Notas',
    'Creado',
    'Actualizado'
  ].join(',');

  const rows = payments.map(payment => [
    payment.id,
    payment.studentId,
    payment.courseId,
    payment.amount,
    payment.status,
    payment.dueDate,
    payment.paidDate || '',
    payment.paymentMethod || '',
    `"${payment.notes || ''}"`,
    payment.createdAt,
    payment.updatedAt
  ].join(','));

  return [headers, ...rows];
}