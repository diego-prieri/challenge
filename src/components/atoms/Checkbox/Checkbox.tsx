import React from 'react';
import { CheckboxProps } from '../../types';
import styles from './Checkbox.module.scss';

const Checkbox: React.FC<CheckboxProps> = ({
  label,
  checked,
  onChange,
  disabled = false,
  required = false,
  error,
}) => {
  const checkboxId = `checkbox-${label.replace(/\s+/g, '-').toLowerCase()}`;
  const errorId = `checkbox-error-${label.replace(/\s+/g, '-').toLowerCase()}`;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.checked);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === ' ') {
      e.preventDefault();
      onChange(!checked);
    }
  };

  return (
    <div className={styles.checkboxWrapper}>
      <div className={styles.checkboxContainer}>
        <input
          type="checkbox"
          id={checkboxId}
          checked={checked}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          required={required}
          className={styles.checkboxInput}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          aria-required={required}
        />
        <label htmlFor={checkboxId} className={styles.checkboxLabel}>
          <span className={styles.checkboxCustom}>
            {checked && (
              <svg
                className={styles.checkboxIcon}
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10 3L4.5 8.5L2 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </span>
          <span className={styles.checkboxText}>{label}</span>
        </label>
      </div>
      
      {error && (
        <div id={errorId} className={styles.checkboxError} role="alert">
          {error}
        </div>
      )}
    </div>
  );
};

export default Checkbox;
