import { useState, useCallback } from 'react';
import { validateRut, formatRut } from '@/lib/validation/studentValidation';

export function useRutInput(initialValue: string = '') {
  const [value, setValue] = useState(initialValue);
  const [error, setError] = useState<string | null>(null);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatRut(e.target.value);
    setValue(formatted);
    
    if (formatted.length >= 11) {
      const validation = validateRut(formatted);
      setError(validation.error);
    } else {
      setError(null);
    }
  }, []);

  return {
    value,
    error,
    onChange: handleChange,
    setValue,
    setError
  };
}