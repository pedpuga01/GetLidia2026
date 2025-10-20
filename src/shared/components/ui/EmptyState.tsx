import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Button } from './Button';

type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
};

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="text-center py-12 bg-white rounded-lg shadow-sm">
      <Icon className="mx-auto h-12 w-12 text-gray" />
      <h3 className="mt-4 text-lg font-medium text-navy">{title}</h3>
      <p className="mt-2 text-sm text-gray">{description}</p>
      {action && (
        <div className="mt-6">
          <Button
            onClick={action.onClick}
            className="inline-flex items-center"
          >
            {action.label}
          </Button>
        </div>
      )}
    </div>
  );
}