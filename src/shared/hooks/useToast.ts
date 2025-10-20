import { useToastStore } from '../stores/useToastStore';
import { ToastVariant } from '../components/ui/Toast/Toast';

type ToastOptions = {
  title: string;
  message?: string;
  duration?: number;
};

export function useToast() {
  const { addToast } = useToastStore();

  const toast = {
    success: (options: ToastOptions) => addToast({ ...options, variant: 'success' }),
    error: (options: ToastOptions) => addToast({ ...options, variant: 'error' }),
    warning: (options: ToastOptions) => addToast({ ...options, variant: 'warning' }),
    info: (options: ToastOptions) => addToast({ ...options, variant: 'info' }),
  };

  return toast;
}