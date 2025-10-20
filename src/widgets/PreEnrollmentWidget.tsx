import React from 'react';
import { PreEnrollmentForm } from '@/pages/landing/PreEnrollmentForm';

declare global {
  interface Window {
    LidiaWidget?: {
      init: (elementId: string, config: WidgetConfig) => void;
    };
  }
}

type WidgetConfig = {
  academyId: string;
  theme?: 'light' | 'dark';
  primaryColor?: string;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
};

function PreEnrollmentWidget({ config }: { config: WidgetConfig }) {
  return (
    <div className="lidia-widget">
      <style>
        {`
          .lidia-widget {
            --primary-color: ${config.primaryColor || '#F00A28'};
            --bg-color: ${config.theme === 'dark' ? '#1a1a1a' : '#ffffff'};
            --text-color: ${config.theme === 'dark' ? '#ffffff' : '#0B132D'};
            
            background-color: var(--bg-color);
            color: var(--text-color);
            padding: 2rem;
            border-radius: 0.5rem;
            font-family: system-ui, -apple-system, sans-serif;
          }
          
          .lidia-widget button {
            background-color: var(--primary-color);
          }
        `}
      </style>
      <PreEnrollmentForm />
    </div>
  );
}

// Función de inicialización del widget
function initWidget(elementId: string, config: WidgetConfig) {
  const container = document.getElementById(elementId);
  if (!container) {
    console.error(`Element with id "${elementId}" not found`);
    return;
  }

  const root = document.createElement('div');
  container.appendChild(root);

  // Crear un shadow DOM para aislar los estilos
  const shadowRoot = root.attachShadow({ mode: 'open' });
  
  // Inyectar Tailwind
  const styleSheet = document.createElement('link');
  styleSheet.setAttribute('rel', 'stylesheet');
  styleSheet.setAttribute('href', '/widget.css');
  shadowRoot.appendChild(styleSheet);

  // Renderizar el widget
  const widget = document.createElement('div');
  shadowRoot.appendChild(widget);
  
  ReactDOM.createRoot(widget).render(
    <React.StrictMode>
      <PreEnrollmentWidget config={config} />
    </React.StrictMode>
  );
}

// Exponer la función de inicialización globalmente
window.LidiaWidget = {
  init: initWidget
};