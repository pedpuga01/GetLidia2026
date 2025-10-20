import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { StyleList } from '@/components/styles/StyleList';
import { StyleForm } from '@/components/styles/StyleForm';
import { useStyleStore } from '@/stores/useStyleStore';
import { MusicStyle } from '@/types/musicStyle';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/shared/hooks/useToast';

export function StylesPage() {
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [editingStyle, setEditingStyle] = useState<MusicStyle | undefined>();
  const { styles, addStyle, updateStyle, deleteStyle } = useStyleStore();
  const toast = useToast();

  const handleSubmit = async (data: Omit<MusicStyle, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      if (editingStyle) {
        await updateStyle(editingStyle.id, data);
        toast.success({
          title: 'Estilo actualizado',
          message: 'El estilo se ha actualizado correctamente'
        });
      } else {
        await addStyle(data);
        toast.success({
          title: 'Estilo creado',
          message: 'El estilo se ha creado correctamente'
        });
      }
      setShowForm(false);
      setEditingStyle(undefined);
    } catch (error) {
      toast.error({
        title: 'Error',
        message: (error as Error).message
      });
    }
  };

  const handleEdit = (style: MusicStyle) => {
    setEditingStyle(style);
    setShowForm(true);
  };

  const handleDelete = async (style: MusicStyle) => {
    if (window.confirm('¿Está seguro de eliminar este estilo?')) {
      try {
        await deleteStyle(style.id);
        toast.success({
          title: 'Estilo eliminado',
          message: 'El estilo se ha eliminado correctamente'
        });
      } catch (error) {
        toast.error({
          title: 'Error',
          message: 'No se pudo eliminar el estilo'
        });
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-navy">Programa de Estilos</h1>
        <Button
          onClick={() => {
            setEditingStyle(undefined);
            setShowForm(true);
          }}
          icon={Plus}
        >
          Nuevo Estilo
        </Button>
      </div>

      {showForm ? (
        <div className="bg-white shadow-sm rounded-lg p-6">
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
        <div className="bg-white shadow-sm rounded-lg">
          <div className="p-6">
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