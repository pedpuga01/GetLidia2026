import { useAssociationStore } from '@/stores/useAssociationStore';
import { useToast } from '@/shared/hooks/useToast';

export function useAssociations() {
  const {
    assignStudentToCourse,
    assignTeacherToCourse,
    assignRoomToCourse,
    updatePendingAmounts,
    isLoading
  } = useAssociationStore();
  const toast = useToast();

  const handleStudentAssignment = async (studentId: string, courseId: string) => {
    try {
      await assignStudentToCourse(studentId, courseId);
      toast.success({
        title: 'Estudiante asignado',
        message: 'El estudiante ha sido asignado al curso correctamente'
      });
    } catch (error) {
      toast.error({
        title: 'Error',
        message: (error as Error).message
      });
      throw error;
    }
  };

  const handleTeacherAssignment = async (teacherId: string, courseId: string) => {
    try {
      await assignTeacherToCourse(teacherId, courseId);
      toast.success({
        title: 'Profesor asignado',
        message: 'El profesor ha sido asignado al curso correctamente'
      });
    } catch (error) {
      toast.error({
        title: 'Error',
        message: (error as Error).message
      });
      throw error;
    }
  };

  const handleRoomAssignment = async (roomId: string, courseId: string) => {
    try {
      await assignRoomToCourse(roomId, courseId);
      toast.success({
        title: 'Sala asignada',
        message: 'La sala ha sido asignada al curso correctamente'
      });
    } catch (error) {
      toast.error({
        title: 'Error',
        message: (error as Error).message
      });
      throw error;
    }
  };

  const handlePendingAmountsUpdate = async (studentId: string) => {
    try {
      await updatePendingAmounts(studentId);
    } catch (error) {
      toast.error({
        title: 'Error',
        message: 'Error al actualizar los montos pendientes'
      });
      throw error;
    }
  };

  return {
    handleStudentAssignment,
    handleTeacherAssignment,
    handleRoomAssignment,
    handlePendingAmountsUpdate,
    isLoading
  };
}