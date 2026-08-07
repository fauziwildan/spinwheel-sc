import React, { createContext, useContext, useEffect, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useBroadcastSync } from '../hooks/useBroadcastSync';
import { STORAGE_KEYS, PRESET_THEMES } from '../utils/constants';

const ThemeContext = createContext();

const DEFAULT_THEME = PRESET_THEMES[0]; // Light Green theme

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage(STORAGE_KEYS.THEME, DEFAULT_THEME);
  const [isDarkMode, setIsDarkMode] = useLocalStorage('spinwheel_dark_mode', false);

  const handleBroadcastMessage = useCallback((message) => {
    if (!message || !message.type) return;
    if (message.type === 'THEME_UPDATE') {
      setTheme(message.data);
    } else if (message.type === 'DARKMODE_UPDATE') {
      setIsDarkMode(message.data);
    }
  }, [setTheme, setIsDarkMode]);

  const { broadcastMessage } = useBroadcastSync(handleBroadcastMessage);

  // Sync dark mode data attribute on <html> element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [isDarkMode]);

  const updateTheme = (updates) => {
    setTheme((prev) => {
      const nextTheme = { ...prev, ...updates };
      broadcastMessage('THEME_UPDATE', nextTheme);
      return nextTheme;
    });
  };

  const applyPresetTheme = (presetId) => {
    const found = PRESET_THEMES.find((p) => p.id === presetId);
    if (found) {
      setTheme((prev) => {
        const nextTheme = {
          ...found,
          background: prev.background || found.background,
        };
        broadcastMessage('THEME_UPDATE', nextTheme);
        return nextTheme;
      });
    }
  };

  const setBackground = (type, value, opacity = 1.0) => {
    setTheme((prev) => {
      const nextTheme = {
        ...prev,
        background: { type, value, opacity },
      };
      broadcastMessage('THEME_UPDATE', nextTheme);
      return nextTheme;
    });
  };

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => {
      const nextMode = !prev;
      broadcastMessage('DARKMODE_UPDATE', nextMode);
      return nextMode;
    });
  };

  const resetTheme = () => {
    setTheme(DEFAULT_THEME);
    setIsDarkMode(false);
    broadcastMessage('THEME_UPDATE', DEFAULT_THEME);
    broadcastMessage('DARKMODE_UPDATE', false);
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        updateTheme,
        applyPresetTheme,
        setBackground,
        isDarkMode,
        toggleDarkMode,
        resetTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
