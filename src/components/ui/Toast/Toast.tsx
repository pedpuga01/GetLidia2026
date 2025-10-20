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
    className: 'bg-light border-primary text-navy',
  },
  error: {
    icon: XCircle,
    className: 'bg-light border-primary text-navy',
  },
  warning: {
    icon: AlertCircle,
    className: 'bg-light border-gray text-navy',
  },
  info: {
    icon: Info,
    className: 'bg-light border-navy text-navy',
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
              className="inline-flex text-gray hover:text-navy"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}