import React from 'react';
import './Slider.css';

interface SliderProps {
  min?: number;
  max?: number;
  value?: number;
  onChange?: (value: number) => void;
  step?: number;
  label?: string;
  disabled?: boolean;
}

export const Slider: React.FC<SliderProps> = ({
  min = 0,
  max = 100,
  value = 0,
  onChange,
  step = 1,
  label,
  disabled = false,
}) => {
  return (
    <div className="slider-wrapper">
      {label && <label className="slider__label">{label}</label>}
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange?.(Number(e.target.value))}
        step={step}
        disabled={disabled}
        className="slider"
        style={{
          background: `linear-gradient(to right, #007bff 0%, #007bff ${
            ((value - min) / (max - min)) * 100
          }%, #e0e0e0 ${((value - min) / (max - min)) * 100}%, #e0e0e0 100%)`,
        }}
      />
      <div className="slider__value">{value}</div>
    </div>
  );
};
