import React from 'react';
import './Alert.css';

interface AlertProps {
  title: string;
  description?: string;
  variant?: 'info' | 'success' | 'warning' | 'danger';
  onClose?: () => void;
  children?: React.ReactNode;
}

export const Alert: React.FC<AlertProps> = ({
  title,
  description,
  variant = 'info',
  onClose,
  children,
}) => {
  return (
    <div className={`alert alert--${variant}`}>
      <div className="alert__content">
        <h4 className="alert__title">{title}</h4>
        {(description || children) && (
          <div className="alert__description">
            {description || children}
          </div>
        )}
      </div>
      {onClose && (
        <button className="alert__close" onClick={onClose}>
          ×
        </button>
      )}
    </div>
  );
};
