import React from 'react';
import { ContactInfo, ValidationErrors } from '../../../types';
import { Input, Checkbox } from '../../atoms';
import { FormSection } from '../../molecules';

interface ContactFormProps {
  data: ContactInfo;
  errors: ValidationErrors;
  onChange: (data: ContactInfo) => void;
}

const ContactForm: React.FC<ContactFormProps> = ({
  data,
  errors,
  onChange,
}) => {
  const handleFieldChange = (field: keyof ContactInfo) => (value: string | boolean) =>
    onChange({ ...data, [field]: value });

  return (
    <FormSection title="Dados de contato">
      <Input
        label="E-mail"
        name="email"
        type="email"
        value={data.email}
        onChange={handleFieldChange('email')}
        required
        error={errors.email}
        success={!errors.email && data.email.length > 0}
        placeholder="Digite seu e-mail"
      />
      
      <Checkbox
        label="Receber ofertas e novidades por e-mail"
        checked={data.receiveOffers}
        onChange={handleFieldChange('receiveOffers')}
      />
    </FormSection>
  );
};

export default ContactForm;
