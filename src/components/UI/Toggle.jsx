import React from 'react';
import './UI.css';

export default function Toggle({ checked, onChange, label }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onChange(!checked);
    }
  };

  return (
    <label className="ui-toggle-wrapper">
      <div
        className={`ui-toggle-switch ${checked ? 'checked' : ''}`}
        onClick={() => onChange(!checked)}
        onKeyDown={handleKeyDown}
        role="switch"
        aria-checked={checked}
        tabIndex={0}
      >
        <div className="ui-toggle-thumb" />
      </div>
      {label ? <span className="ui-toggle-label">{label}</span> : null}
    </label>
  );
}
