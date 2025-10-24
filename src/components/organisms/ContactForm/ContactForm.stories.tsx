import type { Meta, StoryObj } from '@storybook/react';
import ContactForm from './ContactForm';

const meta: Meta<typeof ContactForm> = {
  title: 'Organisms/ContactForm',
  component: ContactForm,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    onContactChange: {
      action: 'contact changed',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    onContactChange: () => {},
  },
};

export const WithInitialData: Story = {
  args: {
    onContactChange: () => {},
    initialData: {
      email: 'user@example.com',
      receiveOffers: true,
    },
  },
};

export const WithValidationErrors: Story = {
  args: {
    onContactChange: () => {},
    errors: {
      email: 'E-mail inválido',
    },
  },
};

export const WithAllErrors: Story = {
  args: {
    onContactChange: () => {},
    errors: {
      email: 'E-mail é obrigatório',
    },
  },
};

export const Disabled: Story = {
  args: {
    onContactChange: () => {},
    disabled: true,
  },
};
