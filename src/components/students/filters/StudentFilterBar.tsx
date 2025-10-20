import React from 'react';
import { StudentFilters } from './StudentFilters';
import { StudentSearch } from './StudentSearch';
import { CsvActions } from '../csv/CsvActions';
import { Student } from '@/types/student';

type StudentFilterBarProps = {
  status: string;
  onStatusChange: (status: string) => void;
  searchTerm: string;
  onSearch: (term: string) => void;
  onImport: (students: Partial<Student>[]) => void;
  students: Student[];
};

export function StudentFilterBar({
  status,
  onStatusChange,
  searchTerm,
  onSearch,
  onImport,
  students,
}: StudentFilterBarProps) {
  return (
    <div className="flex justify-between items-center mb-4">
      <div className="flex gap-4 items-center flex-1 max-w-lg">
        <StudentFilters status={status} onStatusChange={onStatusChange} />
        <StudentSearch searchTerm={searchTerm} onSearch={onSearch} />
      </div>
      <CsvActions students={students} onImport={onImport} />
    </div>
  );
}