import React, { useState } from 'react';
import {
  KeyRound,
  ShieldCheck,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertTriangle,
  LogOut,
  Clock,
} from 'lucide-react';
import { AdminAuthService } from '../services/adminAuth';

interface AdminSecuritySettingsProps {
  onLogout: () => void;
}

export const AdminSecuritySettings: React.FC<AdminSecuritySettingsProps> = ({ onLogout }) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [msg, setMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const [timeoutMins, setTimeoutMins] = useState<number>(
    AdminAuthService.getSessionTimeoutMins()
  );

  const isCustomSet = AdminAuthService.isCustomPasswordSet();

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);

    if (!currentPassword) {
      setMsg({ type: 'error', text: 'Please enter your current admin password.' });
      return;
    }

    if (!newPassword || newPassword.length < 5) {
      setMsg({ type: 'error', text: 'New password must be at least 5 characters long.' });
      return;
    }

    if (newPassword !== confirmPassword) {
      setMsg({ type: 'error', text: 'New password and confirmation do not match.' });
      return;
    }

    setIsSaving(true);
    try {
      const res = AdminAuthService.changePassword(currentPassword, newPassword);
      if (res.success) {
        setMsg({ type: 'success', text: res.message });
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        setMsg({ type: 'error', text: res.message });
      }
    } catch {
      setMsg({ type: 'error', text: 'Failed to update password.' });
    } finally {
      setIsSaving(false);
    }
  };

  const handleTimeoutChange = (mins: number) => {
    setTimeoutMins(mins);
    AdminAuthService.setSessionTimeoutMins(mins);
    setMsg({ type: 'success', text: `Session timeout updated to ${mins >= 60 ? `${mins / 60} hours` : `${mins} minutes`}.` });
  };

  return (
    <div className="bg-[var(--cream-card)] rounded-2xl border border-[var(--mist)] p-6 space-y-6 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--mist)] pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
            <KeyRound size={20} />
          </div>
          <div>
            <h3 className="font-serif font-bold text-base text-[var(--bark)]">
              Admin Access & Security Settings
            </h3>
            <p className="text-xs text-[var(--bark-muted)]">
              Protect your question repository and admin controls with a private master password
            </p>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-300 border border-rose-200 dark:border-rose-800 hover:bg-rose-100 transition"
        >
          <LogOut size={14} />
          <span>Lock & Logout of Admin</span>
        </button>
      </div>

      {/* Message alert */}
      {msg && (
        <div
          className={`p-3.5 rounded-xl text-xs font-semibold flex items-center gap-2.5 ${
            msg.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
              : 'bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
          }`}
        >
          {msg.type === 'success' ? (
            <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
          ) : (
            <AlertTriangle size={16} className="text-rose-500 shrink-0" />
          )}
          <span>{msg.text}</span>
        </div>
      )}

      {/* Grid: Change Password + Security Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Form: Change Password */}
        <form onSubmit={handlePasswordChange} className="space-y-4">
          <h4 className="font-bold text-xs uppercase tracking-wider text-[var(--bark-muted)] flex items-center gap-1.5">
            <Lock size={14} className="text-amber-600" />
            <span>Update Master Password</span>
          </h4>

          <div>
            <label className="block text-xs font-medium text-[var(--bark)] mb-1">
              Current Password
            </label>
            <input
              type={showPass ? 'text' : 'password'}
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password (default: Abdulwajid@82)"
              className="w-full px-3 py-2 text-xs bg-[var(--mist-light)] border border-[var(--mist)] rounded-xl text-[var(--bark)] focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[var(--bark)] mb-1">
                New Password
              </label>
              <input
                type={showPass ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Min 5 characters"
                className="w-full px-3 py-2 text-xs bg-[var(--mist-light)] border border-[var(--mist)] rounded-xl text-[var(--bark)] focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--bark)] mb-1">
                Confirm New Password
              </label>
              <input
                type={showPass ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-type new password"
                className="w-full px-3 py-2 text-xs bg-[var(--mist-light)] border border-[var(--mist)] rounded-xl text-[var(--bark)] focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="text-xs text-[var(--bark-muted)] hover:text-[var(--bark)] flex items-center gap-1"
            >
              {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
              <span>{showPass ? 'Hide password characters' : 'Show password characters'}</span>
            </button>

            <button
              type="submit"
              disabled={isSaving || !newPassword}
              className="px-4 py-2 bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-sm transition"
            >
              {isSaving ? 'Saving...' : 'Save New Password'}
            </button>
          </div>
        </form>

        {/* Security Overview & Session Timeout */}
        <div className="space-y-4 bg-[var(--mist-light)]/50 p-4 rounded-xl border border-[var(--mist)] flex flex-col justify-between">
          <div className="space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-[var(--bark-muted)] flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-emerald-600" />
              <span>Security Status</span>
            </h4>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2 rounded-lg bg-[var(--cream-card)] border border-[var(--mist)]">
                <span className="text-[var(--bark-muted)]">Password Status:</span>
                <span className={`font-bold px-2 py-0.5 rounded text-[11px] ${
                  isCustomSet
                    ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                    : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                }`}>
                  {isCustomSet ? '✓ Custom Password Set' : '⚠️ Default Password (Abdulwajid@82)'}
                </span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-[var(--cream-card)] border border-[var(--mist)]">
                <span className="text-[var(--bark-muted)]">Brute-Force Shield:</span>
                <span className="font-bold text-emerald-600">Active (4-attempt lockout)</span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-[var(--cream-card)] border border-[var(--mist)]">
                <span className="text-[var(--bark-muted)]">Active Admin User:</span>
                <span className="font-bold text-[var(--bark)]">admin@parikshaprep.in</span>
              </div>
            </div>

            <div className="pt-2">
              <label className="text-xs font-bold text-[var(--bark)] flex items-center gap-1.5 mb-1.5">
                <Clock size={13} className="text-[var(--bark-muted)]" />
                <span>Auto-Logout Timeout:</span>
              </label>
              <div className="flex gap-2">
                {[60, 240, 720, 1440].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => handleTimeoutChange(mins)}
                    className={`flex-1 py-1.5 text-xs font-bold rounded-lg border transition ${
                      timeoutMins === mins
                        ? 'bg-amber-600 text-white border-amber-600 shadow-xs'
                        : 'bg-[var(--cream-card)] text-[var(--bark-muted)] border-[var(--mist)] hover:text-[var(--bark)]'
                    }`}
                  >
                    {mins >= 60 ? `${mins / 60}h` : `${mins}m`}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
