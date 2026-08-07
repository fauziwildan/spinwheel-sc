import React from 'react';

export default function SCLogo({ size = 26, className = '' }) {
  return (
    <img
      src="/logo.png"
      alt="Suddenly Creative Logo"
      width={size}
      height={size}
      className={className}
      style={{ objectFit: 'contain', display: 'block', borderRadius: '4px' }}
    />
  );
}
