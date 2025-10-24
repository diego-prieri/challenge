import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Select from './Select';

describe('Select Component', () => {
  const mockOnChange = jest.fn();
  const options = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
  ];

  beforeEach(() => {
    mockOnChange.mockClear();
  });

  it('renders select with label', () => {
    render(
      <Select
        label="Country"
        name="country"
        value=""
        onChange={mockOnChange}
        options={options}
      />
    );
    expect(screen.getByText('Country')).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('renders all options', () => {
    render(
      <Select
        label="Country"
        name="country"
        value=""
        onChange={mockOnChange}
        options={options}
      />
    );

    const selectElement = screen.getByRole('combobox') as HTMLSelectElement;
    // Should have 4 options including the empty placeholder option
    expect(selectElement.options).toHaveLength(4);
    expect(selectElement.options[1].text).toBe('Option 1');
    expect(selectElement.options[2].text).toBe('Option 2');
    expect(selectElement.options[3].text).toBe('Option 3');
  });

  it('shows selected value', () => {
    render(
      <Select
        label="Country"
        name="country"
        value="option2"
        onChange={mockOnChange}
        options={options}
      />
    );
    expect(screen.getByRole('combobox')).toHaveValue('option2');
  });

  it('calls onChange when value changes', async () => {
    const user = userEvent.setup();
    render(
      <Select
        label="Country"
        name="country"
        value="option1"
        onChange={mockOnChange}
        options={options}
      />
    );

    await user.selectOptions(screen.getByRole('combobox'), 'option2');
    expect(mockOnChange).toHaveBeenCalledWith('option2');
  });

  it('shows required indicator when required', () => {
    render(
      <Select
        label="Country"
        name="country"
        value=""
        onChange={mockOnChange}
        options={options}
        required
      />
    );
    const selectElement = screen.getByRole('combobox');
    expect(selectElement).toHaveAttribute('required');
    expect(selectElement).toHaveAttribute('aria-required', 'true');
  });

  it('displays error message', () => {
    render(
      <Select
        label="Country"
        name="country"
        value=""
        onChange={mockOnChange}
        options={options}
        error="This field is required"
      />
    );
    expect(screen.getByText('This field is required')).toBeInTheDocument();
  });

  it('is disabled when disabled prop is true', () => {
    render(
      <Select
        label="Country"
        name="country"
        value=""
        onChange={mockOnChange}
        options={options}
        disabled
      />
    );
    expect(screen.getByRole('combobox')).toBeDisabled();
  });

  it('applies error class when error prop is provided', () => {
    render(
      <Select
        label="Country"
        name="country"
        value=""
        onChange={mockOnChange}
        options={options}
        error="Error message"
      />
    );
    expect(screen.getByRole('combobox')).toHaveClass('select--error');
  });
});

