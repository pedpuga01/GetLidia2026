import React, { useRef } from 'react';
import { Download, Upload } from 'lucide-react';
import { Student } from '@/types/student';
import { exportToCsv, parseCsvFile } from '@/lib/csvUtils';

type CsvActionsProps = {
  students: Student[];
  onImport: (students: Partial<Student>[]) => void;
};

export function CsvActions({ students, onImport }: CsvActionsProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const parsedStudents = await parseCsvFile(file);
      onImport(parsedStudents);
    } catch (error) {
      console.error('Error importing CSV:', error);
      alert('Error al importar el archivo CSV. Por favor, verifica el formato.');
    }
  };

  return (
    <div className="flex gap-4">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".csv"
        className="hidden"
      />
      
      <button
        onClick={() => fileInputRef.current?.click()}
        className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
      >
        <Upload className="h-4 w-4 mr-2" />
        Importar CSV
      </button>

      <button
        onClick={() => exportToCsv(students)}
        className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
      >
        <Download className="h-4 w-4 mr-2" />
        Exportar CSV
      </button>
    </div>
  );
}