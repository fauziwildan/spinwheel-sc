import React from 'react';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { SettingsProvider } from './contexts/SettingsContext';
import { WheelProvider } from './contexts/WheelContext';
import Header from './components/Header/Header';
import Controller from './components/Controller/Controller';
import SpinWheel from './components/SpinWheel/SpinWheel';
import ResultModal from './components/ResultModal/ResultModal';
import './App.css';

function AppContent() {
  const { theme } = useTheme();
  const { t } = useLanguage();

  // Check if URL has ?view=true (View Only / Display Screen tab)
  const isViewOnly = new URLSearchParams(window.location.search).get('view') === 'true';

  const bgType = theme.background?.type || 'solid';
  const bgVal = theme.background?.value || 'oklch(0.9892 0.0054 117.9205)';
  const bgOpacity = theme.background?.opacity ?? 1.0;

  // Build dynamic background style
  let bgStyle = {};
  if (bgType === 'solid') {
    bgStyle = { backgroundColor: bgVal, opacity: bgOpacity };
  } else if (bgType === 'gradient') {
    bgStyle = { background: bgVal, opacity: bgOpacity };
  } else if (bgType === 'image') {
    bgStyle = {
      backgroundImage: `url(${bgVal})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      opacity: bgOpacity,
    };
  }

  if (isViewOnly) {
    return (
      <div className="app-root">
        <div className="app-bg-layer" style={bgStyle} />
        <main className="view-only-layout">
          <SpinWheel isViewOnly={true} />
        </main>
        <ResultModal isViewOnly={true} />
      </div>
    );
  }

  return (
    <div className="app-root">
      {/* Background layer */}
      <div className="app-bg-layer" style={bgStyle} />

      {/* Header */}
      <Header />

      {/* Main App Layout */}
      <main className="app-main-layout">
        <Controller />
        <div className="wheel-display-area">
          <SpinWheel isViewOnly={false} />
        </div>
      </main>

      {/* Result Announcement Popup */}
      <ResultModal isViewOnly={false} />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <SettingsProvider>
          <WheelProvider>
            <AppContent />
          </WheelProvider>
        </SettingsProvider>
      </ThemeProvider>
    </LanguageProvider>
  );
}
