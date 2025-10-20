import React from 'react';
import { cn } from '@/lib/utils';

type ModalHeaderProps = {
  children: React.ReactNode;
  className?: string;
};

export function ModalHeader({ children, className }: ModalHeaderProps) {
  return (
    <div className={cn('mb-4', className)}>
      <h3 className="text-lg font-medium text-navy">{children}</h3>
    </div>
  );
}