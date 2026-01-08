import React from 'react';
import './Toggle.css';

interface ToggleProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  id?: string;
  label?: string;
}

export const Toggle: React.FC<ToggleProps> = ({
  checked = false,
  onChange,
  disabled = false,
  id,
  label,
}) => {
  const toggleId = id || `toggle-${Math.random()}`;

  return (
    <div className="toggle-wrapper">
      <input
        id={toggleId}
        type="checkbox"
        className="toggle-input"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
        disabled={disabled}
      />
      <label htmlFor={toggleId} className="toggle-label">
        <span className="toggle-thumb" />
      </label>
      {label && <span className="toggle-text">{label}</span>}
    </div>
  );
};
