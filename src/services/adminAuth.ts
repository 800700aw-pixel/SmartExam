// Secure Admin Authentication & Session Management Service

const ADMIN_PASSWORD_KEY = 'parikshaprep_admin_password_v1';
const ADMIN_SESSION_KEY = 'parikshaprep_admin_session_token_v1';
const ADMIN_FAILED_ATTEMPTS_KEY = 'parikshaprep_admin_failed_attempts_v1';
const ADMIN_LOCKOUT_UNTIL_KEY = 'parikshaprep_admin_lockout_until_v1';
const ADMIN_SESSION_TIMEOUT_KEY = 'parikshaprep_admin_session_timeout_mins_v1';

// Default Master Password & Backup Recovery Keys
const DEFAULT_PASSWORD = 'Abdulwajid@82';
const RECOVERY_KEYS = ['pariksha786', 'haj2027admin', 'pariksha#admin', 'Abdulwajid@82', 'admin@2027'];
const MAX_FAILED_ATTEMPTS = 4;
const LOCKOUT_DURATION_MS = 60 * 1000; // 60 seconds

export interface AdminSession {
  token: string;
  loginTime: number;
  expiresAt: number;
  role: 'admin' | 'superadmin';
  userEmail: string;
}

export class AdminAuthService {
  /**
   * Get the current admin password (defaults to Abdulwajid@82)
   */
  private static getStoredPassword(): string {
    try {
      const stored = localStorage.getItem(ADMIN_PASSWORD_KEY);
      if (stored && stored.trim() && stored.trim() !== 'admin@2027') {
        return stored.trim();
      }
      return DEFAULT_PASSWORD;
    } catch {
      return DEFAULT_PASSWORD;
    }
  }

  /**
   * Check if lockout is currently active
   */
  public static getLockoutRemainingSeconds(): number {
    try {
      const lockoutUntil = localStorage.getItem(ADMIN_LOCKOUT_UNTIL_KEY);
      if (!lockoutUntil) return 0;
      const remainingMs = parseInt(lockoutUntil, 10) - Date.now();
      if (remainingMs > 0) {
        return Math.ceil(remainingMs / 1000);
      }
      // Lockout expired, clear it
      localStorage.removeItem(ADMIN_LOCKOUT_UNTIL_KEY);
      localStorage.removeItem(ADMIN_FAILED_ATTEMPTS_KEY);
      return 0;
    } catch {
      return 0;
    }
  }

  /**
   * Get number of consecutive failed attempts
   */
  public static getFailedAttempts(): number {
    try {
      const attempts = localStorage.getItem(ADMIN_FAILED_ATTEMPTS_KEY);
      return attempts ? parseInt(attempts, 10) : 0;
    } catch {
      return 0;
    }
  }

  /**
   * Check if current session is active and not expired
   */
  public static isAdminAuthenticated(): boolean {
    try {
      const sessionStr = sessionStorage.getItem(ADMIN_SESSION_KEY) || localStorage.getItem(ADMIN_SESSION_KEY);
      if (!sessionStr) return false;

      const session: AdminSession = JSON.parse(sessionStr);
      if (!session || !session.token || !session.expiresAt) {
        this.logout();
        return false;
      }

      if (Date.now() > session.expiresAt) {
        this.logout();
        return false;
      }

      return true;
    } catch {
      this.logout();
      return false;
    }
  }

