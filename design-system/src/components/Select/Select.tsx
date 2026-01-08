import React from 'react';
import './Select.css';

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectProps {
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  label?: string;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({
    options,
    value,
    onChange,
    label,
    placeholder,
    error,
    disabled = false,
  }, ref) => {
    return (
      <div className="select-wrapper">
        {label && <label className="select__label">{label}</label>}
        <select
          ref={ref}
          className={`select ${error ? 'select--error' : ''}`}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          disabled={disabled}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>
        {error && <span className="select__error">{error}</span>}
      </div>
    );
  }
);

Select.displayName = 'Select';
