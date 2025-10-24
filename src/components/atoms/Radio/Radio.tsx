import React from 'react';
import { RadioProps } from '../../../types';
import styles from './Radio.module.scss';

const Radio: React.FC<RadioProps> = ({
  label,
  value,
  checked,
  onChange,
  disabled = false,
  required = false,
  description,
  price,
  isFree = false,
}) => {
  const radioId = `radio-${value.replace(/\s+/g, '-').toLowerCase()}`;

  const handleChange = () => {
    onChange(value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === ' ') {
      e.preventDefault();
      onChange(value);
    }
  };

  return (
    <div className={styles.radioWrapper}>
      <div className={styles.radioContainer}>
        <input
          type="radio"
          id={radioId}
          name={value}
          value={value}
          checked={checked}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          required={required}
          className={styles.radioInput}
        />
        <label htmlFor={radioId} className={styles.radioLabel}>
          <span className={styles.radioCustom}>
            {checked && (
              <div className={styles.radioDot} />
            )}
          </span>
          <div className={styles.radioContent}>
            <span className={styles.radioText}>{label}</span>
            {description && (
              <span className={styles.radioDescription}>{description}</span>
            )}
          </div>
          {(price !== undefined || isFree) && (
            <span className={styles.radioPrice}>
              {isFree ? 'Grátis' : `R$ ${price?.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}
            </span>
          )}
        </label>
      </div>
    </div>
  );
};

export default Radio;
