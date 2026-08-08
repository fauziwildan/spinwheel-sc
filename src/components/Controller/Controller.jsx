import React, { useState } from 'react';
import { List, Palette, Image as ImageIcon, Settings as SettingsIcon, History as HistoryIcon } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useSettings } from '../../contexts/SettingsContext';
import ItemList from './ItemList';
import BulkInput from './BulkInput';
import FileImport from './FileImport';
import ThemeCustomizer from '../ThemeCustomizer/ThemeCustomizer';
import BackgroundCustomizer from '../BackgroundCustomizer/BackgroundCustomizer';
import History from '../History/History';
import Toggle from '../UI/Toggle';
import Slider from '../UI/Slider';
import './Controller.css';

export default function Controller() {
  const { t } = useLanguage();
  const { settings, updateSetting } = useSettings();

  const [activeTab, setActiveTab] = useState('items'); // items | theme | background | settings | history
  const [itemsSubtab, setItemsSubtab] = useState('single'); // single | bulk | import

  return (
    <aside className="controller-panel">
      {/* Primary Tab Navigation */}
      <div className="controller-tabs-header">
        <button
          className={`controller-tab-btn ${activeTab === 'items' ? 'active' : ''}`}
          onClick={() => setActiveTab('items')}
        >
          <List size={14} />
          <span>{t('items')}</span>
        </button>
        <button
          className={`controller-tab-btn ${activeTab === 'theme' ? 'active' : ''}`}
          onClick={() => setActiveTab('theme')}
        >
          <Palette size={14} />
          <span>{t('theme')}</span>
        </button>
        <button
          className={`controller-tab-btn ${activeTab === 'background' ? 'active' : ''}`}
          onClick={() => setActiveTab('background')}
        >
          <ImageIcon size={14} />
          <span>{t('background')}</span>
        </button>
        <button
          className={`controller-tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          <SettingsIcon size={14} />
          <span>{t('settings')}</span>
        </button>
        <button
          className={`controller-tab-btn ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          <HistoryIcon size={14} />
          <span>{t('history')}</span>
        </button>
      </div>

      {/* Tab Contents */}
      <div className="controller-tab-body">
        {/* ITEMS TAB */}
        {activeTab === 'items' && (
          <div>
            <div className="items-subtabs">
              <button
                className={`items-subtab-btn ${itemsSubtab === 'single' ? 'active' : ''}`}
                onClick={() => setItemsSubtab('single')}
              >
                Manual
              </button>
              <button
                className={`items-subtab-btn ${itemsSubtab === 'bulk' ? 'active' : ''}`}
                onClick={() => setItemsSubtab('bulk')}
              >
                Bulk Paste
              </button>
              <button
                className={`items-subtab-btn ${itemsSubtab === 'import' ? 'active' : ''}`}
                onClick={() => setItemsSubtab('import')}
              >
                CSV/TXT
              </button>
            </div>

            {itemsSubtab === 'single' && <ItemList />}
            {itemsSubtab === 'bulk' && <BulkInput />}
            {itemsSubtab === 'import' && <FileImport />}
          </div>
        )}

        {/* THEME TAB */}
        {activeTab === 'theme' && <ThemeCustomizer />}

        {/* BACKGROUND TAB */}
        {activeTab === 'background' && <BackgroundCustomizer />}

        {/* SETTINGS TAB */}
        {activeTab === 'settings' && (
          <div className="settings-section">
            <Toggle
              checked={settings.soundEnabled}
              onChange={(val) => updateSetting('soundEnabled', val)}
              label={t('soundEffects')}
            />
            <Toggle
              checked={settings.autoRemoveWinner}
              onChange={(val) => updateSetting('autoRemoveWinner', val)}
              label={t('autoRemoveWinner')}
            />
            <Slider
              label="Spin Duration"
              min={2}
              max={10}
              value={settings.spinDuration || 4}
              onChange={(val) => updateSetting('spinDuration', val)}
              unit="s"
            />
            <Slider
              label={t('wheelSize')}
              min={50}
              max={150}
              step={5}
              value={settings.wheelSize || 100}
              onChange={(val) => updateSetting('wheelSize', val)}
              unit="%"
            />
          </div>
        )}

        {/* HISTORY TAB */}
        {activeTab === 'history' && <History />}
      </div>
    </aside>
  );
}
