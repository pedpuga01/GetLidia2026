import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { useAuthStore } from '@/auth/stores/useAuthStore';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { useToast } from '@/shared/hooks/useToast';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signIn, isLoading } = useAuthStore();
  const navigate = useNavigate();
  const toast = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const user = await signIn(email, password);
      
      if (user.role === 'superadmin') {
        navigate('/superadmin');
      } else if (user.role === 'admin') {
        navigate('/admin');
      }

      toast.success({
        title: 'Bienvenido',
        message: `Has iniciado sesión como ${user.email}`
      });
    } catch (error) {
      toast.error({
        title: 'Error al iniciar sesión',
        message: 'Por favor verifica tus credenciales'
      });
    }
  };

  return (
    <div className="min-h-screen bg-light flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-primary">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h1 className="text-3xl font-bold text-center text-primary">
          Lidia
        </h1>
        <h2 className="mt-6 text-2xl font-semibold text-center text-navy">
          Iniciar Sesión
        </h2>
        <p className="mt-2 text-center text-sm text-gray">
          Ingresa tus credenciales para acceder al panel
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-lg sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              placeholder="ucansing@getlidia.com"
              className="bg-light focus:border-primary focus:ring-primary"
            />

            <Input
              label="Contraseña"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              showPasswordToggle
              placeholder="••••••••"
              className="bg-light focus:border-primary focus:ring-primary"
            />

            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary-dark focus:ring-primary"
              icon={LogIn}
              isLoading={isLoading}
              disabled={isLoading}
            >
              Iniciar Sesión
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}