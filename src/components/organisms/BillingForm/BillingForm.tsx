import React from 'react';
import { BillingInfo, PayerInfo, ValidationErrors } from '../../../types';
import { Input, Select, Checkbox } from '../../atoms';
import { FormSection } from '../../molecules';
import { createFieldChangeHandler } from '../../../utils/formHelpers';
import styles from './BillingForm.module.scss';
import pinLocationIcon from '../../../assets/images/icons/pinLocation.svg';
import Image from 'next/image';

interface BillingFormProps {
  data: BillingInfo;
  payerData: PayerInfo;
  errors: ValidationErrors;
  onChange: (data: BillingInfo) => void;
  onPayerChange: (data: PayerInfo) => void;
  onCepLookup?: () => void;
}

const countryOptions = [
  { value: 'BR', label: 'Brasil' },
  { value: 'US', label: 'Estados Unidos' },
  { value: 'AR', label: 'Argentina' },
  { value: 'CL', label: 'Chile' },
  { value: 'CO', label: 'Colômbia' },
  { value: 'MX', label: 'México' },
];

const BillingForm: React.FC<BillingFormProps> = ({
  data,
  payerData,
  errors,
  onChange,
  onPayerChange,
  onCepLookup,
}) => {
  const handleFieldChange = createFieldChangeHandler(data, onChange);
  const handlePayerFieldChange = createFieldChangeHandler(payerData, onPayerChange);

  const handleChangeAddress = () => {
    onPayerChange({ ...payerData, cep: '', address: '', city: '', state: '' });
  };

  return (
    <FormSection title="Dados para nota fiscal">
      <Select
        label="País"
        name="country"
        value={data.country}
        onChange={handleFieldChange('country')}
        options={countryOptions}
        required
        error={errors.country}
      />
      
      <Input
        label="CPF ou CNPJ"
        name="cpfOrCnpj"
        type="text"
        value={data.cpfOrCnpj}
        onChange={handleFieldChange('cpfOrCnpj')}
        required
        error={errors.cpfOrCnpj}
        success={!errors.cpfOrCnpj && data.cpfOrCnpj.length > 0}
        placeholder="Digite seu CPF ou CNPJ"
      />

      <h3 className={styles.billingForm__subtitle}>Dados de quem vai fazer o pagamento</h3>

      <Input
        label="Nome"
        name="firstName"
        type="text"
        value={payerData.firstName}
        onChange={handlePayerFieldChange('firstName')}
        required
        error={errors.firstName}
        success={!errors.firstName && payerData.firstName.length > 0}
        placeholder="Digite seu nome"
      />
      
      <Input
        label="Sobrenome"
        name="lastName"
        type="text"
        value={payerData.lastName}
        onChange={handlePayerFieldChange('lastName')}
        required
        error={errors.lastName}
        success={!errors.lastName && payerData.lastName.length > 0}
        placeholder="Digite seu sobrenome"
      />
      
      <Input
        label="Telefone com DDD"
        name="phone"
        type="tel"
        value={payerData.phone}
        onChange={handlePayerFieldChange('phone')}
        required
        error={errors.phone}
        success={!errors.phone && payerData.phone.length > 0}
        placeholder="Digite seu telefone"
      />
      
      {!payerData.address ? (
        <div className={styles.billingForm__cepContainer}>
          <Input
            label="CEP"
            name="cep"
            type="text"
            value={payerData.cep}
            onChange={handlePayerFieldChange('cep')}
            required
            error={errors.cep}
            success={!errors.cep && payerData.cep.length > 0}
            placeholder="Digite seu CEP"
          />
          
          {onCepLookup && (errors.cep || payerData.cep.length === 0) && (
            <button
              type="button"
              onClick={onCepLookup}
              className={styles.billingForm__cepLookup}
            >
              Não sei meu CEP
            </button>
          )}
        </div>
      ) : (
        // TODO: Separate street and neighborhood
        <div className={styles.billingForm__address}>
          <div className={styles.billingForm__address__info}>
            <Image src={pinLocationIcon} alt="Localização" width={24} height={24} />
            <div className={styles.billingForm__address__details}>
              <p>{payerData.address}</p>
              <p><b>CEP {payerData.cep}</b> - {payerData.city}</p>
              <p>{payerData.state}</p>
            </div>
          </div>
          <button
            type="button"
            className={styles.billingForm__address__change}
            onClick={handleChangeAddress}
          >
            Alterar
          </button>
        </div>
      )}
      
      {payerData.address && (
        <>
          <div className={styles.billingForm__row}>
            <div className={styles.billingForm__numberContainer}>
              <Input
                label="Número"
                name="number"
                type="text"
                value={payerData.number || ''}
                onChange={handlePayerFieldChange('number')}
                error={errors.number}
                placeholder="Digite o número"
              />
              
              <div className={styles.billingForm__numberCheckbox}>
                <Checkbox
                  label="Sem número"
                  checked={!payerData.number}
                  onChange={(checked: boolean) => handlePayerFieldChange('number')(checked ? '' : (payerData.number ?? ''))}
                />
              </div>
            </div>
            
            <Input
              label="Complemento (opcional)"
              name="complement"
              type="text"
              value={payerData.complement || ''}
              onChange={handlePayerFieldChange('complement')}
              error={errors.complement}
              success={!errors.complement && (payerData.complement?.length || 0) > 0}
              placeholder="Digite o complemento"
            />
          </div>
        </>
      )}
      
      <Checkbox
        label="Outra pessoa buscará pelo pedido"
        checked={payerData.anotherPersonPickup}
        onChange={handlePayerFieldChange('anotherPersonPickup')}
      />
      
      {payerData.anotherPersonPickup && (
        <>
          <Input
            label="Nome"
            name="pickupPersonName"
            type="text"
            value={payerData.pickupPersonName || ''}
            onChange={handlePayerFieldChange('pickupPersonName')}
            error={errors.pickupPersonName}
            placeholder="Digite o nome"
          />
          
          <Input
            label="Sobrenome"
            name="pickupPersonLastName"
            type="text"
            value={payerData.pickupPersonLastName || ''}
            onChange={handlePayerFieldChange('pickupPersonLastName')}
            error={errors.pickupPersonLastName}
            placeholder="Digite o sobrenome"
          />
        </>
      )}
    </FormSection>
  );
};

export default BillingForm;
