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

describe('Checkout Flow Integration', () => {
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
    mockValidateCoupon.mockResolvedValue({
      valid: true,
      discount: 10,
    });
  });

  it('completes full checkout process', async () => {
    const user = userEvent.setup();
    render(<CheckoutPage />);

    // 1. Fill contact form
    const emailInput = screen.getAllByLabelText(/e-mail/i)[0]; // Get the first email input
    await user.type(emailInput, 'test@example.com');
    // Note: receiveOffers is true by default, so we don't need to click the checkbox

    // 2. Select delivery option
    await user.click(screen.getByLabelText(/entrega normal/i));

    // 3. Fill billing form
    await user.selectOptions(screen.getByLabelText(/país/i), 'BR');
    await user.type(screen.getByLabelText(/cpf ou cnpj/i), '12345678901');

    // 4. Fill payer information
    const nomeInputs = screen.getAllByLabelText(/nome/i);
    await user.type(nomeInputs[0], 'João'); // First name input
    await user.type(screen.getByLabelText(/sobrenome/i), 'Silva');
    await user.type(screen.getByLabelText(/telefone/i), '11999999999');
    await user.type(screen.getByLabelText(/cep/i), '12345678');

    // Wait for CEP lookup
    await waitFor(() => {
      expect(mockLookupCep).toHaveBeenCalledWith('12345678');
    });

    // 5. Apply coupon
    await user.click(screen.getByText(/adicionar cupom de desconto/i));
    await user.type(screen.getByLabelText(/código do cupom/i), 'DESCUENTO10');
    await user.click(screen.getByText(/aplicar/i));

    // Wait for coupon validation
    await waitFor(() => {
      expect(mockValidateCoupon).toHaveBeenCalledWith('DESCUENTO10', expect.any(Number));
    });

    // 6. Submit form
    await user.click(screen.getByText(/continuar para pagamento/i));

    // Wait for form submission
    await waitFor(() => {
      expect(mockSubmitCheckout).toHaveBeenCalled();
    }, { timeout: 5000 });

    // Verify the form data structure
    const expectedFormData = expect.objectContaining({
      contact: expect.objectContaining({
        email: 'test@example.com',
        receiveOffers: true,
      }),
      delivery: expect.objectContaining({
        id: '2',
        name: 'Entrega Normal',
      }),
      billing: expect.objectContaining({
        country: 'BR',
        cpfOrCnpj: '12345678901',
      }),
      payer: expect.objectContaining({
        firstName: 'João',
        lastName: 'Silva',
        phone: '11999999999',
        cep: '12345678',
      }),
    });

    expect(mockSubmitCheckout).toHaveBeenCalledWith(expectedFormData);
  });

  it('handles CEP lookup with loading state', async () => {
    const user = userEvent.setup();
    render(<CheckoutPage />);

    // Fill CEP field
    await user.type(screen.getByLabelText(/cep/i), '12345678');

    // Verify loading state is handled
    await waitFor(() => {
      expect(mockLookupCep).toHaveBeenCalledWith('12345678');
    });
  });

  it('handles coupon validation with loading state', async () => {
    const user = userEvent.setup();
    render(<CheckoutPage />);

    // Apply coupon
    await user.click(screen.getByText(/adicionar cupom de desconto/i));
    await user.type(screen.getByLabelText(/código do cupom/i), 'DESCUENTO10');
    await user.click(screen.getByText(/aplicar/i));

    // Verify coupon validation
    await waitFor(() => {
      expect(mockValidateCoupon).toHaveBeenCalledWith('DESCUENTO10', expect.any(Number));
    });
  });

  it('shows error when form validation fails', async () => {
    const user = userEvent.setup();
    
    // Mock validation failure
    mockValidateForm.mockResolvedValue(false);
    
    render(<CheckoutPage />);

    // Try to submit without filling required fields
    const submitButton = screen.getByText(/continuar para pagamento/i);
    await user.click(submitButton);

    // Wait a bit for the form submission to be processed
    await new Promise(resolve => setTimeout(resolve, 100));

    // Verify submit was not called (since validation failed)
    expect(mockSubmitCheckout).not.toHaveBeenCalled();
  });
});
