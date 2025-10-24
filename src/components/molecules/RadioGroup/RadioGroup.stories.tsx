import type { Meta, StoryObj } from '@storybook/react';
import RadioGroup from './RadioGroup';

const meta: Meta<typeof RadioGroup> = {
  title: 'Molecules/RadioGroup',
  component: RadioGroup,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    required: {
      control: { type: 'boolean' },
    },
    error: {
      control: { type: 'text' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const mockOptions = [
  { value: 'normal', label: 'Entrega Normal - R$ 15,00' },
  { value: 'express', label: 'Entrega Expressa - R$ 25,00' },
  { value: 'free', label: 'Retirada no Local - Grátis' },
];

const mockOptionsLong = [
  { value: 'option1', label: 'Opção com nome muito longo que pode quebrar a linha e causar problemas de layout' },
  { value: 'option2', label: 'Outra opção também com nome longo para testar o comportamento' },
  { value: 'option3', label: 'Terceira opção' },
];

export const Default: Story = {
  args: {
    name: 'delivery',
    label: 'Forma de Entrega',
    options: mockOptions,
    value: '',
    onChange: () => {},
  },
};

export const WithValue: Story = {
  args: {
    name: 'delivery',
    label: 'Forma de Entrega',
    options: mockOptions,
    value: 'express',
    onChange: () => {},
  },
};

export const Required: Story = {
  args: {
    name: 'delivery',
    label: 'Forma de Entrega Obrigatória',
    options: mockOptions,
    value: '',
    onChange: () => {},
    required: true,
  },
};

export const WithError: Story = {
  args: {
    name: 'delivery',
    label: 'Forma de Entrega',
    options: mockOptions,
    value: '',
    onChange: () => {},
    error: 'Selecione uma forma de entrega',
  },
};

export const LongLabels: Story = {
  args: {
    name: 'options',
    label: 'Opções com Labels Longos',
    options: mockOptionsLong,
    value: '',
    onChange: () => {},
  },
};

export const PaymentMethods: Story = {
  args: {
    name: 'payment',
    label: 'Forma de Pagamento',
    options: [
      { value: 'credit', label: 'Cartão de Crédito' },
      { value: 'debit', label: 'Cartão de Débito' },
      { value: 'pix', label: 'PIX' },
      { value: 'boleto', label: 'Boleto Bancário' },
    ],
    value: '',
    onChange: () => {},
  },
};

export const WithSelectedValue: Story = {
  args: {
    name: 'payment',
    label: 'Forma de Pagamento',
    options: [
      { value: 'credit', label: 'Cartão de Crédito' },
      { value: 'debit', label: 'Cartão de Débito' },
      { value: 'pix', label: 'PIX' },
      { value: 'boleto', label: 'Boleto Bancário' },
    ],
    value: 'pix',
    onChange: () => {},
  },
};
