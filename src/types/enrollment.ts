export type PreEnrollmentStatus = 'pending' | 'contacted' | 'converted' | 'cancelled';

export type StudentInfo = {
  firstName: string;
  lastName: string;
  secondLastName: string;
  documentId: string;
  email: string;
  phone?: string;
  birthDate: string;
};

export type GuardianInfo = {
  firstName: string;
  lastName: string;
  secondLastName: string;
  documentId: string;
  email: string;
  phone: string;
  relationship: string;
};

export type CoursePreference = {
  courseType: string;
  schedule: {
    preferredDays: string[];
    preferredTimeSlot: 'morning' | 'afternoon' | 'evening';
  };
  comments?: string;
};

export type PreEnrollment = {
  id: string;
  academyId: string;
  studentInfo: StudentInfo;
  guardianInfo?: GuardianInfo;
  coursePreference: CoursePreference;
  status: PreEnrollmentStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
};