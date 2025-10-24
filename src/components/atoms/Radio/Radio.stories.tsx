import type { Meta, StoryObj } from '@storybook/react';
import Radio from './Radio';

const meta: Meta<typeof Radio> = {
  title: 'Atoms/Radio',
  component: Radio,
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
    label: 'Radio Option',
    name: 'radio',
    value: 'option1',
    checked: false,
    onChange: () => {},
  },
};

export const Checked: Story = {
  args: {
    label: 'Selected Radio',
    name: 'radio',
    value: 'option2',
    checked: true,
    onChange: () => {},
  },
};

export const Required: Story = {
  args: {
    label: 'Required Radio',
    name: 'radio',
    value: 'option3',
    checked: false,
    onChange: () => {},
    required: true,
  },
};

export const WithError: Story = {
  args: {
    label: 'Radio with Error',
    name: 'radio',
    value: 'option4',
    checked: false,
    onChange: () => {},
    error: 'This field is required',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Radio',
    name: 'radio',
    value: 'option5',
    checked: false,
    onChange: () => {},
    disabled: true,
  },
};

export const DisabledChecked: Story = {
  args: {
    label: 'Disabled Checked Radio',
    name: 'radio',
    value: 'option6',
    checked: true,
    onChange: () => {},
    disabled: true,
  },
};