import { useState, useCallback } from 'react';

export function useSearch<T>(
  items: T[],
  searchFields: (keyof T)[],
  filterFn?: (item: T) => boolean
) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = useCallback(() => {
    return items.filter(item => {
      // Aplicar filtro personalizado si existe
      if (filterFn && !filterFn(item)) {
        return false;
      }

      // Buscar en los campos especificados
      const searchValue = searchTerm.toLowerCase();
      return searchFields.some(field => {
        const value = item[field];
        if (typeof value === 'string') {
          return value.toLowerCase().includes(searchValue);
        }
        return false;
      });
    });
  }, [items, searchTerm, searchFields, filterFn]);

  return {
    searchTerm,
    setSearchTerm,
    filteredItems: filteredItems()
  };
}