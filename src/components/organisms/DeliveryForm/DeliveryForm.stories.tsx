import type { Meta, StoryObj } from '@storybook/react';
import DeliveryForm from './DeliveryForm';

const meta: Meta<typeof DeliveryForm> = {
  title: 'Organisms/DeliveryForm',
  component: DeliveryForm,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    onDeliveryChange: {
      action: 'delivery changed',
    },
    onShowMoreOptions: {
      action: 'show more options',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const mockDeliveryOptions = [
  {
    id: 'normal',
    name: 'Entrega Normal',
    address: 'Entrega em até 5 dias úteis',
    price: 15.00,
    isFree: false,
  },
  {
    id: 'express',
    name: 'Entrega Expressa',
    address: 'Entrega em até 2 dias úteis',
    price: 25.00,
    isFree: false,
  },
  {
    id: 'free',
    name: 'Retirada no Local',
    address: 'Rua das Flores, 123 - Centro',
    price: 0,
    isFree: true,
  },
];

export const Default: Story = {
  args: {
    deliveryOptions: mockDeliveryOptions,
    selectedOptionId: 'normal',
    onDeliveryChange: () => {},
    onShowMoreOptions: () => {},
  },
};

export const WithExpressSelected: Story = {
  args: {
    deliveryOptions: mockDeliveryOptions,
    selectedOptionId: 'express',
    onDeliveryChange: () => {},
    onShowMoreOptions: () => {},
  },
};

export const WithFreeDelivery: Story = {
  args: {
    deliveryOptions: mockDeliveryOptions,
    selectedOptionId: 'free',
    onDeliveryChange: () => {},
    onShowMoreOptions: () => {},
  },
};

export const WithValidationErrors: Story = {
  args: {
    deliveryOptions: mockDeliveryOptions,
    selectedOptionId: '',
    onDeliveryChange: () => {},
    onShowMoreOptions: () => {},
    errors: {
      delivery: 'Selecione uma forma de entrega',
    },
  },
};

export const Loading: Story = {
  args: {
    deliveryOptions: [],
    selectedOptionId: '',
    onDeliveryChange: () => {},
    onShowMoreOptions: () => {},
    loading: true,
  },
};

export const EmptyOptions: Story = {
  args: {
    deliveryOptions: [],
    selectedOptionId: '',
    onDeliveryChange: () => {},
    onShowMoreOptions: () => {},
  },
};

export const WithManyOptions: Story = {
  args: {
    deliveryOptions: [
      ...mockDeliveryOptions,
      {
        id: 'premium',
        name: 'Entrega Premium',
        address: 'Entrega no mesmo dia',
        price: 50.00,
        isFree: false,
      },
      {
        id: 'scheduled',
        name: 'Entrega Agendada',
        address: 'Agende sua entrega',
        price: 20.00,
        isFree: false,
      },
    ],
    selectedOptionId: 'normal',
    onDeliveryChange: () => {},
    onShowMoreOptions: () => {},
  },
};
