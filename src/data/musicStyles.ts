import { MusicStyle } from '@/types/musicStyle';

export const musicStyles: MusicStyle[] = [
  {
    id: '1',
    name: 'Pop',
    description: 'Estilo musical contemporáneo con énfasis en melodías pegadizas y estructuras simples.',
    difficulty: 'medium',
    requiredClasses: 5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Rock',
    description: 'Género caracterizado por voces potentes y energía intensa.',
    difficulty: 'high',
    requiredClasses: 5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Balada',
    description: 'Estilo romántico con énfasis en la expresión emocional.',
    difficulty: 'medium',
    requiredClasses: 5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  // ... Agregar los demás estilos
];