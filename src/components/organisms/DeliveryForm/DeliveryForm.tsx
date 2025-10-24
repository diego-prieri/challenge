import React, { useState } from 'react';
import { DeliveryOption, ValidationErrors } from '../../../types';
import { RadioGroup, FormSection } from '../../molecules';
import styles from './DeliveryForm.module.scss';
import arrowDownIcon from '../../../assets/images/icons/angleDown.svg';
import Image from 'next/image';

interface DeliveryFormProps {
  selectedOption: string;
  options: DeliveryOption[];
  errors: ValidationErrors;
  onChange: (optionId: string) => void;
  onShowMoreOptions?: () => void;
}

const DeliveryForm: React.FC<DeliveryFormProps> = ({
  selectedOption,
  options,
  errors,
  onChange,
  onShowMoreOptions,
}) => {
  const [showAllOptions, setShowAllOptions] = useState(false);
  
  const hasMoreOptions = options.length > 1;

  const handleToggleOptions = () => {
    const newState = !showAllOptions;
    setShowAllOptions(newState);
    if (newState && onShowMoreOptions) {
      onShowMoreOptions();
    }
  };

  return (
    <FormSection title="Entrega">
      <RadioGroup
        name="delivery"
        options={options.map(({ id, name, address, price, isFree }, index) => ({
          id,
          label: name,
          description: address,
          price,
          isFree,
          className: index > 0 && !showAllOptions ? styles.deliveryForm__optionHidden : undefined,
        }))}
        value={selectedOption}
        onChange={onChange}
        required
        error={errors.delivery}
      />
      
      {hasMoreOptions && (
        <button
          type="button"
          onClick={handleToggleOptions}
          className={styles.deliveryForm__moreOptions}
        >
          <span>{showAllOptions ? 'Menos opções' : 'Mais opções'}</span>
          <Image 
            src={arrowDownIcon} 
            alt={showAllOptions ? "arrow up" : "arrow down"}
            className={showAllOptions ? styles.deliveryForm__iconRotated : undefined}
          />
        </button>
      )}
    </FormSection>
  );
};

export default DeliveryForm;
