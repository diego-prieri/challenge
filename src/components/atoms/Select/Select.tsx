import React from 'react';
import { SelectProps } from '../../types';
import styles from './Select.module.scss';

const Select: React.FC<SelectProps> = ({
  label,
  name,
  value,
  onChange,
  options,
  placeholder,
  required = false,
  disabled = false,
  error,
}) => {
  const selectId = `select-${name}`;
  const errorId = `select-error-${name}`;

  const selectClasses = [
    styles.select,
    error && styles['select--error'],
    disabled && styles['select--disabled'],
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={styles.selectWrapper}>
      <div className={styles.selectContainer}>
        <select
          id={selectId}
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          disabled={disabled}
          className={selectClasses}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          aria-required={required}
        >
          <option value="" disabled hidden>
            {/* Empty option for floating label detection */}
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        
        <label htmlFor={selectId} className={styles.selectLabel}>
          {label}
        </label>
        
        <div className={styles.selectIcon} aria-hidden="true">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4 6L8 10L12 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
      
      {error && (
        <div id={errorId} className={styles.selectError} role="alert">
          {error}
        </div>
      )}
    </div>
  );
};

export default Select;
