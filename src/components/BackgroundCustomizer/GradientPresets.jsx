import React from 'react';
import { GRADIENT_PRESETS } from '../../utils/constants';
import { useTheme } from '../../contexts/ThemeContext';
import './BackgroundCustomizer.css';

export default function GradientPresets() {
  const { theme, setBackground } = useTheme();

  return (
    <div className="gradient-presets-grid">
      {GRADIENT_PRESETS.map((preset, idx) => {
        const isActive =
          theme.background?.type === 'gradient' && theme.background?.value === preset.value;
        return (
          <div
            key={idx}
            className={`gradient-preset-card ${isActive ? 'active' : ''}`}
            style={{ background: preset.value }}
            onClick={() => setBackground('gradient', preset.value, theme.background?.opacity || 1.0)}
            title={preset.name}
          />
        );
      })}
    </div>
  );
}
