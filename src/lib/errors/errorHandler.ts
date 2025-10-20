import { AppError } from './AppError';
import { useToast } from '@/shared/hooks/useToast';
import { logger } from '@/lib/bolt/logger';

export function handleError(error: unknown) {
  const toast = useToast();

  // Log el error
  logger.error('Error occurred:', error);

  // Manejar errores específicos de la aplicación
  if (error instanceof AppError) {
    toast.error({
      title: getErrorTitle(error.code),
      message: error.message,
    });
    return;
  }

  // Manejar errores de validación
  if (error instanceof Error && error.name === 'ValidationError') {
    toast.error({
      title: 'Error de Validación',
      message: error.message,
    });
    return;
  }

  // Manejar errores de red
  if (error instanceof Error && error.name === 'NetworkError') {
    toast.error({
      title: 'Error de Conexión',
      message: 'Por favor verifica tu conexión a internet',
    });
    return;
  }

  // Manejar errores desconocidos
  toast.error({
    title: 'Error Inesperado',
    message: 'Ha ocurrido un error. Por favor intenta nuevamente.',
  });
}

function getErrorTitle(code: string): string {
  switch (code) {
    case 'VALIDATION_ERROR':
      return 'Error de Validación';
    case 'AUTHENTICATION_ERROR':
      return 'Error de Autenticación';
    case 'AUTHORIZATION_ERROR':
      return 'Error de Autorización';
    case 'NOT_FOUND':
      return 'No Encontrado';
    case 'PAYMENT_ERROR':
      return 'Error de Pago';
    default:
      return 'Error';
  }
}