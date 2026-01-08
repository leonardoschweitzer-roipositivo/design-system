import React, { useState } from 'react';
import './Dialog.css';

interface DialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: string;
  children: React.ReactNode;
  onClose?: () => void;
  size?: 'small' | 'medium' | 'large';
}

export const Dialog: React.FC<DialogProps> = ({
  open = false,
  onOpenChange,
  title,
  children,
  onClose,
  size = 'medium',
}) => {
  const isOpen = open;

  const handleClose = () => {
    onOpenChange?.(false);
    onClose?.();
  };

  if (!isOpen) return null;

  return (
    <div className="dialog-overlay" onClick={handleClose}>
      <div
        className={`dialog dialog--${size}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-labelledby="dialog-title"
      >
        <div className="dialog__header">
          <h2 id="dialog-title" className="dialog__title">
            {title}
          </h2>
          <button
            className="dialog__close"
            onClick={handleClose}
            aria-label="Close dialog"
          >
            ×
          </button>
        </div>
        <div className="dialog__content">{children}</div>
      </div>
    </div>
  );
};
