import React, { useState } from 'react';
import {
  KeyRound,
  Plus,
  Copy,
  Check,
  ToggleLeft,
  ToggleRight,
  Sparkles,
  ShieldCheck,
  DollarSign,
  MessageCircle,
  QrCode,
  Layers,
  Unlock,
  Lock,
} from 'lucide-react';
import {
  getAdminAccessKeys,
  saveAdminAccessKeys,
  generateNewAccessKey,
  getPaidSettings,
  savePaidSettings,
  AccessKeyRecord,
  PaidTestSettings,
} from '../services/cbtEngine';

export const AdminPaidKeysManager: React.FC = () => {
  const [keys, setKeys] = useState<AccessKeyRecord[]>(() => getAdminAccessKeys());
  const [settings, setSettings] = useState<PaidTestSettings>(() => getPaidSettings());
  const [newKeyNote, setNewKeyNote] = useState('');
  const [isSingleUse, setIsSingleUse] = useState(true);
  const [copiedKeyId, setCopiedKeyId] = useState<string | null>(null);
  const [savedSettingsSuccess, setSavedSettingsSuccess] = useState(false);

  const handleGenerateKey = (e: React.FormEvent) => {
    e.preventDefault();
    const created = generateNewAccessKey(newKeyNote.trim() || 'Student Access Code', isSingleUse);
    setKeys(getAdminAccessKeys());
    setNewKeyNote('');
  };

  const handleCopyKey = (key: AccessKeyRecord) => {
    navigator.clipboard.writeText(key.code);
    setCopiedKeyId(key.id);
    setTimeout(() => setCopiedKeyId(null), 2000);
  };

  const handleTogglePaidMode = () => {
    const updated = { ...settings, isPaidModeEnabled: !settings.isPaidModeEnabled };
    setSettings(updated);
    savePaidSettings(updated);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    savePaidSettings(settings);
    setSavedSettingsSuccess(true);
    setTimeout(() => setSavedSettingsSuccess(false), 3000);
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-7 space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-extrabold bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 px-2 py-0.5 rounded uppercase">
              Monetization & Security
            </span>
            <span className="text-[10px] font-extrabold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 rounded uppercase">
              170-Marks CBT Pass
            </span>
          </div>
          <h3 className="text-lg font-serif font-bold text-slate-900 dark:text-white mt-1 flex items-center gap-2">
            <KeyRound className="text-amber-600" size={20} />
            <span>SHI Private & Paid Test Series Management</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure pricing, UPI details, WhatsApp auto-connect, and generate student activation keys.
          </p>
        </div>

        {/* Master Paid Toggle */}
        <button
          onClick={handleTogglePaidMode}
          className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-bold transition border ${
            settings.isPaidModeEnabled
              ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-800'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700'
          }`}
        >
          {settings.isPaidModeEnabled ? (
            <>
              <ToggleRight size={22} className="text-amber-600" />
              <span>Paid Lock Active</span>
            </>
          ) : (
            <>
              <ToggleLeft size={22} className="text-slate-400" />
              <span>Free Mode (Open)</span>
            </>
          )}
        </button>
      </div>

      {/* Pricing & Contact Settings Form */}
      <form onSubmit={handleSaveSettings} className="bg-slate-50 dark:bg-slate-800/40 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
        <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
          <DollarSign size={14} className="text-emerald-600" />
          <span>Pricing & Payment Setup</span>
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Pass Price (₹ INR)
            </label>
            <input
              type="number"
              value={settings.priceINR}
              onChange={(e) => setSettings({ ...settings, priceINR: Number(e.target.value) })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-bold"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Original Price (₹ Strike)
            </label>
            <input
              type="number"
              value={settings.originalPriceINR}
              onChange={(e) => setSettings({ ...settings, originalPriceINR: Number(e.target.value) })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Admin UPI ID
            </label>
            <input
              type="text"
              value={settings.upiId}
              onChange={(e) => setSettings({ ...settings, upiId: e.target.value })}
              placeholder="e.g. yourname@upi"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              WhatsApp Support Phone
            </label>
            <input
              type="text"
              value={settings.supportWhatsapp}
              onChange={(e) => setSettings({ ...settings, supportWhatsapp: e.target.value })}
              placeholder="e.g. +919876543210"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-1">
          {savedSettingsSuccess && (
            <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
              <Check size={14} /> Settings updated successfully!
            </span>
          )}
          <button
            type="submit"
            className="ml-auto bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 font-bold text-xs px-4 py-2 rounded-xl transition"
          >
            Save Pricing Settings
          </button>
        </div>
      </form>

      {/* Generate New Access Key Box */}
      <div className="space-y-4">
        <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
          <Sparkles size={14} className="text-amber-600" />
          <span>Generate Student Access Key</span>
        </h4>

        <form onSubmit={handleGenerateKey} className="flex flex-col sm:flex-row items-center gap-3">
          <input
            type="text"
            value={newKeyNote}
            onChange={(e) => setNewKeyNote(e.target.value)}
            placeholder="Student Name / Note (e.g. Zahir Khan - Paid via GPay)"
            className="flex-1 w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
          />
          <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 font-medium shrink-0 cursor-pointer">
            <input
              type="checkbox"
              checked={isSingleUse}
              onChange={(e) => setIsSingleUse(e.target.checked)}
              className="rounded text-amber-600 focus:ring-amber-500"
            />
            <span>Single Use Only</span>
          </label>
          <button
            type="submit"
            className="w-full sm:w-auto bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-sm transition flex items-center justify-center gap-1.5"
          >
            <Plus size={15} />
            <span>Generate Key</span>
          </button>
        </form>
      </div>

      {/* Active Access Keys List */}
      <div className="space-y-3">
        <div className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center justify-between">
          <span>Active Activation Codes ({keys.length})</span>
          <span className="text-[11px] text-slate-500 font-normal">Click code to copy</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {keys.map((k) => (
            <div
              key={k.id}
              className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 flex items-center justify-between gap-2 shadow-xs"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-extrabold text-sm text-slate-900 dark:text-white tracking-wider">
                    {k.code}
                  </span>
                  {k.isUsed ? (
                    <span className="text-[9px] font-bold bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-1.5 py-0.5 rounded">
                      Used
                    </span>
                  ) : (
                    <span className="text-[9px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 px-1.5 py-0.5 rounded">
                      Active
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-slate-500 truncate max-w-[170px] mt-0.5">
                  {k.notes || 'Access Pass'}
                </div>
              </div>

              <button
                onClick={() => handleCopyKey(k)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 transition shrink-0"
                title="Copy Key"
              >
                {copiedKeyId === k.id ? <Check size={15} className="text-emerald-600" /> : <Copy size={15} />}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
