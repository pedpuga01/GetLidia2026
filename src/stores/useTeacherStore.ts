import { create } from 'zustand';
import { Teacher, RateHistory } from '@/types/teacher';
import { mockTeachers } from '@/data/mockTeachers';

type TeacherStore = {
  teachers: Teacher[];
  addTeacher: (teacher: Omit<Teacher, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTeacher: (id: string, teacher: Partial<Teacher>) => void;
  deleteTeacher: (id: string) => void;
  updateTeacherRate: (teacherId: string, newRate: number, reason: string) => void;
  updateTeacherAvailability: (teacherId: string, availability: Teacher['availability']) => void;
};

export const useTeacherStore = create<TeacherStore>((set) => ({
  teachers: mockTeachers,
  addTeacher: (teacher) => 
    set((state) => ({
      teachers: [...state.teachers, {
        ...teacher,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }],
    })),
  updateTeacher: (id, updatedTeacher) =>
    set((state) => ({
      teachers: state.teachers.map((teacher) =>
        teacher.id === id 
          ? { ...teacher, ...updatedTeacher, updatedAt: new Date().toISOString() }
          : teacher
      ),
    })),
  deleteTeacher: (id) =>
    set((state) => ({
      teachers: state.teachers.filter((teacher) => teacher.id !== id),
    })),
  updateTeacherRate: (teacherId, newRate, reason) =>
    set((state) => ({
      teachers: state.teachers.map((teacher) =>
        teacher.id === teacherId
          ? {
              ...teacher,
              hourlyRate: newRate,
              updatedAt: new Date().toISOString(),
              rateHistory: [
                ...(teacher.rateHistory || []),
                {
                  id: crypto.randomUUID(),
                  teacherId,
                  previousRate: teacher.hourlyRate,
                  newRate,
                  reason,
                  createdAt: new Date().toISOString(),
                },
              ],
            }
          : teacher
      ),
    })),
  updateTeacherAvailability: (teacherId, availability) =>
    set((state) => ({
      teachers: state.teachers.map((teacher) =>
        teacher.id === teacherId
          ? {
              ...teacher,
              availability,
              updatedAt: new Date().toISOString(),
            }
          : teacher
      ),
    })),
}));