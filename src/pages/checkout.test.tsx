import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CheckoutPage from './checkout';
import * as hooks from '../hooks';

// Mock all the hooks
jest.mock('../hooks', () => ({
  useProducts: jest.fn(),
  useDeliveryOptions: jest.fn(),
  useCepLookup: jest.fn(),
  useFormValidation: jest.fn(),
  useCheckout: jest.fn(),
  useCouponValidation: jest.fn(),
}));

describe('CheckoutPage', () => {
  const mockProducts = [
    {
      id: '1',
      name: 'Product 1',
      description: 'Description 1',
      price: 50.00,
      image: '/images/product1.png',
    },
    {
      id: '2',
      name: 'Product 2',
      description: 'Description 2',
      price: 30.00,
      image: '/images/product2.png',
    },
  ];

  const mockDeliveryOptions = [
    {
      id: '1',
      name: 'Retirar na loja',
      address: 'Rua Exemplo, 123',
      price: 0,
      isFree: true,
    },
    {
      id: '2',
      name: 'Entrega Normal',
      address: 'Endereço do cliente',
      price: 15.00,
      isFree: false,
    },
  ];

  const mockLookupCep = jest.fn();
  const mockValidateField = jest.fn();
  const mockValidateForm = jest.fn();
  const mockSubmitCheckout = jest.fn();
  const mockValidateCoupon = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    (hooks.useProducts as jest.Mock).mockReturnValue({
      products: mockProducts,
      loading: false,
      error: null,
    });

    (hooks.useDeliveryOptions as jest.Mock).mockReturnValue({
      deliveryOptions: mockDeliveryOptions,
      loading: false,
      error: null,
    });

    (hooks.useCepLookup as jest.Mock).mockReturnValue({
      lookupCep: mockLookupCep,
      loading: false,
      error: null,
    });

    (hooks.useFormValidation as jest.Mock).mockReturnValue({
      errors: {},
      validateField: mockValidateField,
      validateForm: mockValidateForm,
      clearError: jest.fn(),
      clearAllErrors: jest.fn(),
    });

    (hooks.useCheckout as jest.Mock).mockReturnValue({
      submitCheckout: mockSubmitCheckout,
      loading: false,
      success: false,
      error: null,
    });

    (hooks.useCouponValidation as jest.Mock).mockReturnValue({
      validateCoupon: mockValidateCoupon,
      loading: false,
      error: null,
    });

    mockValidateField.mockResolvedValue(true);
    mockValidateForm.mockResolvedValue(true);
    mockLookupCep.mockResolvedValue({
      street: 'Quadra 10E Conjunto A',
      neighborhood: 'Arapoanga',
      city: 'Planaltina',
      state: 'Distrito Federal',
    });
  });

  it('renders checkout page with all sections', () => {
    render(<CheckoutPage />);

    expect(screen.getByText(/Dados de contato/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^Entrega$/i })).toBeInTheDocument();
    expect(screen.getByText(/Dados para nota fiscal/i)).toBeInTheDocument();
  });

  it('renders contact form', () => {
    render(<CheckoutPage />);

    expect(screen.getAllByLabelText(/e-mail/i).length).toBeGreaterThan(0);
    expect(screen.getByLabelText(/receber ofertas/i)).toBeInTheDocument();
  });

  it('renders delivery form with options', () => {
    render(<CheckoutPage />);

    expect(screen.getByText(/Retirar na loja/i)).toBeInTheDocument();
    expect(screen.getByText(/Entrega Normal/i)).toBeInTheDocument();
  });

  it('renders billing form', () => {
    render(<CheckoutPage />);

    expect(screen.getByLabelText(/CPF ou CNPJ/i)).toBeInTheDocument();
    expect(screen.getAllByLabelText(/Nome/i).length).toBeGreaterThan(0);
    expect(screen.getAllByLabelText(/Sobrenome/i).length).toBeGreaterThan(0);
  });

  it('renders order summary', () => {
    render(<CheckoutPage />);

    expect(screen.getByText('Product 1')).toBeInTheDocument();
    expect(screen.getByText('Product 2')).toBeInTheDocument();
    const totals = screen.getAllByText(/Total/i);
    expect(totals.length).toBeGreaterThan(0);
  });

  it('renders submit button', () => {
    render(<CheckoutPage />);

    expect(screen.getByRole('button', { name: /CONTINUAR PARA PAGAMENTO/i })).toBeInTheDocument();
  });

  it('updates email field', async () => {
    const user = userEvent.setup();
    render(<CheckoutPage />);

    const emailInputs = screen.getAllByLabelText(/e-mail/i);
    const emailInput = emailInputs[0];
    await user.type(emailInput, 'test@example.com');

    expect(mockValidateField).toHaveBeenCalledWith('email', expect.any(String));
  });

  it('selects delivery option', async () => {
    const user = userEvent.setup();
    render(<CheckoutPage />);

    const normalDelivery = screen.getByLabelText(/Entrega Normal/i);
    await user.click(normalDelivery);

    // Verify the delivery option was selected
    expect(normalDelivery).toBeChecked();
  });

  it('updates billing information', async () => {
    const user = userEvent.setup();
    render(<CheckoutPage />);

    const cpfInput = screen.getByLabelText(/CPF ou CNPJ/i);
    await user.type(cpfInput, '12345678901');

    expect(mockValidateField).toHaveBeenCalledWith('cpfOrCnpj', expect.any(String));
  });

  it('auto-looks up CEP when valid CEP is entered', async () => {
    const user = userEvent.setup();
    render(<CheckoutPage />);

    const cepInput = screen.getByLabelText(/CEP/i);
    await user.type(cepInput, '73368500');

    await waitFor(() => {
      expect(mockLookupCep).toHaveBeenCalledWith('73368500');
    });
  });

  it('submits form when all fields are valid', async () => {
    mockValidateForm.mockResolvedValue(true);
    mockSubmitCheckout.mockResolvedValue({ success: true });
    
    const { container } = render(<CheckoutPage />);

    const form = container.querySelector('form');
    expect(form).toBeInTheDocument();
    
    // Trigger form submission
    fireEvent.submit(form!);

    await waitFor(() => {
      expect(mockValidateForm).toHaveBeenCalled();
    }, { timeout: 5000 });
  });

  it('calls submitCheckout when form is valid', async () => {
    mockValidateForm.mockResolvedValue(true);
    mockSubmitCheckout.mockResolvedValue({ success: true });
    
    const { container } = render(<CheckoutPage />);

    const form = container.querySelector('form');
    fireEvent.submit(form!);

    await waitFor(() => {
      expect(mockValidateForm).toHaveBeenCalled();
      expect(mockSubmitCheckout).toHaveBeenCalled();
    }, { timeout: 5000 });
  });

  it('does not submit when form is invalid', async () => {
    mockValidateForm.mockResolvedValue(false);
    const user = userEvent.setup();
    render(<CheckoutPage />);

    const submitButton = screen.getByRole('button', { name: /CONTINUAR PARA PAGAMENTO/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(mockSubmitCheckout).not.toHaveBeenCalled();
    });
  });

  it('displays validation errors', () => {
    (hooks.useFormValidation as jest.Mock).mockReturnValue({
      errors: {
        email: 'E-mail inválido',
        cpfOrCnpj: 'CPF inválido',
      },
      validateField: mockValidateField,
      validateForm: mockValidateForm,
      clearError: jest.fn(),
      clearAllErrors: jest.fn(),
    });

    render(<CheckoutPage />);

    expect(screen.getByText('E-mail inválido')).toBeInTheDocument();
    expect(screen.getByText('CPF inválido')).toBeInTheDocument();
  });

  it('disables submit button when loading', () => {
    (hooks.useCheckout as jest.Mock).mockReturnValue({
      submitCheckout: mockSubmitCheckout,
      loading: true,
      success: false,
      error: null,
    });

    render(<CheckoutPage />);

    const submitButton = screen.getByRole('button', { name: /CONTINUAR PARA PAGAMENTO/i });
    expect(submitButton).toBeDisabled();
  });

  it('calculates order total correctly', () => {
    render(<CheckoutPage />);

    // subtotal: 50 + 30 = 80
    // shipping: 0 (default first option)
    // total: 80
    const prices = screen.getAllByText(/80/);
    expect(prices.length).toBeGreaterThan(0);
  });

  it('updates total when delivery option changes', async () => {
    const user = userEvent.setup();
    render(<CheckoutPage />);

    const normalDelivery = screen.getByLabelText(/Entrega Normal/i);
    await user.click(normalDelivery);

    // subtotal: 50 + 30 = 80
    // shipping: 15
    // total: 95
    await waitFor(() => {
      const prices = screen.getAllByText(/95/);
      expect(prices.length).toBeGreaterThan(0);
    });
  });

  it('shows coupon application functionality', () => {
    render(<CheckoutPage />);

    expect(screen.getByText(/Adicionar cupom de desconto/i)).toBeInTheDocument();
  });

  it('applies coupon discount to total', async () => {
    mockValidateCoupon.mockResolvedValue({
      valid: true,
      discount: 10,
    });

    const user = userEvent.setup();
    render(<CheckoutPage />);

    await user.click(screen.getByText(/Adicionar cupom de desconto/i));
    
    const couponInput = screen.getByLabelText(/Código do cupom/i);
    await user.type(couponInput, 'DISCOUNT10');
    
    await user.click(screen.getByText('Aplicar'));

    await waitFor(() => {
      expect(mockValidateCoupon).toHaveBeenCalledWith('DISCOUNT10', 80);
    });
  });

  it('handles CEP lookup error gracefully', async () => {
    mockLookupCep.mockRejectedValue(new Error('CEP não encontrado'));
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
    const user = userEvent.setup();
    
    render(<CheckoutPage />);

    const cepInput = screen.getByLabelText(/CEP/i);
    await user.type(cepInput, '00000000');

    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalled();
    });

    consoleSpy.mockRestore();
  });

  it('handles checkout error gracefully', async () => {
    mockValidateForm.mockResolvedValue(true);
    mockSubmitCheckout.mockRejectedValue(new Error('Erro no checkout'));
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    
    const { container } = render(<CheckoutPage />);

    const form = container.querySelector('form');
    fireEvent.submit(form!);

    await waitFor(() => {
      expect(mockValidateForm).toHaveBeenCalled();
      expect(mockSubmitCheckout).toHaveBeenCalled();
      expect(consoleSpy).toHaveBeenCalled();
    }, { timeout: 5000 });

    consoleSpy.mockRestore();
  });

  it('sets default delivery option when loaded', () => {
    render(<CheckoutPage />);

    const firstOption = screen.getByLabelText(/Retirar na loja/i) as HTMLInputElement;
    expect(firstOption.checked).toBe(true);
  });

  it('handles empty products array', () => {
    (hooks.useProducts as jest.Mock).mockReturnValue({
      products: [],
      loading: false,
      error: null,
    });

    render(<CheckoutPage />);

    const totals = screen.getAllByText(/Total/i);
    expect(totals.length).toBeGreaterThan(0);
  });

  it('handles empty delivery options array', () => {
    (hooks.useDeliveryOptions as jest.Mock).mockReturnValue({
      deliveryOptions: [],
      loading: false,
      error: null,
    });

    render(<CheckoutPage />);

    expect(screen.queryByRole('radio')).not.toBeInTheDocument();
  });

  it('shows loading state for products', () => {
    (hooks.useProducts as jest.Mock).mockReturnValue({
      products: [],
      loading: true,
      error: null,
    });

    render(<CheckoutPage />);

    const submitButton = screen.getByRole('button', { name: /CONTINUAR PARA PAGAMENTO/i });
    expect(submitButton).toBeDisabled();
  });

  it('shows loading state for delivery options', () => {
    (hooks.useDeliveryOptions as jest.Mock).mockReturnValue({
      deliveryOptions: [],
      loading: true,
      error: null,
    });

    render(<CheckoutPage />);

    const submitButton = screen.getByRole('button', { name: /CONTINUAR PARA PAGAMENTO/i });
    expect(submitButton).toBeDisabled();
  });
});

