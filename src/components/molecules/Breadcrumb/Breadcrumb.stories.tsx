import type { Meta, StoryObj } from '@storybook/react';
import Breadcrumb from './Breadcrumb';

const meta: Meta<typeof Breadcrumb> = {
  title: 'Molecules/Breadcrumb',
  component: Breadcrumb,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    items: {
      control: { type: 'object' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const mockItems = [
  { label: 'Home', href: '/' },
  { label: 'Produtos', href: '/produtos' },
  { label: 'Checkout', href: '/checkout', isActive: true },
];

const mockItemsLong = [
  { label: 'Home', href: '/' },
  { label: 'Categoria', href: '/categoria' },
  { label: 'Subcategoria', href: '/categoria/subcategoria' },
  { label: 'Produto', href: '/produto/123' },
  { label: 'Checkout', href: '/checkout', isActive: true },
];

export const Default: Story = {
  args: {
    items: mockItems,
  },
};

export const LongPath: Story = {
  args: {
    items: mockItemsLong,
  },
};

export const SingleItem: Story = {
  args: {
    items: [
      { label: 'Home', href: '/', isActive: true },
    ],
  },
};

export const TwoItems: Story = {
  args: {
    items: [
      { label: 'Produtos', href: '/produtos' },
      { label: 'Checkout', href: '/checkout', isActive: true },
    ],
  },
};

export const WithLongLabels: Story = {
  args: {
    items: [
      { label: 'Página Inicial', href: '/' },
      { label: 'Categoria de Produtos Eletrônicos', href: '/eletronicos' },
      { label: 'Smartphones e Acessórios', href: '/eletronicos/smartphones' },
      { label: 'Checkout Final', href: '/checkout', isActive: true },
    ],
  },
};
