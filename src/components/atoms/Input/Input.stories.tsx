import type { Meta, StoryObj } from '@storybook/react';
import Input from './Input';

const meta: Meta<typeof Input> = {
  title: 'Atoms/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['text', 'email', 'tel', 'password'],
    },
    required: {
      control: { type: 'boolean' },
    },
    disabled: {
      control: { type: 'boolean' },
    },
    error: {
      control: { type: 'text' },
    },
    success: {
      control: { type: 'boolean' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Label',
    name: 'input',
    value: '',
    onChange: () => {},
    placeholder: 'Placeholder text',
  },
};

export const WithValue: Story = {
  args: {
    label: 'Email',
    name: 'email',
    value: 'user@example.com',
    onChange: () => {},
    type: 'email',
    placeholder: 'Digite seu e-mail',
  },
};

export const Required: Story = {
  args: {
    label: 'Required Field',
    name: 'required',
    value: '',
    onChange: () => {},
    required: true,
    placeholder: 'This field is required',
  },
};

export const WithError: Story = {
  args: {
    label: 'Field with Error',
    name: 'error',
    value: 'invalid@',
    onChange: () => {},
    error: 'Este campo deve ser preenchido',
    placeholder: 'Enter valid email',
  },
};

export const WithSuccess: Story = {
  args: {
    label: 'Field with Success',
    name: 'success',
    value: 'valid@example.com',
    onChange: () => {},
    success: true,
    placeholder: 'Enter email',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Field',
    name: 'disabled',
    value: 'Cannot edit this',
    onChange: () => {},
    disabled: true,
    placeholder: 'This field is disabled',
  },
};

export const Phone: Story = {
  args: {
    label: 'Telefone com DDD',
    name: 'phone',
    value: '',
    onChange: () => {},
    type: 'tel',
    placeholder: 'Digite seu telefone',
  },
};
