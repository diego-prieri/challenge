import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import RadioGroup from './RadioGroup';

describe('RadioGroup Component', () => {
  const mockOptions = [
    { id: '1', label: 'Option 1', description: 'First option' },
    { id: '2', label: 'Option 2', description: 'Second option' },
    { id: '3', label: 'Option 3', description: 'Third option', price: 10 },
  ];

  it('renders all radio options', () => {
    render(
      <RadioGroup
        name="test-group"
        options={mockOptions}
        value=""
        onChange={() => {}}
      />
    );

    expect(screen.getByLabelText(/Option 1/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Option 2/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Option 3/i)).toBeInTheDocument();
  });

  it('selects the correct option based on value', () => {
    render(
      <RadioGroup
        name="test-group"
        options={mockOptions}
        value="2"
        onChange={() => {}}
      />
    );

    const option2 = screen.getByLabelText(/Option 2/i) as HTMLInputElement;
    expect(option2.checked).toBe(true);
  });

  it('calls onChange when option is selected', async () => {
    const handleChange = jest.fn();
    const user = userEvent.setup();
    
    render(
      <RadioGroup
        name="test-group"
        options={mockOptions}
        value=""
        onChange={handleChange}
      />
    );

    await user.click(screen.getByLabelText(/Option 1/i));
    expect(handleChange).toHaveBeenCalledWith('1');
  });

  it('renders option descriptions', () => {
    render(
      <RadioGroup
        name="test-group"
        options={mockOptions}
        value=""
        onChange={() => {}}
      />
    );

    expect(screen.getByText('First option')).toBeInTheDocument();
    expect(screen.getByText('Second option')).toBeInTheDocument();
  });

  it('renders price when provided', () => {
    render(
      <RadioGroup
        name="test-group"
        options={mockOptions}
        value=""
        onChange={() => {}}
      />
    );

    expect(screen.getByText(/10/)).toBeInTheDocument();
  });

  it('shows free badge when isFree is true', () => {
    const optionsWithFree = [
      { id: '1', label: 'Free Option', isFree: true },
    ];

    render(
      <RadioGroup
        name="test-group"
        options={optionsWithFree}
        value=""
        onChange={() => {}}
      />
    );

    expect(screen.getByText(/grátis/i)).toBeInTheDocument();
  });

  it('displays error message when provided', () => {
    render(
      <RadioGroup
        name="test-group"
        options={mockOptions}
        value=""
        onChange={() => {}}
        error="Please select an option"
      />
    );

    expect(screen.getByText('Please select an option')).toBeInTheDocument();
  });

  it('marks as required when required prop is true', () => {
    render(
      <RadioGroup
        name="test-group"
        options={mockOptions}
        value=""
        onChange={() => {}}
        required
      />
    );

    // RadioGroup shows a "*" indicator when required
    const requiredIndicator = screen.getByLabelText('required');
    expect(requiredIndicator).toBeInTheDocument();
    expect(requiredIndicator).toHaveTextContent('*');
  });

  it('handles empty options array', () => {
    render(
      <RadioGroup
        name="test-group"
        options={[]}
        value=""
        onChange={() => {}}
      />
    );

    expect(screen.queryByRole('radio')).not.toBeInTheDocument();
  });
});

