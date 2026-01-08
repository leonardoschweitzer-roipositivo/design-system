import React from 'react';
import './RadioGroup.css';

interface RadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface RadioGroupProps {
  name: string;
  options: RadioOption[];
  value?: string;
  onChange?: (value: string) => void;
  label?: string;
  direction?: 'horizontal' | 'vertical';
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  name,
  options,
  value,
  onChange,
  label,
  direction = 'vertical',
}) => {
  return (
    <div className="radio-group">
      {label && <label className="radio-group__label">{label}</label>}
      <div className={`radio-group__container radio-group--${direction}`}>
        {options.map((option) => (
          <div key={option.value} className="radio-wrapper">
            <input
              id={`${name}-${option.value}`}
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={(e) => onChange?.(e.target.value)}
              disabled={option.disabled}
              className="radio"
            />
            <label htmlFor={`${name}-${option.value}`} className="radio__label">
              {option.label}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};
