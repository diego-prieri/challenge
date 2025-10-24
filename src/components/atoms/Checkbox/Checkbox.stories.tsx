import type { Meta, StoryObj } from '@storybook/react';
import Checkbox from './Checkbox';

const meta: Meta<typeof Checkbox> = {
  title: 'Atoms/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    checked: {
      control: { type: 'boolean' },
    },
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

export const Default: Story = {
  args: {
    label: 'Checkbox Label',
    checked: false,
    onChange: () => {},
  },
};

export const Checked: Story = {
  args: {
    label: 'Checked Checkbox',
    checked: true,
    onChange: () => {},
  },
};

export const Required: Story = {
  args: {
    label: 'Required Checkbox',
    checked: false,
    onChange: () => {},
    required: true,
  },
};

export const WithError: Story = {
  args: {
    label: 'Checkbox with Error',
    checked: false,
    onChange: () => {},
    error: 'This field is required',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Checkbox',
    checked: false,
    onChange: () => {},
    disabled: true,
  },
};

export const DisabledChecked: Story = {
  args: {
    label: 'Disabled Checked Checkbox',
    checked: true,
    onChange: () => {},
    disabled: true,
  },
};

export const Newsletter: Story = {
  args: {
    label: 'Receber ofertas e novidades por e-mail',
    checked: true,
    onChange: () => {},
  },
};
