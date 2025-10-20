import React from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

type ProgressFormProps = {
  courseId: string;
  studentId: string;
  studentName: string;
  currentLevel: number;
  onSubmit: (data: {
    level: number;
    notes: string;
  }) => void;
  onCancel: () => void;
};

export function ProgressForm({ 
  courseId, 
  studentId, 
  studentName, 
  currentLevel,
  onSubmit, 
  onCancel 
}: ProgressFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    onSubmit({
      level: Number(formData.get('level')),
      notes: formData.get('notes') as string,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-navy mb-4">{studentName}</h3>
        <div className="grid grid-cols-1 gap-6">
          <div>
            <label className="block text-sm font-medium text-navy">Nivel</label>
            <select
              name="level"
              required
              defaultValue={currentLevel}
              className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
            >
              {Array.from({ length: 10 }, (_, i) => i + 1).map(level => (
                <option key={level} value={level}>Nivel {level}</option>
              ))}
            </select>
          </div>

          <Input
            label="Notas de Avance"
            name="notes"
            as="textarea"
            rows={4}
            required
            className="border-gray"
            placeholder="Describe el progreso del estudiante..."
          />
        </div>
      </div>

      <div className="flex justify-end gap-4">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
        >
          Cancelar
        </Button>
        <Button type="submit">
          Registrar Avance
        </Button>
      </div>
    </form>
  );
}