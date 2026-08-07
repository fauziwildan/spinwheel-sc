import React, { useRef } from 'react';
import { Sun, Moon, Maximize2, Minimize2, ExternalLink, Download, Upload, Globe } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { useWheel } from '../../contexts/WheelContext';
import { useSettings } from '../../contexts/SettingsContext';
import { useFullscreen } from '../../hooks/useFullscreen';
import { exportConfigJSON, importConfigJSON } from '../../utils/storage';
import Button from '../UI/Button';
import SCLogo from './SCLogo';
import './Header.css';

export default function Header() {
  const { isDarkMode, toggleDarkMode, theme, setTheme } = useTheme();
  const { lang, toggleLang, t } = useLanguage();
  const { items, history, setItems } = useWheel();
  const { settings, setSettings } = useSettings();
  const { isFullscreen, toggleFullscreen } = useFullscreen();

  const fileInputRef = useRef(null);

  const handleExport = () => {
    exportConfigJSON({
      items,
      theme,
      settings,
      history,
    });
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const data = await importConfigJSON(file);
      if (data.items) setItems(data.items);
      if (data.theme) setTheme(data.theme);
      if (data.settings) setSettings(data.settings);
      alert('Configuration loaded successfully!');
    } catch (err) {
      alert(err.message);
    }
    e.target.value = '';
  };

  const openViewOnlyWindow = () => {
    window.open('?view=true', '_blank', 'width=900,height=700');
  };

  return (
    <header className="app-header">
      <div className="header-brand">
        <div className="header-logo">
          <SCLogo size={22} />
        </div>
        <div className="header-title-group">
          <h1>{t('appTitle')}</h1>
          <p>{t('subtitle')}</p>
        </div>
      </div>

      <div className="header-actions">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".json"
          style={{ display: 'none' }}
        />

        <Button
          variant="outline"
          size="sm"
          onClick={toggleLang}
          className="lang-btn"
          icon={Globe}
          title="Switch Language"
        >
          {lang.toUpperCase()}
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={openViewOnlyWindow}
          icon={ExternalLink}
          title={t('openViewWindow')}
        >
          View Screen
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={handleExport}
          icon={Download}
          title={t('exportConfig')}
        />

        <Button
          variant="outline"
          size="sm"
          onClick={handleImportClick}
          icon={Upload}
          title={t('importConfig')}
        />

        <Button
          variant="outline"
          size="sm"
          onClick={toggleFullscreen}
          icon={isFullscreen ? Minimize2 : Maximize2}
          title={t('fullscreen')}
        />

        <Button
          variant="outline"
          size="sm"
          onClick={toggleDarkMode}
          icon={isDarkMode ? Sun : Moon}
          title={t('darkTheme')}
        />
      </div>
    </header>
  );
}
