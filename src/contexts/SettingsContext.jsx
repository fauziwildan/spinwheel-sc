import React, { createContext, useContext, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useBroadcastSync } from '../hooks/useBroadcastSync';
import { STORAGE_KEYS } from '../utils/constants';

const SettingsContext = createContext();

const DEFAULT_SETTINGS = {
  soundEnabled: true,
  autoRemoveWinner: false,
  spinDuration: 4, // seconds
  wheelSize: 100, // percentage (50–150)
};

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useLocalStorage(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);

  // Broadcast sync for realtime View window updates
  const handleBroadcastMessage = useCallback(
    (message) => {
      if (message && message.type === 'SETTINGS_UPDATE') {
        setSettings(message.data);
      }
    },
    [setSettings]
  );

  const { broadcastMessage } = useBroadcastSync(handleBroadcastMessage);

  const updateSetting = (key, value) => {
    setSettings((prev) => {
      const next = { ...prev, [key]: value };
      broadcastMessage('SETTINGS_UPDATE', next);
      return next;
    });
  };

  const resetSettings = () => {
    setSettings(DEFAULT_SETTINGS);
    broadcastMessage('SETTINGS_UPDATE', DEFAULT_SETTINGS);
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSetting, resetSettings, setSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within SettingsProvider');
  }
  return context;
}
