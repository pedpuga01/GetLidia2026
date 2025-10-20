import React, { useState } from 'react';
import { Code, Copy } from 'lucide-react';
import { useToast } from '@/shared/hooks/useToast';
import { Button } from '@/shared/components/ui/Button';

export function WidgetConfig() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [primaryColor, setPrimaryColor] = useState('#F00A28');
  const toast = useToast();

  const widgetCode = `<!-- Agregar en el header -->
<script src="https://getlidia.com/widget.js"></script>

<!-- Donde quieras el formulario -->
<div id="ucansing-enrollment"></div>
<script>
  window.LidiaWidget.init('ucansing-enrollment', {
    academyId: '${import.meta.env.VITE_ACADEMY_ID}',
    theme: '${theme}',
    primaryColor: '${primaryColor}'
  });
</script>`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(widgetCode);
    toast.success({
      title: 'Código copiado',
      message: 'El código del widget ha sido copiado al portapapeles'
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-medium text-navy">Widget de Prematrícula</h2>
        <p className="mt-1 text-sm text-gray">
          Configura y obtén el código para integrar el formulario de prematrícula en tu sitio web.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-navy">Tema</label>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value as 'light' | 'dark')}
            className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
          >
            <option value="light">Claro</option>
            <option value="dark">Oscuro</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-navy">Color Principal</label>
          <div className="mt-1 flex gap-2">
            <input
              type="color"
              value={primaryColor}
              onChange={(e) => setPrimaryColor(e.target.value)}
              className="h-9 w-16 rounded-md border-gray"
            />
            <input
              type="text"
              value={primaryColor}
              onChange={(e) => setPrimaryColor(e.target.value)}
              className="block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
            />
          </div>
        </div>
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-navy">Código de Integración</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={copyToClipboard}
            icon={Copy}
          >
            Copiar Código
          </Button>
        </div>
        <div className="mt-2 relative">
          <pre className="bg-light rounded-lg p-4 text-sm overflow-x-auto">
            <code>{widgetCode}</code>
          </pre>
          <Code className="absolute top-3 right-3 h-5 w-5 text-gray" />
        </div>
      </div>

      <div className="rounded-md bg-light p-4">
        <div className="flex">
          <div className="ml-3">
            <h3 className="text-sm font-medium text-navy">Vista Previa</h3>
            <div className="mt-2 text-sm text-gray">
              <p>
                Así se verá el widget en tu sitio web:
              </p>
            </div>
            <div className="mt-4 border rounded-lg p-4" style={{ background: theme === 'dark' ? '#1a1a1a' : '#ffffff' }}>
              <div id="widget-preview"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}