import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { StyleList } from '@/components/styles/StyleList';
import { StyleForm } from '@/components/styles/StyleForm';
import { useStyleStore } from '@/stores/useStyleStore';
import { MusicStyle } from '@/types/musicStyle';

export function StylesPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingStyle, setEditingStyle] = useState<MusicStyle | undefined>();
  const { styles, addStyle, updateStyle, deleteStyle } = useStyleStore();

  const handleSubmit = async (data: Omit<MusicStyle, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editingStyle) {
      await updateStyle(editingStyle.id, data);
    } else {
      await addStyle(data);
    }
    setShowForm(false);
    setEditingStyle(undefined);
  };

  const handleEdit = (style: MusicStyle) => {
    setEditingStyle(style);
    setShowForm(true);
  };

  const handleDelete = async (style: MusicStyle) => {
    if (window.confirm('¿Está seguro de eliminar este estilo?')) {
      await deleteStyle(style.id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Programa de Estilos</h1>
        <button
          onClick={() => {
            setEditingStyle(undefined);
            setShowForm(true);
          }}
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
        >
          <Plus className="-ml-1 mr-2 h-5 w-5" />
          Nuevo Estilo
        </button>
      </div>

      {showForm ? (
        <div className="bg-white shadow sm:rounded-lg p-6">
          <StyleForm
            style={editingStyle}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowForm(false);
              setEditingStyle(undefined);
            }}
          />
        </div>
      ) : (
        <div className="bg-white shadow sm:rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <StyleList
              styles={styles}
              onView={() => {}}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>
        </div>
      )}
    </div>
  );
}