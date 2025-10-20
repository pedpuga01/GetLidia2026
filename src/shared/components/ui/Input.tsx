import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '@/shared/utils/cn';

type InputProps = {
  label?: string;
  error?: string;
  className?: string;
  type?: string;
  showPasswordToggle?: boolean;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'>;

export function Input({ 
  label, 
  error, 
  className,
  type = 'text',
  showPasswordToggle,
  ...props 
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const inputType = showPassword ? 'text' : type;

  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-navy">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          type={inputType}
          className={cn(
            'block w-full rounded-md border-gray shadow-sm',
            'focus:border-primary focus:ring-primary sm:text-sm',
            error && 'border-red-300 focus:border-red-500 focus:ring-red-500',
            showPasswordToggle && 'pr-10',
            className
          )}
          {...props}
        />
        {showPasswordToggle && (
          <button
            type="button"
            className="absolute inset-y-0 right-0 flex items-center pr-3"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <EyeOff className="h-5 w-5 text-gray" />
            ) : (
              <Eye className="h-5 w-5 text-gray" />
            )}
          </button>
        )}
      </div>
      {error && (
        <p className="text-sm text-primary">{error}</p>
      )}
    </div>
  );
}