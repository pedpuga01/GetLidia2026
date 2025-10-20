import { create } from 'zustand';
import { associationSystem } from '@/lib/associations/associationSystem';
import { handleError } from '@/lib/errors/errorHandler';

interface AssociationStore {
  isLoading: boolean;
  error: string | null;
  assignStudentToCourse: (studentId: string, courseId: string) => Promise<void>;
  assignTeacherToCourse: (teacherId: string, courseId: string) => Promise<void>;
  assignRoomToCourse: (roomId: string, courseId: string) => Promise<void>;
  updatePendingAmounts: (studentId: string) => Promise<void>;
}

export const useAssociationStore = create<AssociationStore>((set) => ({
  isLoading: false,
  error: null,

  assignStudentToCourse: async (studentId, courseId) => {
    set({ isLoading: true, error: null });
    try {
      await associationSystem.assignStudentToCourse(studentId, courseId);
      await associationSystem.updatePendingAmounts(studentId);
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  assignTeacherToCourse: async (teacherId, courseId) => {
    set({ isLoading: true, error: null });
    try {
      await associationSystem.assignTeacherToCourse(teacherId, courseId);
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  assignRoomToCourse: async (roomId, courseId) => {
    set({ isLoading: true, error: null });
    try {
      await associationSystem.assignRoomToCourse(roomId, courseId);
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  updatePendingAmounts: async (studentId) => {
    set({ isLoading: true, error: null });
    try {
      await associationSystem.updatePendingAmounts(studentId);
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },
}));