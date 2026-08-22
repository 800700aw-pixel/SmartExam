import React, { useState } from 'react';
import {
  Lock,
  Sparkles,
  CheckCircle2,
  KeyRound,
  ShieldCheck,
  Zap,
  MessageCircle,
  QrCode,
  ArrowRight,
  Clock,
  BookOpen,
  Award,
  X,
  Copy,
  Check,
} from 'lucide-react';
import { unlockSHITestWithCode, getPaidSettings } from '../services/cbtEngine';

interface SHIPremiumPassModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUnlocked: () => void;
  onStartFreeTrial?: () => void;
  language?: string;
}

export const SHIPremiumPassModal: React.FC<SHIPremiumPassModalProps> = ({
  isOpen,
  onClose,
  onUnlocked,
  onStartFreeTrial,
  language = 'en',
}) => {
  const [accessCode, setAccessCode] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isCopiedUPI, setIsCopiedUPI] = useState(false);
  const [activePaymentTab, setActivePaymentTab] = useState<'code' | 'buy'>('code');

  if (!isOpen) return null;

  const paidSettings = getPaidSettings();

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const result = unlockSHITestWithCode(accessCode);
    if (result.success) {
      setSuccessMsg(result.message);
      setTimeout(() => {
        onUnlocked();
        onClose();
      }, 1000);
    } else {
      setErrorMsg(result.message);
    }
  };

  const handleCopyUPI = () => {
    navigator.clipboard.writeText(paidSettings.upiId);
    setIsCopiedUPI(true);
    setTimeout(() => setIsCopiedUPI(false), 2500);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello! I want to purchase the Private State Haj Inspector (SHI) 170-Marks CBT Test Series Access Key for ₹${paidSettings.priceINR}. Please send me payment details & activation key.`
  );
  const whatsappUrl = `https://wa.me/${paidSettings.supportWhatsapp.replace(/[^0-9]/g, '')}?text=${whatsappMessage}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-slate-900 rounded-3xl border border-amber-200 dark:border-amber-900/50 shadow-2xl max-w-xl w-full overflow-hidden relative my-8 animate-in fade-in zoom-in duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition"
        >
          <X size={18} />
        </button>

        {/* Top Premium Badge Header */}
        <div className="bg-gradient-to-br from-amber-600 via-amber-700 to-amber-900 text-white p-6 sm:p-7 relative">
          <div className="flex items-center gap-2 text-amber-200 text-xs font-bold uppercase tracking-wider">
            <Sparkles size={16} />
            <span>Private & Paid CBT Test Series</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-serif font-extrabold mt-1 text-white">
            State Haj Inspector (SHI) 170-Marks CBT
          </h2>
          <p className="text-amber-100/90 text-xs mt-1 leading-relaxed">
            Strictly based on Haj Committee of India <strong>Circular No. 07 (Annexure-III)</strong>.
            60 Random Questions | 120 Minutes | Section A (70M) & Section B (100M).
          </p>

          {/* Pricing Highlight Tag */}
          <div className="mt-4 inline-flex items-center gap-2 bg-black/30 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold border border-white/20">
            <span className="text-amber-300">Special Offer:</span>
            <span className="text-white text-sm font-extrabold">₹{paidSettings.priceINR}</span>
            <span className="text-amber-200/60 line-through text-[11px]">₹{paidSettings.originalPriceINR}</span>
            <span className="bg-emerald-500 text-white text-[10px] px-1.5 py-0.5 rounded font-extrabold">
              {paidSettings.originalPriceINR > paidSettings.priceINR
                ? `${Math.round(((paidSettings.originalPriceINR - paidSettings.priceINR) / paidSettings.originalPriceINR) * 100)}% OFF`
                : 'SPECIAL OFFER'}
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 text-xs font-bold">
          <button
            onClick={() => setActivePaymentTab('code')}
            className={`flex-1 py-3 px-4 flex items-center justify-center gap-2 transition border-b-2 ${
              activePaymentTab === 'code'
                ? 'border-amber-600 text-amber-700 dark:text-amber-400 bg-white dark:bg-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <KeyRound size={15} />
            <span>Enter Access Key / Promo Code</span>
          </button>
          <button
            onClick={() => setActivePaymentTab('buy')}
            className={`flex-1 py-3 px-4 flex items-center justify-center gap-2 transition border-b-2 ${
              activePaymentTab === 'buy'
                ? 'border-amber-600 text-amber-700 dark:text-amber-400 bg-white dark:bg-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <MessageCircle size={15} />
            <span>Buy Key (WhatsApp / UPI)</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5">
          {/* Key Feature Bullets */}
          <div className="grid grid-cols-2 gap-2.5 text-xs text-slate-700 dark:text-slate-300 bg-amber-50/60 dark:bg-amber-950/30 p-3.5 rounded-2xl border border-amber-200/60 dark:border-amber-900/40">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
              <span><strong>170 Marks</strong> Official Pattern</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
              <span><strong>35 Facts + 25 Scenarios</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
              <span><strong>Random Selection</strong> from 750+ Qs</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
              <span><strong>Urdu, Hindi & English</strong> RTL</span>
            </div>
          </div>

          {activePaymentTab === 'code' ? (
            <form onSubmit={handleUnlock} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Have an Activation Key or Promo Code?
                </label>
                <div className="relative">
                  <KeyRound
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="text"
                    value={accessCode}
                    onChange={(e) => setAccessCode(e.target.value)}
                    placeholder="Enter Code (e.g., SHI2027, VIP170, HAJ2027)"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-mono font-bold text-sm tracking-wider uppercase focus:ring-2 focus:ring-amber-500 focus:outline-none"
                    autoFocus
                  />
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                  Tip: Master keys like <code className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded font-bold text-amber-700 dark:text-amber-300">SHI2027</code> or <code className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded font-bold text-amber-700 dark:text-amber-300">VIP170</code> are valid.
                </p>
              </div>

              {errorMsg && (
                <div className="p-3 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs rounded-xl font-medium">
                  {errorMsg}
                </div>
              )}

              {successMsg && (
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300 text-xs rounded-xl font-bold flex items-center gap-2">
                  <CheckCircle2 size={16} />
                  <span>{successMsg}</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="w-full sm:flex-1 bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm py-3 px-6 rounded-xl shadow-lg shadow-amber-600/30 transition flex items-center justify-center gap-2"
                >
                  <KeyRound size={16} />
                  <span>Unlock Full 170-Marks CBT</span>
                </button>

                {onStartFreeTrial && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onStartFreeTrial();
                    }}
                    className="w-full sm:w-auto px-4 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl transition"
                  >
                    Try 10-Q Demo Free
                  </button>
                )}
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                    <QrCode size={16} className="text-amber-600" />
                    <span>Instant UPI Payment</span>
                  </div>
                  <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                    Amount: ₹{paidSettings.priceINR}
                  </span>
                </div>

                <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-300 dark:border-slate-700">
                  <span className="font-mono text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                    {paidSettings.upiId}
                  </span>
                  <button
                    onClick={handleCopyUPI}
                    className="flex items-center gap-1 text-[11px] font-bold bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 px-2.5 py-1 rounded-lg hover:bg-amber-200 transition shrink-0"
                  >
                    {isCopiedUPI ? (
                      <>
                        <Check size={13} /> Copied!
                      </>
                    ) : (
                      <>
                        <Copy size={13} /> Copy UPI ID
                      </>
                    )}
                  </button>
                </div>
                <p className="text-[11px] text-slate-500">
                  Pay ₹{paidSettings.priceINR} via GPay, PhonePe, Paytm or any UPI app, then message on WhatsApp for instant key.
                </p>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-3 px-6 rounded-xl shadow-lg shadow-emerald-600/30 transition flex items-center justify-center gap-2 text-center"
              >
                <MessageCircle size={18} />
                <span>Get Activation Key on WhatsApp</span>
              </a>
            </div>
          )}

          {/* Guarantee Footer */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-center gap-2 text-[11px] text-slate-500">
            <ShieldCheck size={14} className="text-amber-600" />
            <span>100% Authentic Circular No. 07 Annexure-III Certified Test Simulation</span>
          </div>
        </div>
      </div>
    </div>
  );
};
