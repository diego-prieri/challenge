import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BillingForm from './BillingForm';

describe('BillingForm Component', () => {
  const mockBillingData = {
    country: 'BR',
    cpfOrCnpj: '',
  };

  const mockPayerData = {
    firstName: '',
    lastName: '',
    phone: '',
    cep: '',
    address: '',
    city: '',
    state: '',
    number: '',
    complement: '',
    anotherPersonPickup: false,
    pickupPersonName: '',
    pickupPersonLastName: '',
  };

  const mockErrors = {};

  it('renders all required billing fields', () => {
    render(
      <BillingForm
        data={mockBillingData}
        payerData={mockPayerData}
        errors={mockErrors}
        onChange={() => {}}
        onPayerChange={() => {}}
      />
    );

    expect(screen.getByLabelText(/País/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/CPF ou CNPJ/i)).toBeInTheDocument();
    expect(screen.getAllByLabelText(/Nome/i).length).toBeGreaterThan(0);
    expect(screen.getAllByLabelText(/Sobrenome/i).length).toBeGreaterThan(0);
    expect(screen.getByLabelText(/Telefone/i)).toBeInTheDocument();
  });

  it('shows CEP input when no address is set', () => {
    render(
      <BillingForm
        data={mockBillingData}
        payerData={mockPayerData}
        errors={mockErrors}
        onChange={() => {}}
        onPayerChange={() => {}}
      />
    );

    expect(screen.getByLabelText(/CEP/i)).toBeInTheDocument();
  });

  it('shows address display when address is populated', () => {
    const payerWithAddress = {
      ...mockPayerData,
      cep: '73368500',
      address: 'Quadra 10E Conjunto A, Arapoanga',
      city: 'Planaltina',
      state: 'Distrito Federal',
    };

    render(
      <BillingForm
        data={mockBillingData}
        payerData={payerWithAddress}
        errors={mockErrors}
        onChange={() => {}}
        onPayerChange={() => {}}
      />
    );

    expect(screen.getByText(/73368500/i)).toBeInTheDocument();
    expect(screen.getByText(/Quadra 10E Conjunto A, Arapoanga/i)).toBeInTheDocument();
    expect(screen.getByText(/Planaltina/i)).toBeInTheDocument();
  });

  it('shows number and complement fields when address is set', () => {
    const payerWithAddress = {
      ...mockPayerData,
      address: 'Test Address',
      city: 'Test City',
      state: 'Test State',
    };

    render(
      <BillingForm
        data={mockBillingData}
        payerData={payerWithAddress}
        errors={mockErrors}
        onChange={() => {}}
        onPayerChange={() => {}}
      />
    );

    expect(screen.getAllByLabelText(/Número/i).length).toBeGreaterThan(0);
    expect(screen.getByLabelText(/Complemento/i)).toBeInTheDocument();
  });

  it('renders "Alterar" button when address is shown', () => {
    const payerWithAddress = {
      ...mockPayerData,
      address: 'Test Address',
      city: 'Test City',
      state: 'Test State',
    };

    render(
      <BillingForm
        data={mockBillingData}
        payerData={payerWithAddress}
        errors={mockErrors}
        onChange={() => {}}
        onPayerChange={() => {}}
      />
    );

    expect(screen.getByText('Alterar')).toBeInTheDocument();
  });

  it('calls onPayerChange when Alterar is clicked', async () => {
    const handlePayerChange = jest.fn();
    const user = userEvent.setup();
    const payerWithAddress = {
      ...mockPayerData,
      address: 'Test Address',
      city: 'Test City',
      state: 'Test State',
    };

    render(
      <BillingForm
        data={mockBillingData}
        payerData={payerWithAddress}
        errors={mockErrors}
        onChange={() => {}}
        onPayerChange={handlePayerChange}
      />
    );

    await user.click(screen.getByText('Alterar'));
    expect(handlePayerChange).toHaveBeenCalled();
  });

  it('shows CEP lookup button when onCepLookup is provided and no address', () => {
    const handleCepLookup = jest.fn();

    render(
      <BillingForm
        data={mockBillingData}
        payerData={mockPayerData}
        errors={mockErrors}
        onChange={() => {}}
        onPayerChange={() => {}}
        onCepLookup={handleCepLookup}
      />
    );

    expect(screen.getByText(/Não sei meu CEP/i)).toBeInTheDocument();
  });

  it('shows "Sem número" checkbox inside number input', () => {
    const payerWithAddress = {
      ...mockPayerData,
      address: 'Test Address',
      city: 'Test City',
      state: 'Test State',
    };

    render(
      <BillingForm
        data={mockBillingData}
        payerData={payerWithAddress}
        errors={mockErrors}
        onChange={() => {}}
        onPayerChange={() => {}}
      />
    );

    expect(screen.getByLabelText(/Sem número/i)).toBeInTheDocument();
  });

  it('shows another person pickup checkbox', () => {
    const payerWithAddress = {
      ...mockPayerData,
      address: 'Test Address',
      city: 'Test City',
      state: 'Test State',
    };

    render(
      <BillingForm
        data={mockBillingData}
        payerData={payerWithAddress}
        errors={mockErrors}
        onChange={() => {}}
        onPayerChange={() => {}}
      />
    );

    expect(screen.getByLabelText(/Outra pessoa buscará pelo pedido/i)).toBeInTheDocument();
  });

  it('shows pickup person fields when anotherPersonPickup is true', () => {
    const payerWithPickup = {
      ...mockPayerData,
      address: 'Test Address',
      city: 'Test City',
      state: 'Test State',
      anotherPersonPickup: true,
    };

    render(
      <BillingForm
        data={mockBillingData}
        payerData={payerWithPickup}
        errors={mockErrors}
        onChange={() => {}}
        onPayerChange={() => {}}
      />
    );

    const nameInputs = screen.getAllByLabelText(/Nome/i);
    const lastnameInputs = screen.getAllByLabelText(/Sobrenome/i);
    
    expect(nameInputs.length).toBeGreaterThan(1);
    expect(lastnameInputs.length).toBeGreaterThan(1);
  });

  it('displays validation errors', () => {
    const errors = {
      cpfOrCnpj: 'CPF inválido',
      firstName: 'Nome é obrigatório',
      cep: 'CEP inválido',
    };

    render(
      <BillingForm
        data={mockBillingData}
        payerData={mockPayerData}
        errors={errors}
        onChange={() => {}}
        onPayerChange={() => {}}
      />
    );

    expect(screen.getByText('CPF inválido')).toBeInTheDocument();
    expect(screen.getByText('Nome é obrigatório')).toBeInTheDocument();
    expect(screen.getByText('CEP inválido')).toBeInTheDocument();
  });

  it('calls onChange when billing fields are updated', async () => {
    const handleChange = jest.fn();
    const user = userEvent.setup();

    render(
      <BillingForm
        data={mockBillingData}
        payerData={mockPayerData}
        errors={mockErrors}
        onChange={handleChange}
        onPayerChange={() => {}}
      />
    );

    const cpfInput = screen.getByLabelText(/CPF ou CNPJ/i);
    await user.type(cpfInput, '123');

    expect(handleChange).toHaveBeenCalled();
  });

  it('calls onPayerChange when payer fields are updated', async () => {
    const handlePayerChange = jest.fn();
    const user = userEvent.setup();

    render(
      <BillingForm
        data={mockBillingData}
        payerData={mockPayerData}
        errors={mockErrors}
        onChange={() => {}}
        onPayerChange={handlePayerChange}
      />
    );

    const firstNameInputs = screen.getAllByLabelText(/Nome/i);
    const firstNameInput = firstNameInputs[0];
    await user.type(firstNameInput, 'John');

    expect(handlePayerChange).toHaveBeenCalled();
  });
});

