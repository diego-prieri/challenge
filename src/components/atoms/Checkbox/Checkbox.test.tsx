import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Checkbox from './Checkbox';

describe('Checkbox Component', () => {
  it('renders checkbox with label', () => {
    render(
      <Checkbox
        label="Test Checkbox"
        checked={false}
        onChange={() => {}}
      />
    );
    
    expect(screen.getByRole('checkbox')).toBeInTheDocument();
    expect(screen.getByText('Test Checkbox')).toBeInTheDocument();
  });

  it('is checked when checked prop is true', () => {
    render(
      <Checkbox
        label="Checked Checkbox"
        checked={true}
        onChange={() => {}}
      />
    );
    
    expect(screen.getByRole('checkbox')).toBeChecked();
  });

  it('calls onChange when clicked', async () => {
    const handleChange = jest.fn();
    const user = userEvent.setup();
    
    render(
      <Checkbox
        label="Test Checkbox"
        checked={false}
        onChange={handleChange}
      />
    );
    
    await user.click(screen.getByRole('checkbox'));
    expect(handleChange).toHaveBeenCalledWith(true);
  });

  it('is disabled when disabled prop is true', () => {
    render(
      <Checkbox
        label="Disabled Checkbox"
        checked={false}
        onChange={() => {}}
        disabled
      />
    );
    
    expect(screen.getByRole('checkbox')).toBeDisabled();
  });

  it('shows error message when error prop is provided', () => {
    render(
      <Checkbox
        label="Error Checkbox"
        checked={false}
        onChange={() => {}}
        error="This checkbox has an error"
      />
    );
    
    expect(screen.getByText('This checkbox has an error')).toBeInTheDocument();
  });

  it('has proper accessibility attributes', () => {
    render(
      <Checkbox
        label="Accessible Checkbox"
        checked={false}
        onChange={() => {}}
        required
        error="Error message"
      />
    );
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toHaveAttribute('aria-required', 'true');
    expect(checkbox).toHaveAttribute('aria-invalid', 'true');
    expect(checkbox).toHaveAttribute('aria-describedby');
  });

  it('can be toggled with space key', async () => {
    const handleChange = jest.fn();
    const user = userEvent.setup();
    
    render(
      <Checkbox
        label="Keyboard Checkbox"
        checked={false}
        onChange={handleChange}
      />
    );
    
    const checkbox = screen.getByRole('checkbox');
    checkbox.focus();
    await user.keyboard(' ');
    
    expect(handleChange).toHaveBeenCalledWith(true);
  });
});
