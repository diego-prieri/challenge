import type { Meta, StoryObj } from '@storybook/react';
import Select from './Select';

const meta: Meta<typeof Select> = {
  title: 'Atoms/Select',
  component: Select,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    disabled: {
      control: { type: 'boolean' },
    },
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
  { value: '', label: 'Selecione uma opção' },
  { value: 'br', label: 'Brasil' },
  { value: 'us', label: 'Estados Unidos' },
  { value: 'ca', label: 'Canadá' },
  { value: 'mx', label: 'México' },
];

export const Default: Story = {
  args: {
    label: 'País',
    name: 'country',
    value: '',
    options: mockOptions,
    onChange: () => {},
    placeholder: 'Selecione seu país',
  },
};

export const WithValue: Story = {
  args: {
    label: 'País',
    name: 'country',
    value: 'br',
    options: mockOptions,
    onChange: () => {},
    placeholder: 'Selecione seu país',
  },
};

export const Required: Story = {
  args: {
    label: 'País Obrigatório',
    name: 'country',
    value: '',
    options: mockOptions,
    onChange: () => {},
    required: true,
    placeholder: 'Selecione seu país',
  },
};

export const WithError: Story = {
  args: {
    label: 'País com Erro',
    name: 'country',
    value: '',
    options: mockOptions,
    onChange: () => {},
    error: 'Este campo é obrigatório',
    placeholder: 'Selecione seu país',
  },
};

export const Disabled: Story = {
  args: {
    label: 'País Desabilitado',
    name: 'country',
    value: 'br',
    options: mockOptions,
    onChange: () => {},
    disabled: true,
    placeholder: 'Selecione seu país',
  },
};

export const DeliveryOptions: Story = {
  args: {
    label: 'Forma de Entrega',
    name: 'delivery',
    value: '',
    options: [
      { value: '', label: 'Selecione a forma de entrega' },
      { value: 'normal', label: 'Entrega Normal - R$ 15,00' },
      { value: 'express', label: 'Entrega Expressa - R$ 25,00' },
      { value: 'free', label: 'Retirada no Local - Grátis' },
    ],
    onChange: () => {},
    placeholder: 'Selecione a forma de entrega',
  },
};
