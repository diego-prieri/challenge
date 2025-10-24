import React, { forwardRef } from 'react';
import { FormFieldProps } from '../../../types';
import styles from './Input.module.scss';
import successIcon from '../../../assets/images/icons/InputFeedbackSuccess.svg';
import errorIcon from '../../../assets/images/icons/InputFeedbackError.svg';
import Image from 'next/image';

const Input = forwardRef<HTMLInputElement, FormFieldProps>(
  (
    {
      label,
      name,
      value,
      onChange,
      onBlur,
      placeholder,
      type = 'text',
      required = false,
      disabled = false,
      error,
      success = false,
      helperText,
    },
    ref
  ) => {
    const inputId = `input-${name}`;
    const errorId = `error-${name}`;
    const helperId = `helper-${name}`;

    const inputClasses = [
      styles.input,
      error && styles['input--error'],
      success && styles['input--success'],
      disabled && styles['input--disabled'],
    ]
      .filter(Boolean)
      .join(' ');

    const ariaDescribedBy = [
      error && errorId,
      helperText && helperId,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div className={styles.inputWrapper}>
        <div className={styles.inputContainer}>
          <input
            ref={ref}
            id={inputId}
            name={name}
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onBlur={onBlur}
            placeholder=" "
            required={required}
            disabled={disabled}
            className={inputClasses}
            aria-invalid={!!error}
            aria-describedby={ariaDescribedBy || undefined}
            aria-required={required}
            role="textbox"
            aria-label={label}
          />
          
          <label htmlFor={inputId} className={styles.inputLabel}>
            {label}
          </label>
          
          {success && (
            <div className={styles.inputIcon} aria-hidden="true">
              <Image src={successIcon} alt="success" />
            </div>
          )}
          
          {error && (
            <div className={styles.inputIcon} aria-hidden="true">
              <Image src={errorIcon} alt="error" />
            </div>
          )}
        </div>
        
        {error && (
          <div id={errorId} className={styles.inputError} role="alert">
            {error}
          </div>
        )}
        
        {helperText && !error && (
          <div id={helperId} className={styles.inputHelper}>
            {helperText}
          </div>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
