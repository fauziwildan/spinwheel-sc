import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';
import PresetThemes from './PresetThemes';
import FontSelector from './FontSelector';
import Slider from '../UI/Slider';
import './ThemeCustomizer.css';

export default function ThemeCustomizer() {
  const { theme, updateTheme } = useTheme();
  const { t } = useLanguage();

  const handleBorderColorChange = (e) => {
    updateTheme({ borderColor: e.target.value });
  };

  const handlePointerStyleChange = (style) => {
    updateTheme({ pointerStyle: style });
  };

  return (
    <div className="theme-customizer">
      {/* Preset Themes */}
      <div className="customizer-section">
        <label className="customizer-section-title">{t('presetThemes')}</label>
        <PresetThemes />
      </div>

      {/* Font Family */}
      <div className="customizer-section">
        <label className="customizer-section-title">Font Family</label>
        <FontSelector />
      </div>

      {/* Font Size Slider */}
      <div className="customizer-section">
        <Slider
          label={t('fontSize')}
          min={10}
          max={24}
          value={theme.fontSize || 14}
          onChange={(val) => updateTheme({ fontSize: val })}
          unit="px"
        />
      </div>

      {/* Border Width Slider */}
      <div className="customizer-section">
        <Slider
          label={t('borderWidth')}
          min={0}
          max={8}
          value={theme.borderWidth || 2}
          onChange={(val) => updateTheme({ borderWidth: val })}
          unit="px"
        />
      </div>

      {/* Border Color */}
      <div className="customizer-section">
        <div className="color-input-field">
          <input
            type="color"
            value={theme.borderColor || '#FFFFFF'}
            onChange={handleBorderColorChange}
            className="color-picker-swatch"
          />
          <span>Border Color</span>
        </div>
      </div>

      {/* Pointer Style */}
      <div className="customizer-section">
        <label className="customizer-section-title">{t('pointerStyle')}</label>
        <div className="pointer-style-group">
          {['arrow', 'triangle', 'diamond'].map((style) => (
            <button
              key={style}
              className={`pointer-option-btn ${(theme.pointerStyle || 'arrow') === style ? 'active' : ''}`}
              onClick={() => handlePointerStyleChange(style)}
            >
              {style.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
