import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import DeliveryForm from './DeliveryForm';

describe('DeliveryForm Component', () => {
  const mockOptions = [
    { id: '1', name: 'Retirar na loja', address: 'Rua Exemplo, 123', price: 0, isFree: true },
    { id: '2', name: 'Entrega Normal', address: 'Endereço do cliente', price: 15.00, isFree: false },
    { id: '3', name: 'Entrega Expressa', address: 'Endereço do cliente', price: 30.00, isFree: false },
  ];

  it('renders delivery options', () => {
    render(
      <DeliveryForm
        selectedOption=""
        options={mockOptions}
        errors={{}}
        onChange={() => {}}
      />
    );

    expect(screen.getByText('Retirar na loja')).toBeInTheDocument();
    expect(screen.getByText('Entrega Normal')).toBeInTheDocument();
    expect(screen.getByText('Entrega Expressa')).toBeInTheDocument();
  });

  it('displays selected option correctly', () => {
    render(
      <DeliveryForm
        selectedOption="2"
        options={mockOptions}
        errors={{}}
        onChange={() => {}}
      />
    );

    const normalDelivery = screen.getByLabelText(/Entrega Normal/i) as HTMLInputElement;
    expect(normalDelivery.checked).toBe(true);
  });

  it('calls onChange when option is selected', async () => {
    const handleChange = jest.fn();
    const user = userEvent.setup();
    
    render(
      <DeliveryForm
        selectedOption=""
        options={mockOptions}
        errors={{}}
        onChange={handleChange}
      />
    );

    await user.click(screen.getByLabelText(/Entrega Express/i));
    expect(handleChange).toHaveBeenCalledWith('3');
  });

  it('displays free delivery badge', () => {
    render(
      <DeliveryForm
        selectedOption=""
        options={mockOptions}
        errors={{}}
        onChange={() => {}}
      />
    );

    expect(screen.getByText(/grátis/i)).toBeInTheDocument();
  });

  it('displays delivery prices', () => {
    render(
      <DeliveryForm
        selectedOption=""
        options={mockOptions}
        errors={{}}
        onChange={() => {}}
      />
    );

    expect(screen.getByText(/15/)).toBeInTheDocument();
    expect(screen.getByText(/30/)).toBeInTheDocument();
  });

  it('renders show more options button when provided', () => {
    const handleShowMore = jest.fn();
    
    render(
      <DeliveryForm
        selectedOption=""
        options={mockOptions}
        errors={{}}
        onChange={() => {}}
        onShowMoreOptions={handleShowMore}
      />
    );

    expect(screen.getByText(/Mais opções/i)).toBeInTheDocument();
  });

  it('calls onShowMoreOptions when button is clicked', async () => {
    const handleShowMore = jest.fn();
    const user = userEvent.setup();
    
    render(
      <DeliveryForm
        selectedOption=""
        options={mockOptions}
        errors={{}}
        onChange={() => {}}
        onShowMoreOptions={handleShowMore}
      />
    );

    const button = screen.getByText(/Mais opções/i);
    await user.click(button);
    
    expect(handleShowMore).toHaveBeenCalledTimes(1);
  });

  it('displays error message when provided', () => {
    const errors = { delivery: 'Selecione uma opção de entrega' };
    
    render(
      <DeliveryForm
        selectedOption=""
        options={mockOptions}
        errors={errors}
        onChange={() => {}}
      />
    );

    expect(screen.getByText('Selecione uma opção de entrega')).toBeInTheDocument();
  });

  it('renders form section title', () => {
    render(
      <DeliveryForm
        selectedOption=""
        options={mockOptions}
        errors={{}}
        onChange={() => {}}
      />
    );

    expect(screen.getByText(/^Entrega$/)).toBeInTheDocument();
  });

  it('handles empty options array', () => {
    render(
      <DeliveryForm
        selectedOption=""
        options={[]}
        errors={{}}
        onChange={() => {}}
      />
    );

    expect(screen.queryByRole('radio')).not.toBeInTheDocument();
  });
});

