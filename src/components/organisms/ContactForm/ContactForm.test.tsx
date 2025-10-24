import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ContactForm from './ContactForm';

describe('ContactForm Component', () => {
  const mockData = {
    email: '',
    receiveOffers: false,
  };

  const mockErrors = {};

  it('renders email input field', () => {
    render(
      <ContactForm
        data={mockData}
        errors={mockErrors}
        onChange={() => {}}
      />
    );

    const emailInputs = screen.getAllByLabelText(/e-mail/i);
    expect(emailInputs.length).toBeGreaterThan(0);
  });

  it('renders receive offers checkbox', () => {
    render(
      <ContactForm
        data={mockData}
        errors={mockErrors}
        onChange={() => {}}
      />
    );

    expect(screen.getByLabelText(/receber ofertas/i)).toBeInTheDocument();
  });

  it('displays email value', () => {
    const dataWithEmail = { ...mockData, email: 'test@example.com' };
    
    render(
      <ContactForm
        data={dataWithEmail}
        errors={mockErrors}
        onChange={() => {}}
      />
    );

    const emailInputs = screen.getAllByLabelText(/e-mail/i);
    const emailInput = emailInputs[0] as HTMLInputElement;
    expect(emailInput.value).toBe('test@example.com');
  });

  it('calls onChange when email is updated', async () => {
    const handleChange = jest.fn();
    const user = userEvent.setup();
    
    render(
      <ContactForm
        data={mockData}
        errors={mockErrors}
        onChange={handleChange}
      />
    );

    const emailInputs = screen.getAllByLabelText(/e-mail/i);
    const emailInput = emailInputs[0];
    await user.type(emailInput, 'test@example.com');

    expect(handleChange).toHaveBeenCalled();
  });

  it('calls onChange when checkbox is toggled', async () => {
    const handleChange = jest.fn();
    const user = userEvent.setup();
    
    render(
      <ContactForm
        data={mockData}
        errors={mockErrors}
        onChange={handleChange}
      />
    );

    const checkbox = screen.getByLabelText(/receber ofertas/i);
    await user.click(checkbox);

    expect(handleChange).toHaveBeenCalled();
  });

  it('displays error message for email', () => {
    const errorsWithEmail = { email: 'E-mail inválido' };
    
    render(
      <ContactForm
        data={mockData}
        errors={errorsWithEmail}
        onChange={() => {}}
      />
    );

    expect(screen.getByText('E-mail inválido')).toBeInTheDocument();
  });

  it('checks receiveOffers checkbox when true', () => {
    const dataWithOffers = { ...mockData, receiveOffers: true };
    
    render(
      <ContactForm
        data={dataWithOffers}
        errors={mockErrors}
        onChange={() => {}}
      />
    );

    const checkbox = screen.getByLabelText(/receber ofertas/i) as HTMLInputElement;
    expect(checkbox.checked).toBe(true);
  });

  it('renders form section with title', () => {
    render(
      <ContactForm
        data={mockData}
        errors={mockErrors}
        onChange={() => {}}
      />
    );

    expect(screen.getByText(/Dados de contato/i)).toBeInTheDocument();
  });
});

