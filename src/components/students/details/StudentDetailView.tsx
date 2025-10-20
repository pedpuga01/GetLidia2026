import React from 'react';
import { Student } from '@/types/student';
import { PersonalInfoCard } from './cards/PersonalInfoCard';
import { AddressCard } from './cards/AddressCard';
import { CoursesCard } from './cards/CoursesCard';
import { DiscountsCard } from './cards/DiscountsCard';
import { GuardianCard } from './cards/GuardianCard';

type StudentDetailViewProps = {
  student: Student;
};

export function StudentDetailView({ student }: StudentDetailViewProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <PersonalInfoCard student={student} />
      <AddressCard address={student.address} />
      <CoursesCard courses={student.courses} />
      <DiscountsCard discounts={student.discounts} />
      {student.hasGuardian && <GuardianCard guardianId={student.guardianId} />}
    </div>
  );
}