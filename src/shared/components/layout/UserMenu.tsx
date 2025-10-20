import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, LogOut, ChevronDown } from 'lucide-react';
import { useAuthStore } from '@/auth/stores/useAuthStore';
import { useToast } from '@/shared/hooks/useToast';

export function UserMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { user, signOut } = useAuthStore();
  const toast = useToast();

  const handleLogout = () => {
    signOut();
    navigate('/');
    toast.success({
      title: 'Sesión cerrada',
      message: 'Has cerrado sesión correctamente'
    });
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-full bg-navy-light p-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-navy"
      >
        <div className="h-8 w-8 rounded-full bg-navy-light flex items-center justify-center">
          <User className="h-5 w-5 text-light" />
        </div>
        <span className="text-light">{user?.email}</span>
        <ChevronDown className="h-4 w-4 text-light" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2 px-4 py-2 text-sm text-navy hover:bg-light"
          >
            <LogOut className="h-4 w-4" />
            Cerrar Sesión
          </button>
        </div>
      )}
    </div>
  );
}