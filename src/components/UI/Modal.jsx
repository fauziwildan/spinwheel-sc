import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import './UI.css';

export default function Modal({ isOpen, onClose, title, children, hideClose = false }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen && !hideClose) {
        onClose?.();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, hideClose]);

  if (!isOpen) return null;

  const handleOverlayClick = () => {
    if (!hideClose) {
      onClose?.();
    }
  };

  return (
    <div className="ui-modal-overlay" onClick={handleOverlayClick}>
      <div
        className="ui-modal-container"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={title || 'Modal'}
      >
        <div className="ui-modal-header">
          {title ? <h3 className="ui-modal-title">{title}</h3> : <div />}
          {!hideClose ? (
            <button className="ui-modal-close" onClick={onClose} aria-label="Close modal">
              <X size={20} />
            </button>
          ) : null}
        </div>
        <div className="ui-modal-body">{children}</div>
      </div>
    </div>
  );
}
