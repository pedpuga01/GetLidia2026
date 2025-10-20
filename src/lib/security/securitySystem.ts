import { supabase } from '@/lib/supabase/client';
import { logger } from '@/lib/bolt/logger';

export class SecuritySystem {
  private static instance: SecuritySystem;
  private readonly MAX_LOGIN_ATTEMPTS = 5;
  private readonly LOCKOUT_DURATION = 15 * 60 * 1000; // 15 minutos
  private loginAttempts: Map<string, number> = new Map();
  private lockouts: Map<string, number> = new Map();

  private constructor() {}

  static getInstance(): SecuritySystem {
    if (!SecuritySystem.instance) {
      SecuritySystem.instance = new SecuritySystem();
    }
    return SecuritySystem.instance;
  }

  async validateAccess(userId: string, resource: string, action: string): Promise<boolean> {
    try {
      const { data, error } = await supabase
        .rpc('check_user_permission', {
          p_user_id: userId,
          p_resource: resource,
          p_action: action
        });

      if (error) throw error;
      return data;
    } catch (error) {
      logger.error('Error validating access:', error);
      return false;
    }
  }

  async logSecurityEvent(event: {
    type: string;
    userId?: string;
    ip: string;
    details?: any;
  }): Promise<void> {
    try {
      await supabase
        .from('security_events')
        .insert({
          ...event,
          timestamp: new Date().toISOString()
        });
    } catch (error) {
      logger.error('Error logging security event:', error);
    }
  }

  checkLoginAttempts(ip: string): boolean {
    const attempts = this.loginAttempts.get(ip) || 0;
    const lockoutTime = this.lockouts.get(ip);

    if (lockoutTime && Date.now() < lockoutTime) {
      return false;
    }

    if (attempts >= this.MAX_LOGIN_ATTEMPTS) {
      this.lockouts.set(ip, Date.now() + this.LOCKOUT_DURATION);
      this.loginAttempts.delete(ip);
      return false;
    }

    return true;
  }

  recordLoginAttempt(ip: string, success: boolean): void {
    if (success) {
      this.loginAttempts.delete(ip);
      this.lockouts.delete(ip);
    } else {
      const attempts = (this.loginAttempts.get(ip) || 0) + 1;
      this.loginAttempts.set(ip, attempts);
    }
  }
}

export const securitySystem = SecuritySystem.getInstance();