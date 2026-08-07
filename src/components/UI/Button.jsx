import React from 'react';
import './UI.css';

export default function Button({
  children,
  variant = 'primary', // primary | secondary | destructive | ghost | outline
  size = 'md',        // sm | md | lg
  icon: Icon,
  disabled = false,
  onClick,
  className = '',
  ...props
}) {
  return (
    <button
      className={`ui-btn ui-btn-${variant} ui-btn-${size} ${className}`}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {Icon ? <Icon className="ui-btn-icon" size={size === 'sm' ? 14 : size === 'lg' ? 20 : 16} /> : null}
      {children ? <span>{children}</span> : null}
    </button>
  );
}
