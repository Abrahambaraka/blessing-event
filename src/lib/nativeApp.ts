import { useEffect } from 'react';
import { Capacitor } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';

/** Configuration native Capacitor (iOS / Android) */
export async function initNativeApp(): Promise<void> {
  if (!Capacitor.isNativePlatform()) return;

  try {
    const platform = Capacitor.getPlatform();
    document.documentElement.classList.add(`capacitor-${platform}`);

    if (platform === 'android') {
      const statusBarInfo = await StatusBar.getInfo();
      const inset = statusBarInfo.visible ? statusBarInfo.height : 0;
      document.documentElement.style.setProperty('--native-status-bar-inset', `${inset}px`);
    }

    await StatusBar.setStyle({ style: Style.Light });
    await StatusBar.setBackgroundColor({ color: '#FFFFFF' });
  } finally {
    await SplashScreen.hide();
  }
}

export function useNativeAppInit(): void {
  useEffect(() => {
    void initNativeApp().catch((error: unknown) => {
      console.error('Impossible de configurer l’interface native.', error);
    });
  }, []);
}
