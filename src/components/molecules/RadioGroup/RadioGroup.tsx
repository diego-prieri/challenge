import React from 'react';
import { RadioGroupProps } from '../../../types';
import Radio from '../../atoms/Radio';
import styles from './RadioGroup.module.scss';

const RadioGroup: React.FC<RadioGroupProps> = ({
  name,
  options,
  value,
  onChange,
  required = false,
  error,
}) => {
  const groupId = `radio-group-${name}`;
  const errorId = `radio-group-error-${name}`;

  return (
    <div className={styles.radioGroup}>
      <fieldset className={styles.radioGroup__fieldset}>
        <legend className={styles.radioGroup__legend}>
          {required && (
            <span className={styles.radioGroup__required} aria-label="required">
              *
            </span>
          )}
        </legend>
        
        <div className={styles.radioGroup__options}>
          {options.map((option) => (
            <div key={option.id} className={option.className}>
              <Radio
                label={option.label}
                value={option.id}
                checked={value === option.id}
                onChange={onChange}
                description={option.description}
                price={option.price}
                isFree={option.isFree}
              />
            </div>
          ))}
        </div>
      </fieldset>
      
      {error && (
        <div id={errorId} className={styles.radioGroup__error} role="alert">
          {error}
        </div>
      )}
    </div>
  );
};

export default RadioGroup;
