# Lidia - Sistema de Gestión para Academias de Música

## Descripción
Lidia es una plataforma SaaS (Software as a Service) diseñada específicamente para la gestión integral de academias de música. Ofrece herramientas para administrar estudiantes, profesores, cursos, pagos y más.

## Tecnologías Principales
- **Frontend:** React 18 con TypeScript
- **Estilos:** Tailwind CSS
- **Estado:** Zustand
- **Base de Datos:** Supabase (PostgreSQL)
- **Autenticación:** Supabase Auth
- **Validación:** Zod
- **Iconos:** Lucide React

## Características Principales

### Gestión de Estudiantes
- Registro y administración de estudiantes
- Seguimiento de asistencia y progreso
- Gestión de pagos y descuentos
- Sistema de apoderados

### Gestión de Profesores
- Perfiles de profesores
- Control de horarios y disponibilidad
- Registro de pagos y comisiones
- Especialidades y cursos asignados

### Gestión de Cursos
- Creación y administración de cursos
- Asignación de profesores y salas
- Control de cupos y horarios
- Programa de estilos musicales

### Sistema Financiero
- Gestión de pagos y cobros
- Reportes financieros
- Integración con pasarelas de pago (Webpay, MercadoPago)
- Control de gastos e ingresos

### Seguridad
- Autenticación multi-factor
- Control de acceso basado en roles
- Políticas de seguridad configurables
- Registro de eventos de seguridad

## Requisitos del Sistema
- Node.js 18 o superior
- npm 9 o superior
- Cuenta en Supabase

## Configuración del Entorno

1. Clonar el repositorio:
```bash
git clone [url-repositorio]
cd lidia
```

2. Instalar dependencias:
```bash
npm install
```

3. Configurar variables de entorno:
Crear un archivo `.env` con:
```env
VITE_SUPABASE_URL=tu_url_de_supabase
VITE_SUPABASE_ANON_KEY=tu_anon_key
```

4. Iniciar el servidor de desarrollo:
```bash
npm run dev
```

## Estructura del Proyecto

```
src/
├── admin/           # Panel de administración
├── auth/            # Autenticación y autorización
├── components/      # Componentes reutilizables
├── data/           # Datos mock y constantes
├── hooks/          # Custom hooks
├── lib/            # Utilidades y funciones
│   ├── validation/ # Esquemas de validación
│   ├── supabase/   # Cliente y tipos de Supabase
│   └── utils/      # Utilidades generales
├── pages/          # Páginas de la aplicación
├── shared/         # Componentes y utilidades compartidas
├── stores/         # Estado global (Zustand)
├── styles/         # Estilos globales
├── superadmin/     # Panel de superadmin
├── test/           # Configuración de pruebas
└── types/          # Definiciones de TypeScript
```

## Scripts Disponibles

- `npm run dev`: Inicia el servidor de desarrollo
- `npm run build`: Construye la aplicación para producción
- `npm run preview`: Vista previa de la build de producción
- `npm run test`: Ejecuta las pruebas
- `npm run lint`: Ejecuta el linter

## Convenciones de Código

### Nombrado
- **Componentes:** PascalCase (ej: StudentList)
- **Funciones:** camelCase (ej: handleSubmit)
- **Variables:** camelCase (ej: currentUser)
- **Tipos/Interfaces:** PascalCase (ej: StudentProps)

### Estructura de Componentes
```tsx
import React from 'react';
import { Props } from './types';

export function ComponentName({ prop1, prop2 }: Props) {
  // Lógica del componente
  return (
    // JSX
  );
}
```

## Validación de Datos
El sistema utiliza Zod para la validación de datos en:
- Estudiantes
- Profesores
- Cursos
- Pagos
- Planes
- Seguridad

## Seguridad
- Validación de RUT chileno
- Políticas de contraseñas configurables
- Autenticación multi-factor
- Registro de eventos de seguridad
- Control de intentos de login

## Contribución
1. Crear una rama para la feature: `feature/nombre-feature`
2. Commit de cambios: `git commit -m 'feat: descripción'`
3. Push a la rama: `git push origin feature/nombre-feature`
4. Crear Pull Request

## Licencia
Todos los derechos reservados © 2024 Lidia