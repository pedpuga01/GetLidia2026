import React, { useState } from 'react';
import { useSecurityStore } from '@/superadmin/stores/useSecurityStore';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { useToast } from '@/shared/hooks/useToast';

export function SecurityPolicies() {
  const { passwordPolicy, authPolicy, updatePasswordPolicy, updateAuthPolicy } = useSecurityStore();
  const [isEditingPassword, setIsEditingPassword] = useState(false);
  const [isEditingAuth, setIsEditingAuth] = useState(false);
  const toast = useToast();

  const handlePasswordSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    try {
      await updatePasswordPolicy({
        minLength: Number(formData.get('minLength')),
        requireUppercase: formData.get('requireUppercase') === 'on',
        requireLowercase: formData.get('requireLowercase') === 'on',
        requireNumbers: formData.get('requireNumbers') === 'on',
        requireSpecialChars: formData.get('requireSpecialChars') === 'on',
        maxAge: Number(formData.get('maxAge')),
        preventReuse: Number(formData.get('preventReuse')),
      });

      setIsEditingPassword(false);
      toast.success({
        title: 'Política actualizada',
        message: 'La política de contraseñas se ha actualizado correctamente'
      });
    } catch (error) {
      toast.error({
        title: 'Error',
        message: (error as Error).message
      });
    }
  };

  const handleAuthSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    try {
      await updateAuthPolicy({
        mfaRequired: formData.get('mfaRequired') === 'on',
        mfaMethods: Array.from(formData.getAll('mfaMethods')) as string[],
        sessionTimeout: Number(formData.get('sessionTimeout')),
        maxLoginAttempts: Number(formData.get('maxLoginAttempts')),
        lockoutDuration: Number(formData.get('lockoutDuration')),
      });

      setIsEditingAuth(false);
      toast.success({
        title: 'Política actualizada',
        message: 'La política de autenticación se ha actualizado correctamente'
      });
    } catch (error) {
      toast.error({
        title: 'Error',
        message: (error as Error).message
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-medium text-navy">Política de Contraseñas</h2>
            <Button
              variant="outline"
              onClick={() => setIsEditingPassword(!isEditingPassword)}
            >
              {isEditingPassword ? 'Cancelar' : 'Editar'}
            </Button>
          </div>

          {isEditingPassword ? (
            <form onSubmit={handlePasswordSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <Input
                  label="Longitud Mínima"
                  name="minLength"
                  type="number"
                  min="8"
                  max="128"
                  defaultValue={passwordPolicy?.minLength}
                  required
                />
                <Input
                  label="Edad Máxima (días)"
                  name="maxAge"
                  type="number"
                  min="0"
                  max="365"
                  defaultValue={passwordPolicy?.maxAge}
                  required
                />
                <Input
                  label="Prevenir Reuso (últimas contraseñas)"
                  name="preventReuse"
                  type="number"
                  min="0"
                  max="24"
                  defaultValue={passwordPolicy?.preventReuse}
                  required
                />
              </div>

              <div className="space-y-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="requireUppercase"
                    defaultChecked={passwordPolicy?.requireUppercase}
                    className="h-4 w-4 text-primary rounded border-gray focus:ring-primary"
                  />
                  <span className="ml-2 text-sm text-navy">Requerir mayúsculas</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="requireLowercase"
                    defaultChecked={passwordPolicy?.requireLowercase}
                    className="h-4 w-4 text-primary rounded border-gray focus:ring-primary"
                  />
                  <span className="ml-2 text-sm text-navy">Requerir minúsculas</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="requireNumbers"
                    defaultChecked={passwordPolicy?.requireNumbers}
                    className="h-4 w-4 text-primary rounded border-gray focus:ring-primary"
                  />
                  <span className="ml-2 text-sm text-navy">Requerir números</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="requireSpecialChars"
                    defaultChecked={passwordPolicy?.requireSpecialChars}
                    className="h-4 w-4 text-primary rounded border-gray focus:ring-primary"
                  />
                  <span className="ml-2 text-sm text-navy">Requerir caracteres especiales</span>
                </label>
              </div>

              <div className="flex justify-end">
                <Button type="submit">Guardar Cambios</Button>
              </div>
            </form>
          ) : (
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-sm font-medium text-gray">Longitud Mínima</dt>
                <dd className="text-lg text-navy">{passwordPolicy?.minLength} caracteres</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray">Edad Máxima</dt>
                <dd className="text-lg text-navy">{passwordPolicy?.maxAge} días</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray">Prevenir Reuso</dt>
                <dd className="text-lg text-navy">Últimas {passwordPolicy?.preventReuse} contraseñas</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray">Requisitos</dt>
                <dd className="text-sm text-navy space-y-1">
                  {passwordPolicy?.requireUppercase && <div>• Mayúsculas</div>}
                  {passwordPolicy?.requireLowercase && <div>• Minúsculas</div>}
                  {passwordPolicy?.requireNumbers && <div>• Números</div>}
                  {passwordPolicy?.requireSpecialChars && <div>• Caracteres especiales</div>}
                </dd>
              </div>
            </dl>
          )}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-medium text-navy">Política de Autenticación</h2>
            <Button
              variant="outline"
              onClick={() => setIsEditingAuth(!isEditingAuth)}
            >
              {isEditingAuth ? 'Cancelar' : 'Editar'}
            </Button>
          </div>

          {isEditingAuth ? (
            <form onSubmit={handleAuthSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <Input
                  label="Tiempo de Sesión (minutos)"
                  name="sessionTimeout"
                  type="number"
                  min="5"
                  max="1440"
                  defaultValue={authPolicy?.sessionTimeout}
                  required
                />
                <Input
                  label="Intentos Máximos de Login"
                  name="maxLoginAttempts"
                  type="number"
                  min="3"
                  max="10"
                  defaultValue={authPolicy?.maxLoginAttempts}
                  required
                />
                <Input
                  label="Duración de Bloqueo (minutos)"
                  name="lockoutDuration"
                  type="number"
                  min="5"
                  max="1440"
                  defaultValue={authPolicy?.lockoutDuration}
                  required
                />
              </div>

              <div className="space-y-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="mfaRequired"
                    defaultChecked={authPolicy?.mfaRequired}
                    className="h-4 w-4 text-primary rounded border-gray focus:ring-primary"
                  />
                  <span className="ml-2 text-sm text-navy">Requerir 2FA</span>
                </label>

                <div className="space-y-2">
                  <p className="text-sm font-medium text-navy">Métodos 2FA Permitidos</p>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        name="mfaMethods"
                        value="authenticator"
                        defaultChecked={authPolicy?.mfaMethods.includes('authenticator')}
                        className="h-4 w-4 text-primary rounded border-gray focus:ring-primary"
                      />
                      <span className="ml-2 text-sm text-navy">Autenticador</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        name="mfaMethods"
                        value="sms"
                        defaultChecked={authPolicy?.mfaMethods.includes('sms')}
                        className="h-4 w-4 text-primary rounded border-gray focus:ring-primary"
                      />
                      <span className="ml-2 text-sm text-navy">SMS</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        name="mfaMethods"
                        value="email"
                        defaultChecked={authPolicy?.mfaMethods.includes('email')}
                        className="h-4 w-4 text-primary rounded border-gray focus:ring-primary"
                      />
                      <span className="ml-2 text-sm text-navy">Email</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button type="submit">Guardar Cambios</Button>
              </div>
            </form>
          ) : (
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-sm font-medium text-gray">Tiempo de Sesión</dt>
                <dd className="text-lg text-navy">{authPolicy?.sessionTimeout} minutos</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray">Intentos Máximos</dt>
                <dd className="text-lg text-navy">{authPolicy?.maxLoginAttempts} intentos</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray">Duración de Bloqueo</dt>
                <dd className="text-lg text-navy">{authPolicy?.lockoutDuration} minutos</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray">2FA</dt>
                <dd className="text-sm text-navy space-y-1">
                  <div>{authPolicy?.mfaRequired ? '• Requerido' : '• Opcional'}</div>
                  <div>• Métodos permitidos:</div>
                  {authPolicy?.mfaMethods.map(method => (
                    <div key={method} className="ml-4">- {method}</div>
                  ))}
                </dd>
              </div>
            </dl>
          )}
        </div>
      </div>
    </div>
  );
}