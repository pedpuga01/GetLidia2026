import { create } from 'zustand';
import { MusicStyle, StyleProgress, StyleSession, StyleRecording } from '@/types/musicStyle';
import { musicStyles } from '@/data/musicStyles';

interface StyleStore {
  styles: MusicStyle[];
  progress: StyleProgress[];
  sessions: StyleSession[];
  recordings: StyleRecording[];
  
  // Acciones para estilos
  addStyle: (style: Omit<MusicStyle, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateStyle: (id: string, style: Partial<MusicStyle>) => void;
  deleteStyle: (id: string) => void;
  
  // Acciones para progreso
  startStyleProgress: (studentId: string, styleId: string) => void;
  updateProgress: (id: string, progress: Partial<StyleProgress>) => void;
  completeStyle: (progressId: string, achievement: 'L' | 'ML' | 'NL') => void;
  
  // Acciones para sesiones
  addSession: (session: Omit<StyleSession, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateSession: (id: string, session: Partial<StyleSession>) => void;
  
  // Acciones para grabaciones
  addRecording: (recording: Omit<StyleRecording, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateRecording: (id: string, recording: Partial<StyleRecording>) => void;
}

export const useStyleStore = create<StyleStore>((set) => ({
  styles: musicStyles,
  progress: [],
  sessions: [],
  recordings: [],
  
  addStyle: (style) => 
    set((state) => ({
      styles: [...state.styles, {
        ...style,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }],
    })),
    
  updateStyle: (id, updatedStyle) =>
    set((state) => ({
      styles: state.styles.map((style) =>
        style.id === id 
          ? { ...style, ...updatedStyle, updatedAt: new Date().toISOString() }
          : style
      ),
    })),
    
  deleteStyle: (id) =>
    set((state) => ({
      styles: state.styles.filter((style) => style.id !== id),
    })),
    
  startStyleProgress: (studentId, styleId) =>
    set((state) => ({
      progress: [...state.progress, {
        id: crypto.randomUUID(),
        studentId,
        styleId,
        currentClass: 1,
        status: 'in_progress',
        achievement: null,
        startDate: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }],
    })),
    
  updateProgress: (id, updatedProgress) =>
    set((state) => ({
      progress: state.progress.map((progress) =>
        progress.id === id
          ? { ...progress, ...updatedProgress, updatedAt: new Date().toISOString() }
          : progress
      ),
    })),
    
  completeStyle: (progressId, achievement) =>
    set((state) => ({
      progress: state.progress.map((progress) =>
        progress.id === progressId
          ? {
              ...progress,
              status: 'completed',
              achievement,
              completionDate: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            }
          : progress
      ),
    })),
    
  addSession: (session) =>
    set((state) => ({
      sessions: [...state.sessions, {
        ...session,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }],
    })),
    
  updateSession: (id, updatedSession) =>
    set((state) => ({
      sessions: state.sessions.map((session) =>
        session.id === id
          ? { ...session, ...updatedSession, updatedAt: new Date().toISOString() }
          : session
      ),
    })),
    
  addRecording: (recording) =>
    set((state) => ({
      recordings: [...state.recordings, {
        ...recording,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }],
    })),
    
  updateRecording: (id, updatedRecording) =>
    set((state) => ({
      recordings: state.recordings.map((recording) =>
        recording.id === id
          ? { ...recording, ...updatedRecording, updatedAt: new Date().toISOString() }
          : recording
      ),
    })),
}));