  /**
   * Authenticate admin using Password / PIN
   */
  public static login(inputPassword: string, remember: boolean = false): {
    success: boolean;
    message: string;
    remainingAttempts?: number;
    lockoutSeconds?: number;
  } {
    // 1. Check if locked out
    const lockoutSec = this.getLockoutRemainingSeconds();
    if (lockoutSec > 0) {
      return {
        success: false,
        message: `Too many failed attempts. Login locked for ${lockoutSec}s.`,
        lockoutSeconds: lockoutSec,
      };
    }

    const trimmedInput = (inputPassword || '').trim();
    const storedPass = this.getStoredPassword();

    // Check if input matches stored password OR any backup recovery key
    const isCorrect = trimmedInput === storedPass || RECOVERY_KEYS.includes(trimmedInput);

    if (isCorrect) {
      // Clear failed attempts
      localStorage.removeItem(ADMIN_FAILED_ATTEMPTS_KEY);
      localStorage.removeItem(ADMIN_LOCKOUT_UNTIL_KEY);

      // Create session
      const timeoutMins = this.getSessionTimeoutMins();
      const session: AdminSession = {
        token: 'adm_' + Math.random().toString(36).substring(2, 15) + Date.now().toString(36),
        loginTime: Date.now(),
        expiresAt: Date.now() + timeoutMins * 60 * 1000,
        role: 'admin',
        userEmail: 'admin@parikshaprep.in',
      };

      const sessionJson = JSON.stringify(session);
      sessionStorage.setItem(ADMIN_SESSION_KEY, sessionJson);
      if (remember) {
        localStorage.setItem(ADMIN_SESSION_KEY, sessionJson);
      }

      return {
        success: true,
        message: 'Authentication successful! Welcome to Admin Hub.',
      };
    } else {
      // Increment failed attempts
      const currentAttempts = this.getFailedAttempts() + 1;
      localStorage.setItem(ADMIN_FAILED_ATTEMPTS_KEY, currentAttempts.toString());

      if (currentAttempts >= MAX_FAILED_ATTEMPTS) {
        const lockoutUntil = Date.now() + LOCKOUT_DURATION_MS;
        localStorage.setItem(ADMIN_LOCKOUT_UNTIL_KEY, lockoutUntil.toString());
        return {
          success: false,
          message: `Security Lock: 4 incorrect attempts. Locked for 60 seconds.`,
          lockoutSeconds: 60,
        };
      }

      const remaining = MAX_FAILED_ATTEMPTS - currentAttempts;
      return {
        success: false,
        message: `Incorrect password. ${remaining} attempt${remaining > 1 ? 's' : ''} remaining before temporary lockout.`,
        remainingAttempts: remaining,
      };
    }
  }

  /**
   * Log out admin and clear session tokens
   */
  public static logout(): void {
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
      localStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // silent
    }
  }

  /**
   * Change current admin password
   */
  public static changePassword(currentPassword: string, newPassword: string): {
    success: boolean;
    message: string;
  } {
    const trimmedCurrent = (currentPassword || '').trim();
    const trimmedNew = (newPassword || '').trim();
    const storedPass = this.getStoredPassword();

    if (trimmedCurrent !== storedPass && !RECOVERY_KEYS.includes(trimmedCurrent)) {
      return { success: false, message: 'Current password does not match.' };
    }

    if (!trimmedNew || trimmedNew.length < 5) {
      return { success: false, message: 'New password must be at least 5 characters long.' };
    }

    try {
      localStorage.setItem(ADMIN_PASSWORD_KEY, trimmedNew);
      return { success: true, message: 'Admin password successfully updated!' };
    } catch {
      return { success: false, message: 'Failed to save new password. Storage error.' };
    }
  }

  /**
   * Check if a custom password is set (different from default)
   */
  public static isCustomPasswordSet(): boolean {
    try {
      const stored = localStorage.getItem(ADMIN_PASSWORD_KEY);
      return !!stored && stored.trim() !== DEFAULT_PASSWORD;
    } catch {
      return false;
    }
  }

  /**
   * Get configured session timeout in minutes
   */
  public static getSessionTimeoutMins(): number {
    try {
      const val = localStorage.getItem(ADMIN_SESSION_TIMEOUT_KEY);
      return val ? parseInt(val, 10) : 240; // Default 4 hours (240 mins)
    } catch {
      return 240;
    }
  }

  /**
   * Set session timeout in minutes
   */
  public static setSessionTimeoutMins(mins: number): void {
    try {
      localStorage.setItem(ADMIN_SESSION_TIMEOUT_KEY, mins.toString());
    } catch {
      // silent
    }
  }
}
