export type Role = 'superadmin' | 'admin' | 'professor';

export type User = {
  id: string;
  email: string;
  role: Role;
  academyId?: string;
};

export type AuthError = {
  message: string;
  code?: string;
};

export interface AuthGateway {
  signIn: (email: string, password: string) => Promise<User>;
  signOut: () => Promise<void>;
  getCurrentUser: () => Promise<User | null>;
}