const CSV_HEADERS = [
  { key: 'firstName', label: 'Nombre' },
  { key: 'lastName', label: 'Apellido Paterno' },
  { key: 'secondLastName', label: 'Apellido Materno' },
  { key: 'documentId', label: 'RUT' },
  { key: 'email', label: 'Correo Electrónico' },
  { key: 'birthDate', label: 'Fecha de Nacimiento' },
  { key: 'status', label: 'Estado' },
  { key: 'street', label: 'Calle' },
  { key: 'number', label: 'Número' },
  { key: 'unit', label: 'Departamento' },
  { key: 'commune', label: 'Comuna' },
  { key: 'region', label: 'Región' },
];

export async function parseCsvFile(file: File): Promise<Partial<Student>[]> {
  const text = await file.text();
  const rows = text.split('\n').map(row => row.split(','));
  const headers = rows[0];

  return rows.slice(1).map(row => {
    const student: Record<string, any> = {};
    headers.forEach((header, index) => {
      const field = CSV_HEADERS.find(h => h.label === header.trim())?.key;
      if (field) {
        student[field] = row[index]?.trim();
      }
    });

    return {
      ...student,
      status: student.status || 'active',
      enrollmentDate: new Date().toISOString(),
      courses: [],
      discounts: [],
      address: {
        street: student.street,
        number: student.number,
        unit: student.unit,
        commune: student.commune,
        region: Number(student.region),
      },
    };
  });
}

export function exportToCsv(students: Student[]) {
  const headers = CSV_HEADERS.map(h => h.label);
  const rows = [
    headers,
    ...students.map(student => [
      student.firstName,
      student.lastName,
      student.secondLastName,
      student.documentId,
      student.email,
      student.birthDate,
      student.status === 'active' ? 'Activo' : 'Inactivo',
      student.address.street,
      student.address.number,
      student.address.unit || '',
      student.address.commune,
      student.address.region,
    ]),
  ];

  const csvContent = rows.map(row => row.join(',')).join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `alumnos_${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
}