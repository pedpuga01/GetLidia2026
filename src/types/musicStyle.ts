import { Student } from './student';
import { Teacher } from './teacher';

export type MusicStyle = {
  id: string;
  name: string;
  description: string;
  difficulty: 'high' | 'medium' | 'low';
  requiredClasses: number;
  createdAt: string;
  updatedAt: string;
};

export type StyleProgress = {
  id: string;
  studentId: string;
  styleId: string;
  currentClass: number;
  status: 'in_progress' | 'completed' | 'pending';
  achievement: 'L' | 'ML' | 'NL' | null;
  startDate: string;
  completionDate?: string;
  recordingUrl?: string;
  teacherNotes?: string;
  createdAt: string;
  updatedAt: string;
};

export type StyleSession = {
  id: string;
  progressId: string;
  sessionNumber: number;
  date: string;
  attendance: boolean;
  notes: string;
  homework?: string;
  createdAt: string;
  updatedAt: string;
};

export type StyleRecording = {
  id: string;
  progressId: string;
  url: string;
  recordedAt: string;
  teacherFeedback?: string;
  createdAt: string;
  updatedAt: string;
};