import type { Meta, StoryObj } from '@storybook/react';
import OrderSummary from './OrderSummary';

const meta: Meta<typeof OrderSummary> = {
  title: 'Organisms/OrderSummary',
  component: OrderSummary,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    onApplyCoupon: {
      action: 'apply coupon',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const mockProducts = [
  {
    id: '1',
    name: 'Produto 1',
    price: 99.99,
    image: '/images/Produto-1.png',
    description: 'Descrição do produto 1',
  },
  {
    id: '2',
    name: 'Produto 2',
    price: 149.50,
    image: '/images/Produto-2.png',
    description: 'Descrição do produto 2',
  },
];

const mockOrder = {
  items: [
    { product: mockProducts[0], quantity: 1 },
    { product: mockProducts[1], quantity: 2 },
  ],
  subtotal: 399.00,
  shipping: 15.00,
  total: 414.00,
};

const mockOrderWithDiscount = {
  items: [
    { product: mockProducts[0], quantity: 1 },
    { product: mockProducts[1], quantity: 2 },
  ],
  subtotal: 399.00,
  shipping: 15.00,
  discount: 50.00,
  total: 364.00,
};

const mockOrderFreeShipping = {
  items: [
    { product: mockProducts[0], quantity: 1 },
  ],
  subtotal: 99.99,
  shipping: 0,
  total: 99.99,
};

export const Default: Story = {
  args: {
    order: mockOrder,
    onApplyCoupon: () => Promise.resolve({ valid: true, message: '' }),
  },
};

export const WithDiscount: Story = {
  args: {
    order: mockOrderWithDiscount,
    onApplyCoupon: () => Promise.resolve({ valid: true, message: '' }),
    appliedCoupon: 'DESCONTO10',
  },
};

export const FreeShipping: Story = {
  args: {
    order: mockOrderFreeShipping,
    onApplyCoupon: () => Promise.resolve({ valid: true, message: '' }),
  },
};

export const WithoutCouponFunctionality: Story = {
  args: {
    order: mockOrder,
  },
};

export const WithCouponLoading: Story = {
  args: {
    order: mockOrder,
    onApplyCoupon: () => Promise.resolve({ valid: true, message: '' }),
    couponLoading: true,
  },
};

export const WithAppliedCoupon: Story = {
  args: {
    order: mockOrderWithDiscount,
    onApplyCoupon: () => Promise.resolve({ valid: true, message: '' }),
    appliedCoupon: 'BLACKFRIDAY',
  },
};

export const SingleProduct: Story = {
  args: {
    order: {
      items: [{ product: mockProducts[0], quantity: 1 }],
      subtotal: 99.99,
      shipping: 15.00,
      total: 114.99,
    },
    onApplyCoupon: () => Promise.resolve({ valid: true, message: '' }),
  },
};

export const MultipleProducts: Story = {
  args: {
    order: {
      items: [
        { product: mockProducts[0], quantity: 3 },
        { product: mockProducts[1], quantity: 2 },
        { product: { ...mockProducts[0], id: '3', name: 'Produto 3' }, quantity: 1 },
      ],
      subtotal: 599.97,
      shipping: 25.00,
      total: 624.97,
    },
    onApplyCoupon: () => Promise.resolve({ valid: true, message: '' }),
  },
};

export const HighValueOrder: Story = {
  args: {
    order: {
      items: [
        { product: { ...mockProducts[0], price: 999.99 }, quantity: 2 },
        { product: { ...mockProducts[1], price: 1499.50 }, quantity: 1 },
      ],
      subtotal: 3499.48,
      shipping: 0,
      total: 3499.48,
    },
    onApplyCoupon: () => Promise.resolve({ valid: true, message: '' }),
  },
};
