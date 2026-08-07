import React, { useRef } from 'react';
import { Upload, Image as ImageIcon } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';
import GradientPresets from './GradientPresets';
import Slider from '../UI/Slider';
import Button from '../UI/Button';
import './BackgroundCustomizer.css';

export default function BackgroundCustomizer() {
  const { theme, setBackground } = useTheme();
  const { t } = useLanguage();
  const fileRef = useRef(null);

  const bgType = theme.background?.type || 'solid';
  const bgVal = theme.background?.value || '#FFFFFF';
  const bgOpacity = theme.background?.opacity ?? 1.0;

  const handleTypeChange = (type) => {
    let defaultValue = '#FFFFFF';
    if (type === 'gradient') {
      defaultValue = 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)';
    } else if (type === 'image') {
      defaultValue = bgVal.startsWith('data:') ? bgVal : '';
    }
    setBackground(type, defaultValue, bgOpacity);
  };

  const handleSolidChange = (e) => {
    setBackground('solid', e.target.value, bgOpacity);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert('Image file is too large! Please select an image under 2MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target.result;
      setBackground('image', dataUrl, bgOpacity);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="bg-customizer">
      {/* Background Type Tabs */}
      <div className="bg-type-tabs">
        <button
          className={`bg-type-tab-btn ${bgType === 'solid' ? 'active' : ''}`}
          onClick={() => handleTypeChange('solid')}
        >
          {t('solidColor')}
        </button>
        <button
          className={`bg-type-tab-btn ${bgType === 'gradient' ? 'active' : ''}`}
          onClick={() => handleTypeChange('gradient')}
        >
          {t('gradient')}
        </button>
        <button
          className={`bg-type-tab-btn ${bgType === 'image' ? 'active' : ''}`}
          onClick={() => handleTypeChange('image')}
        >
          {t('uploadImage')}
        </button>
      </div>

      {/* Solid Color Controls */}
      {bgType === 'solid' && (
        <div className="customizer-section">
          <div className="color-input-field">
            <input
              type="color"
              value={bgVal.startsWith('#') ? bgVal : '#FFFFFF'}
              onChange={handleSolidChange}
              className="color-picker-swatch"
            />
            <span>Choose Solid Color</span>
          </div>
        </div>
      )}

      {/* Gradient Controls */}
      {bgType === 'gradient' && (
        <div className="customizer-section">
          <label className="customizer-section-title">Select Gradient</label>
          <GradientPresets />
        </div>
      )}

      {/* Image Upload Controls */}
      {bgType === 'image' && (
        <div className="customizer-section">
          <input
            type="file"
            ref={fileRef}
            onChange={handleImageUpload}
            accept="image/*"
            style={{ display: 'none' }}
          />
          <div className="bg-image-upload-box" onClick={() => fileRef.current?.click()}>
            <Upload size={24} style={{ margin: '0 auto 0.5rem', color: 'var(--muted-foreground)' }} />
            <p style={{ fontSize: '0.8125rem', fontWeight: 600 }}>Upload Background Image</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>JPG, PNG, WebP (Max 2MB)</p>
          </div>

          {bgVal.startsWith('data:') && (
            <img src={bgVal} alt="Background Preview" className="bg-preview-thumbnail" />
          )}
        </div>
      )}

      {/* Opacity Slider */}
      <div className="customizer-section">
        <Slider
          label={t('opacity')}
          min={0.1}
          max={1.0}
          step={0.05}
          value={bgOpacity}
          onChange={(val) => setBackground(bgType, bgVal, val)}
          unit=""
        />
      </div>
    </div>
  );
}
