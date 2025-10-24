import type { Meta, StoryObj } from '@storybook/react';
import ProductCard from './ProductCard';

const meta: Meta<typeof ProductCard> = {
  title: 'Molecules/ProductCard',
  component: ProductCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    quantity: {
      control: { type: 'number', min: 1, max: 10 },
    },
    showQuantity: {
      control: { type: 'boolean' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const mockProduct = {
  id: '1',
  name: 'Produto Exemplo',
  price: 99.99,
  image: '/images/Produto-1.png',
  description: 'Descrição do produto exemplo',
};

const mockProduct2 = {
  id: '2',
  name: 'Produto com Nome Muito Longo que Pode Quebrar a Linha',
  price: 149.50,
  image: '/images/Produto-2.png',
  description: 'Outro produto de exemplo',
};

export const Default: Story = {
  args: {
    product: mockProduct,
    quantity: 1,
    showQuantity: false,
  },
};

export const WithQuantity: Story = {
  args: {
    product: mockProduct,
    quantity: 2,
    showQuantity: true,
  },
};

export const SingleItem: Story = {
  args: {
    product: mockProduct,
    quantity: 1,
    showQuantity: false,
  },
};

export const MultipleItems: Story = {
  args: {
    product: mockProduct,
    quantity: 3,
    showQuantity: true,
  },
};

export const LongProductName: Story = {
  args: {
    product: mockProduct2,
    quantity: 1,
    showQuantity: false,
  },
};

export const LongProductNameWithQuantity: Story = {
  args: {
    product: mockProduct2,
    quantity: 5,
    showQuantity: true,
  },
};

export const HighPrice: Story = {
  args: {
    product: {
      ...mockProduct,
      name: 'Produto Caro',
      price: 999.99,
    },
    quantity: 1,
    showQuantity: false,
  },
};

export const LowPrice: Story = {
  args: {
    product: {
      ...mockProduct,
      name: 'Produto Barato',
      price: 9.99,
    },
    quantity: 1,
    showQuantity: false,
  },
};
