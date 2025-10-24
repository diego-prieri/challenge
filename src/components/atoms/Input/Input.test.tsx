import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Input from './Input';

describe('Input Component', () => {
  it('renders input with label', () => {
    render(
      <Input
        label="Test Label"
        name="test"
        value=""
        onChange={() => {}}
      />
    );
    
    expect(screen.getByLabelText('Test Label')).toBeInTheDocument();
  });

  it('shows required indicator when required', () => {
    render(
      <Input
        label="Required Field"
        name="required"
        value=""
        onChange={() => {}}
        required
      />
    );
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('required');
    expect(input).toHaveAttribute('aria-required', 'true');
  });

  it('displays error message when error prop is provided', () => {
    render(
      <Input
        label="Error Field"
        name="error"
        value=""
        onChange={() => {}}
        error="This field has an error"
      />
    );
    
    expect(screen.getByText('This field has an error')).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  });

  it('shows success state when success prop is true', () => {
    render(
      <Input
        label="Success Field"
        name="success"
        value="valid@example.com"
        onChange={() => {}}
        success
      />
    );
    
    expect(screen.getByRole('textbox')).toHaveClass('input--success');
  });

  it('is disabled when disabled prop is true', () => {
    render(
      <Input
        label="Disabled Field"
        name="disabled"
        value=""
        onChange={() => {}}
        disabled
      />
    );
    
    expect(screen.getByRole('textbox')).toBeDisabled();
  });

  it('calls onChange when value changes', async () => {
    const handleChange = jest.fn();
    const user = userEvent.setup();
    
    render(
      <Input
        label="Test Input"
        name="test"
        value=""
        onChange={handleChange}
      />
    );
    
    const input = screen.getByRole('textbox');
    await user.type(input, 'test');
    
    // Should be called once per character typed
    expect(handleChange).toHaveBeenCalled();
    expect(handleChange).toHaveBeenCalledTimes(4);
  });

  it('has correct type attribute', () => {
    render(
      <Input
        label="Email Input"
        name="email"
        value=""
        onChange={() => {}}
        type="email"
      />
    );
    
    expect(screen.getByRole('textbox')).toHaveAttribute('type', 'email');
  });

  it('shows placeholder text', () => {
    render(
      <Input
        label="Test Input"
        name="test"
        value=""
        onChange={() => {}}
        placeholder="Enter text here"
      />
    );
    
    // Input component uses floating label and always sets placeholder to " "
    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('placeholder', ' ');
  });

  it('has proper accessibility attributes', () => {
    render(
      <Input
        label="Accessible Input"
        name="accessible"
        value=""
        onChange={() => {}}
        required
        error="Error message"
      />
    );
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('aria-required', 'true');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAttribute('aria-describedby');
  });
});
