import type { Meta, StoryObj } from '@storybook/react';
import CheckoutHeader from './CheckoutHeader';

const meta: Meta<typeof CheckoutHeader> = {
  title: 'Organisms/CheckoutHeader',
  component: CheckoutHeader,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithBackground: Story = {
  parameters: {
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#f5f5f5' },
        { name: 'dark', value: '#333333' },
      ],
    },
  },
};

export const InContainer: Story = {
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
        <Story />
      </div>
    ),
  ],
};
