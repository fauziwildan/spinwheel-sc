import React from 'react';
import { FONTS_LIST } from '../../utils/constants';
import { useTheme } from '../../contexts/ThemeContext';
import './ThemeCustomizer.css';

export default function FontSelector() {
  const { theme, updateTheme } = useTheme();

  return (
    <div className="font-selector-container">
      <select
        value={theme.fontFamily || 'Inter'}
        onChange={(e) => updateTheme({ fontFamily: e.target.value })}
        className="font-select-dropdown"
      >
        {FONTS_LIST.map((font) => (
          <option key={font.value} value={font.value} style={{ fontFamily: font.value }}>
            {font.label}
          </option>
        ))}
      </select>
    </div>
  );
}
