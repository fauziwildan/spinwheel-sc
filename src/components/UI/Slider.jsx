import React from 'react';
import './UI.css';

export default function Slider({ label, min, max, step = 1, value, onChange, unit = '' }) {
  return (
    <div className="ui-slider-container">
      <div className="ui-slider-header">
        <span>{label}</span>
        <span>{value}{unit}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="ui-slider-input"
      />
    </div>
  );
}
