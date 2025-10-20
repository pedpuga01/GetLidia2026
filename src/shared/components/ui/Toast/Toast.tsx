import React from 'react';
import { AlertCircle, CheckCircle, Info, XCircle, X } from 'lucide-react';
import { cn } from '@/shared/utils/cn';

export type ToastVariant = 'success' | 'error' | 'warning' | 'info';

type ToastProps = {
  id: string;
  variant: ToastVariant;
  title: string;
  message?: string;
  onClose: (id: string) => void;
};

const variants = {
  success: {
    icon: CheckCircle,
    className: 'bg-green-50 border-green-500 text-green-800',
  },
  error: {
    icon: XCircle,
    className: 'bg-red-50 border-red-500 text-red-800',
  },
  warning: {
    icon: AlertCircle,
    className: 'bg-yellow-50 border-yellow-500 text-yellow-800',
  },
  info: {
    icon: Info,
    className: 'bg-blue-50 border-blue-500 text-blue-800',
  },
};

export function Toast({ id, variant, title, message, onClose }: ToastProps) {
  const { icon: Icon, className } = variants[variant];

  return (
    <div className={cn(
      'pointer-events-auto w-full max-w-sm overflow-hidden rounded-lg border-l-4 shadow-lg',
      className
    )}>
      <div className="p-4">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <Icon className="h-5 w-5" />
          </div>
          <div className="ml-3 w-0 flex-1">
            <p className="text-sm font-medium">{title}</p>
            {message && (
              <p className="mt-1 text-sm opacity-90">{message}</p>
            )}
          </div>
          <div className="ml-4 flex flex-shrink-0">
            <button
              onClick={() => onClose(id)}
              className="inline-flex text-gray-400 hover:text-gray-500"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}