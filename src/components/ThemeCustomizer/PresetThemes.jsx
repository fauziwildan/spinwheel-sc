import React from 'react';
import { PRESET_THEMES } from '../../utils/constants';
import { useTheme } from '../../contexts/ThemeContext';
import './ThemeCustomizer.css';

export default function PresetThemes() {
  const { theme, applyPresetTheme } = useTheme();

  return (
    <div className="preset-themes-grid">
      {PRESET_THEMES.map((preset) => {
        const isActive = theme.id === preset.id;
        return (
          <div
            key={preset.id}
            className={`preset-theme-card ${isActive ? 'active' : ''}`}
            onClick={() => applyPresetTheme(preset.id)}
          >
            <div className="preset-palette-preview">
              {preset.colors.slice(0, 5).map((color, idx) => (
                <div
                  key={idx}
                  className="palette-swatch"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
            <span className="preset-name">{preset.name}</span>
          </div>
        );
      })}
    </div>
  );
}
