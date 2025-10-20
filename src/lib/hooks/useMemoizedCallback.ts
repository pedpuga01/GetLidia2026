import { useCallback, useRef } from 'react';

export function useMemoizedCallback<T extends (...args: any[]) => any>(
  callback: T,
  dependencies: any[]
) {
  const ref = useRef<T>(callback);

  useRef(() => {
    ref.current = callback;
  }, [callback, ...dependencies]);

  return useCallback((...args: Parameters<T>) => {
    return ref.current(...args);
  }, []);
}