import React from 'react';
import './Switch.css';

interface SwitchProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  id?: string;
  label?: string;
}

export const Switch: React.FC<SwitchProps> = ({
  checked = false,
  onChange,
  disabled = false,
  id,
  label,
}) => {
  const switchId = id || `switch-${Math.random()}`;

  return (
    <div className="switch-wrapper">
      <input
        id={switchId}
        type="checkbox"
        className="switch-input"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
        disabled={disabled}
      />
      <label htmlFor={switchId} className="switch-label">
        <span className="switch-thumb" />
      </label>
      {label && <span className="switch-text">{label}</span>}
    </div>
  );
};
