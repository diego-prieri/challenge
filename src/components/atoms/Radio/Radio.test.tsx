import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Radio from './Radio';

describe('Radio Component', () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    mockOnChange.mockClear();
  });

  it('renders radio with label', () => {
    render(
      <Radio
        label="Option 1"
        value="option1"
        checked={false}
        onChange={mockOnChange}
      />
    );
    expect(screen.getByText('Option 1')).toBeInTheDocument();
    expect(screen.getByRole('radio')).toBeInTheDocument();
  });

  it('renders radio with description', () => {
    render(
      <Radio
        label="Option 1"
        value="option1"
        description="This is a description"
        checked={false}
        onChange={mockOnChange}
      />
    );
    expect(screen.getByText('This is a description')).toBeInTheDocument();
  });

  it('renders radio with price', () => {
    render(
      <Radio
        label="Option 1"
        value="option1"
        price={25.99}
        checked={false}
        onChange={mockOnChange}
      />
    );
    expect(screen.getByText('R$ 25,99')).toBeInTheDocument();
  });

  it('renders radio with free price', () => {
    render(
      <Radio
        label="Option 1"
        value="option1"
        price={0}
        isFree={true}
        checked={false}
        onChange={mockOnChange}
      />
    );
    expect(screen.getByText('Grátis')).toBeInTheDocument();
  });

  it('calls onChange when clicked', async () => {
    const user = userEvent.setup();
    render(
      <Radio
        label="Option 1"
        value="option1"
        checked={false}
        onChange={mockOnChange}
      />
    );

    await user.click(screen.getByRole('radio'));
    expect(mockOnChange).toHaveBeenCalledWith('option1');
  });

  it('is checked when checked prop is true', () => {
    render(
      <Radio
        label="Option 1"
        value="option1"
        checked={true}
        onChange={mockOnChange}
      />
    );
    expect(screen.getByRole('radio')).toBeChecked();
  });

  it('is disabled when disabled prop is true', () => {
    render(
      <Radio
        label="Option 1"
        value="option1"
        checked={false}
        disabled={true}
        onChange={mockOnChange}
      />
    );
    expect(screen.getByRole('radio')).toBeDisabled();
  });

  it('does not call onChange when disabled', async () => {
    const user = userEvent.setup();
    render(
      <Radio
        label="Option 1"
        value="option1"
        checked={false}
        disabled={true}
        onChange={mockOnChange}
      />
    );

    await user.click(screen.getByRole('radio'));
    expect(mockOnChange).not.toHaveBeenCalled();
  });
});

