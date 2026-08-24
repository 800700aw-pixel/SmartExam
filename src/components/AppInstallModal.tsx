import React, { useState, useEffect } from 'react';
import {
  Download,
  Smartphone,
  Laptop,
  CheckCircle2,
  X,
  Share,
  PlusSquare,
  MoreVertical,
  Zap,
  WifiOff,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { LanguageCode } from '../types';

interface AppInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  deferredPrompt: any;
  onInstallSuccess?: () => void;
  language?: LanguageCode;
}

export const AppInstallModal: React.FC<AppInstallModalProps> = ({
  isOpen,
  onClose,
  deferredPrompt,
  onInstallSuccess,
  language = 'en',
}) => {
  const [activePlatform, setActivePlatform] = useState<'android' | 'ios' | 'desktop'>('android');
  const [isStandalone, setIsStandalone] = useState(false);
  const [isPrompting, setIsPrompting] = useState(false);

  useEffect(() => {
    // Detect if already installed / running in standalone mode
    if (
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true
    ) {
      setIsStandalone(true);
    }

    // Auto-detect OS for better user guidance
    const ua = navigator.userAgent || '';
    if (/iPhone|iPad|iPod/i.test(ua)) {
      setActivePlatform('ios');
    } else if (/Android/i.test(ua)) {
      setActivePlatform('android');
    } else {
      setActivePlatform('desktop');
    }
  }, []);

  if (!isOpen) return null;

  const handleNativeInstall = async () => {
    if (deferredPrompt) {
      setIsPrompting(true);
      try {
        await deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
          if (onInstallSuccess) onInstallSuccess();
          onClose();
        }
      } catch (err) {
        console.error('Install prompt error:', err);
      } finally {
        setIsPrompting(false);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl space-y-0">
        {/* Modal Header */}
        <div className="relative bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white p-6 pb-7">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 transition"
            aria-label="Close"
          >
            <X size={18} />
          </button>

          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-400 via-amber-500 to-amber-600 flex items-center justify-center text-2xl shadow-lg border-2 border-amber-300/60 shrink-0">
              🕋
            </div>
            <div>
              <div className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-widest text-amber-300 bg-amber-400/20 px-2.5 py-0.5 rounded-full border border-amber-400/40">
                <Sparkles size={11} />
                Official Progressive Web App (PWA)
              </div>
              <h2 className="text-xl font-serif font-bold text-white mt-1 leading-tight">
                Install CBT-SHI &amp; Haj Trainer App
              </h2>
              <p className="text-xs text-emerald-100/80 mt-0.5">
                Install directly on your Mobile or PC for the best offline CBT exam experience.
              </p>
            </div>
          </div>

          {/* Quick 1-Click Install Button if browser supports it */}
          {deferredPrompt && !isStandalone && (
            <div className="mt-4 pt-4 border-t border-emerald-700/50">
              <button
                onClick={handleNativeInstall}
                disabled={isPrompting}
                className="w-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-extrabold text-sm py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transition flex items-center justify-center gap-2 cursor-pointer active:scale-98"
              >
                <Download size={18} className="stroke-[2.5]" />
                <span>{isPrompting ? 'Opening Install Dialog...' : '1-Click Fast Install Now (ऐप इंस्टॉल करें)'}</span>
              </button>
            </div>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* Key Advantages Grid */}
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl border border-emerald-100 dark:border-emerald-900/50">
              <WifiOff size={20} className="mx-auto text-emerald-600 dark:text-emerald-400 mb-1" />
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200">100% Offline</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Practice without data</div>
            </div>
            <div className="p-3 bg-indigo-50 dark:bg-indigo-950/40 rounded-2xl border border-indigo-100 dark:border-indigo-900/50">
              <Zap size={20} className="mx-auto text-indigo-600 dark:text-indigo-400 mb-1" />
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Lightning Fast</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Instant scenario loading</div>
            </div>
            <div className="p-3 bg-amber-50 dark:bg-amber-950/40 rounded-2xl border border-amber-100 dark:border-amber-900/50">
              <ShieldCheck size={20} className="mx-auto text-amber-600 dark:text-amber-400 mb-1" />
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Real CBT View</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Full-screen exam UI</div>
            </div>
          </div>

          {/* Platform Switcher */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Step-by-Step Installation Guide:
              </span>
              <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                <button
                  onClick={() => setActivePlatform('android')}
                  className={`px-3 py-1 text-xs font-bold rounded-lg transition ${
                    activePlatform === 'android'
                      ? 'bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-xs'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  Android
                </button>
                <button
                  onClick={() => setActivePlatform('ios')}
                  className={`px-3 py-1 text-xs font-bold rounded-lg transition ${
                    activePlatform === 'ios'
                      ? 'bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-xs'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  iPhone / iPad
                </button>
                <button
                  onClick={() => setActivePlatform('desktop')}
                  className={`px-3 py-1 text-xs font-bold rounded-lg transition ${
                    activePlatform === 'desktop'
                      ? 'bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-xs'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  PC / Laptop
                </button>
              </div>
            </div>

            {/* Platform Instructions */}
            {activePlatform === 'android' && (
              <div className="bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 space-y-3 text-xs">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center shrink-0 text-xs">
                    1
                  </div>
                  <div>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      Open in Google Chrome or Samsung Internet
                    </span>
                    <p className="text-slate-500 dark:text-slate-400 text-[11px] mt-0.5">
                      Make sure you are opening this link in your phone's browser.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center shrink-0 text-xs">
                    2
                  </div>
                  <div>
                    <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                      Tap Browser Menu (3 dots <MoreVertical size={13} className="inline" /> at top-right)
                    </span>
                    <p className="text-slate-500 dark:text-slate-400 text-[11px] mt-0.5">
                      Click the three vertical dots on top right corner of Chrome.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center shrink-0 text-xs">
                    3
                  </div>
                  <div>
                    <span className="font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                      Tap "Install app" or "Add to Home screen" (होम स्क्रीन पर जोड़ें)
                    </span>
                    <p className="text-slate-500 dark:text-slate-400 text-[11px] mt-0.5">
                      Confirm installation. The app icon will appear immediately on your home screen!
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activePlatform === 'ios' && (
              <div className="bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 space-y-3 text-xs">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center shrink-0 text-xs">
                    1
                  </div>
                  <div>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      Open this page in Safari on your iPhone or iPad
                    </span>
                    <p className="text-slate-500 dark:text-slate-400 text-[11px] mt-0.5">
                      Apple requires using Safari browser for Home Screen PWA installation.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center shrink-0 text-xs">
                    2
                  </div>
                  <div>
                    <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                      Tap the <Share size={14} className="text-indigo-600 dark:text-indigo-400 inline" /> Share button
                    </span>
                    <p className="text-slate-500 dark:text-slate-400 text-[11px] mt-0.5">
                      Located in the bottom toolbar on iPhone or top right on iPad.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center shrink-0 text-xs">
                    3
                  </div>
                  <div>
                    <span className="font-bold text-indigo-700 dark:text-indigo-400 flex items-center gap-1">
                      Scroll down &amp; tap <PlusSquare size={14} className="inline" /> "Add to Home Screen" (होम स्क्रीन में जोड़ें)
                    </span>
                    <p className="text-slate-500 dark:text-slate-400 text-[11px] mt-0.5">
                      Tap 'Add' at the top right. Launch CBT-SHI directly from your home screen!
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activePlatform === 'desktop' && (
              <div className="bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 space-y-3 text-xs">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-slate-800 text-white font-bold flex items-center justify-center shrink-0 text-xs">
                    1
                  </div>
                  <div>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      Look at the browser address bar (URL bar)
                    </span>
                    <p className="text-slate-500 dark:text-slate-400 text-[11px] mt-0.5">
                      In Google Chrome, Microsoft Edge, or Brave on PC/Mac.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-slate-800 text-white font-bold flex items-center justify-center shrink-0 text-xs">
                    2
                  </div>
                  <div>
                    <span className="font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                      Click the Install icon (⊕ or 💻) in the URL bar
                    </span>
                    <p className="text-slate-500 dark:text-slate-400 text-[11px] mt-0.5">
                      Or click Menu (3 dots) → "Install CBT-SHI &amp; Haj Trainer".
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            No Play Store or App Store download needed • 100% Free
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl transition"
          >
            Done / Close
          </button>
        </div>
      </div>
    </div>
  );
};
