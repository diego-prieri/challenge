import type { Meta, StoryObj } from '@storybook/react';
import BillingForm from './BillingForm';

const meta: Meta<typeof BillingForm> = {
  title: 'Organisms/BillingForm',
  component: BillingForm,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    onBillingChange: {
      action: 'billing changed',
    },
    onPayerChange: {
      action: 'payer changed',
    },
    onCepLookup: {
      action: 'cep lookup',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    onBillingChange: () => {},
    onPayerChange: () => {},
    onCepLookup: () => {},
  },
};

export const WithValidationErrors: Story = {
  args: {
    onBillingChange: () => {},
    onPayerChange: () => {},
    onCepLookup: () => {},
    errors: {
      cpfOrCnpj: 'CPF inválido',
      firstName: 'Nome é obrigatório',
      lastName: 'Sobrenome é obrigatório',
      phone: 'Telefone é obrigatório',
      cep: 'CEP é obrigatório',
    },
  },
};

export const WithAddressData: Story = {
  args: {
    onBillingChange: () => {},
    onPayerChange: () => {},
    onCepLookup: () => {},
    payerData: {
      firstName: 'João',
      lastName: 'Silva',
      phone: '(11) 99999-9999',
      cep: '01234-567',
      address: 'Rua das Flores, 123',
      city: 'São Paulo',
      state: 'SP',
      number: '123',
      complement: 'Apto 45',
      anotherPersonPickup: false,
      pickupPersonName: '',
      pickupPersonLastName: '',
    },
  },
};

export const WithAnotherPersonPickup: Story = {
  args: {
    onBillingChange: () => {},
    onPayerChange: () => {},
    onCepLookup: () => {},
    payerData: {
      firstName: 'João',
      lastName: 'Silva',
      phone: '(11) 99999-9999',
      cep: '01234-567',
      address: 'Rua das Flores, 123',
      city: 'São Paulo',
      state: 'SP',
      number: '123',
      complement: '',
      anotherPersonPickup: true,
      pickupPersonName: 'Maria',
      pickupPersonLastName: 'Santos',
    },
  },
};

export const WithCepLookupLoading: Story = {
  args: {
    onBillingChange: () => {},
    onPayerChange: () => {},
    onCepLookup: () => {},
    cepLoading: true,
  },
};

export const WithCompleteData: Story = {
  args: {
    onBillingChange: () => {},
    onPayerChange: () => {},
    onCepLookup: () => {},
    billingData: {
      country: 'BR',
      cpfOrCnpj: '123.456.789-00',
    },
    payerData: {
      firstName: 'João',
      lastName: 'Silva',
      phone: '(11) 99999-9999',
      cep: '01234-567',
      address: 'Rua das Flores, 123',
      city: 'São Paulo',
      state: 'SP',
      number: '123',
      complement: 'Apto 45',
      anotherPersonPickup: false,
      pickupPersonName: '',
      pickupPersonLastName: '',
    },
  },
};
