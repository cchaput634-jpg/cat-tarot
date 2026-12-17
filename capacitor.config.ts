import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.tarotchats.grimoire',
  appName: 'Grimoire Oracles',
  webDir: 'dist',
  android: {
    backgroundColor: '#131217',
  },
  plugins: {
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#131217',
    },
  },
};

export default config;
