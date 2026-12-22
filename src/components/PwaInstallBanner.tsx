import React, { useEffect, useState } from 'react';
import { Download, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const DISMISS_KEY = 'be_pwa_install_dismissed';

const PwaInstallBanner: React.FC = () => {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(DISMISS_KEY) === '1') return;
    if (window.matchMedia('(display-mode: standalone)').matches) return;

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
      setVisible(true);
    };

    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const dismiss = () => {
    localStorage.setItem(DISMISS_KEY, '1');
    setVisible(false);
  };

  const install = async () => {
    if (!deferred) return;
    await deferred.prompt();
    await deferred.userChoice;
    setVisible(false);
    setDeferred(null);
  };

  if (!visible) return null;

  return (
    <div className="safe-area-toast fixed left-3 right-3 z-[200] rounded-xl border border-gold/30 bg-navy p-4 text-white shadow-2xl sm:left-auto sm:right-4 sm:max-w-sm">
      <div className="flex items-start gap-3">
        <Download size={22} className="text-gold shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          <p className="text-base font-semibold">Installer Blessing Event</p>
          <p className="mt-1 text-base leading-relaxed text-white/80">Retrouvez le site facilement depuis votre écran d'accueil.</p>
          <div className="flex gap-2 mt-3">
            <button
              type="button"
              onClick={install}
              className="min-h-11 rounded-lg bg-gold px-4 text-sm font-bold uppercase tracking-wider text-navy"
            >
              Installer
            </button>
            <button
              type="button"
              onClick={dismiss}
              className="min-h-11 rounded-lg px-3 text-sm uppercase tracking-wider text-white/80"
            >
              Plus tard
            </button>
          </div>
        </div>
        <button type="button" onClick={dismiss} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white/75 hover:bg-white/10 hover:text-white" aria-label="Fermer">
          <X size={18} />
        </button>
      </div>
    </div>
  );
};

export default PwaInstallBanner;
