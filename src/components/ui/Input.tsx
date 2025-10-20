import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '@/lib/utils';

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
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          type={inputType}
          className={cn(
            'block w-full rounded-md border-gray-300 shadow-sm',
            'focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm',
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
              <EyeOff className="h-5 w-5 text-gray-400" />
            ) : (
              <Eye className="h-5 w-5 text-gray-400" />
            )}
          </button>
        )}
      </div>
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}