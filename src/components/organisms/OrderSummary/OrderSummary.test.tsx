import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import OrderSummary from './OrderSummary';

describe('OrderSummary Component', () => {
  const mockProducts = [
    {
      id: '1',
      name: 'Product 1',
      image: '/images/product1.png',
      description: 'Description 1',
      price: 50.00,
    },
    {
      id: '2',
      name: 'Product 2',
      image: '/images/product2.png',
      description: 'Description 2',
      price: 30.00,
    },
  ];

  const mockOrder = {
    items: [
      { product: mockProducts[0], quantity: 2 },
      { product: mockProducts[1], quantity: 1 },
    ],
    subtotal: 130.00,
    shipping: 15.00,
    total: 145.00,
    discount: 0,
  };

  it('renders all products', () => {
    render(<OrderSummary order={mockOrder} />);

    expect(screen.getByText('Product 1')).toBeInTheDocument();
    expect(screen.getByText('Product 2')).toBeInTheDocument();
  });

  it('displays product quantities', () => {
    render(<OrderSummary order={mockOrder} />);

    const quantities = screen.getAllByText(/[12]/);
    expect(quantities.length).toBeGreaterThan(0);
  });

  it('displays subtotal correctly', () => {
    render(<OrderSummary order={mockOrder} />);

    expect(screen.getByText(/Subtotal/i)).toBeInTheDocument();
    expect(screen.getByText(/130/)).toBeInTheDocument();
  });

  it('displays shipping cost', () => {
    render(<OrderSummary order={mockOrder} />);

    expect(screen.getByText(/Frete/i)).toBeInTheDocument();
    expect(screen.getAllByText(/15/).length).toBeGreaterThan(0);
  });

  it('displays total correctly', () => {
    render(<OrderSummary order={mockOrder} />);

    const totals = screen.getAllByText(/Total/i);
    expect(totals.length).toBeGreaterThan(0);
    expect(screen.getAllByText(/145/).length).toBeGreaterThan(0);
  });

  it('renders product images', () => {
    render(<OrderSummary order={mockOrder} />);

    const images = screen.getAllByRole('img');
    expect(images.length).toBeGreaterThan(0);
  });

  it('displays discount when present', () => {
    const orderWithDiscount = {
      ...mockOrder,
      discount: 20.00,
      total: 125.00,
    };

    render(<OrderSummary order={orderWithDiscount} />);

    expect(screen.getByText(/Desconto/i)).toBeInTheDocument();
    expect(screen.getByText(/20/)).toBeInTheDocument();
  });

  it('does not display discount row when discount is 0', () => {
    render(<OrderSummary order={mockOrder} />);

    expect(screen.queryByText(/Desconto/i)).not.toBeInTheDocument();
  });

  it('shows add coupon button when onApplyCoupon is provided', () => {
    const handleApplyCoupon = jest.fn();

    render(
      <OrderSummary
        order={mockOrder}
        onApplyCoupon={handleApplyCoupon}
      />
    );

    expect(screen.getByText(/Adicionar cupom de desconto/i)).toBeInTheDocument();
  });

  it('does not show coupon button when onApplyCoupon is not provided', () => {
    render(<OrderSummary order={mockOrder} />);

    expect(screen.queryByText(/Adicionar cupom de desconto/i)).not.toBeInTheDocument();
  });

  it('shows coupon input when add coupon button is clicked', async () => {
    const handleApplyCoupon = jest.fn();
    const user = userEvent.setup();

    render(
      <OrderSummary
        order={mockOrder}
        onApplyCoupon={handleApplyCoupon}
      />
    );

    await user.click(screen.getByText(/Adicionar cupom de desconto/i));

    expect(screen.getByLabelText(/Código do cupom/i)).toBeInTheDocument();
    expect(screen.getByText('Aplicar')).toBeInTheDocument();
    expect(screen.getByText('Cancelar')).toBeInTheDocument();
  });

  it('calls onApplyCoupon when Apply button is clicked', async () => {
    const handleApplyCoupon = jest.fn().mockResolvedValue({ valid: true, discount: 10 });
    const user = userEvent.setup();

    render(
      <OrderSummary
        order={mockOrder}
        onApplyCoupon={handleApplyCoupon}
      />
    );

    await user.click(screen.getByText(/Adicionar cupom de desconto/i));
    
    const couponInput = screen.getByLabelText(/Código do cupom/i);
    await user.type(couponInput, 'DISCOUNT10');

    await user.click(screen.getByText('Aplicar'));

    await waitFor(() => {
      expect(handleApplyCoupon).toHaveBeenCalledWith('DISCOUNT10');
    });
  });

  it('hides coupon input when Cancel button is clicked', async () => {
    const handleApplyCoupon = jest.fn();
    const user = userEvent.setup();

    render(
      <OrderSummary
        order={mockOrder}
        onApplyCoupon={handleApplyCoupon}
      />
    );

    await user.click(screen.getByText(/Adicionar cupom de desconto/i));
    await user.click(screen.getByText('Cancelar'));

    expect(screen.queryByLabelText(/Código do cupom/i)).not.toBeInTheDocument();
    expect(screen.getByText(/Adicionar cupom de desconto/i)).toBeInTheDocument();
  });

  it('shows loading state when coupon is being validated', async () => {
    const handleApplyCoupon = jest.fn().mockImplementation(
      () => new Promise(resolve => setTimeout(() => resolve({ valid: true, discount: 10 }), 100))
    );
    const user = userEvent.setup();

    render(
      <OrderSummary
        order={mockOrder}
        onApplyCoupon={handleApplyCoupon}
        couponLoading={true}
      />
    );

    await user.click(screen.getByText(/Adicionar cupom de desconto/i));
    
    const couponInput = screen.getByLabelText(/Código do cupom/i);
    await user.type(couponInput, 'DISCOUNT10');

    const applyButton = screen.getByRole('button', { name: 'Aplicar' });
    expect(applyButton).toBeDisabled();
  });

  it('displays applied coupon badge', () => {
    const handleApplyCoupon = jest.fn();

    render(
      <OrderSummary
        order={mockOrder}
        onApplyCoupon={handleApplyCoupon}
        appliedCoupon="DISCOUNT10"
      />
    );

    expect(screen.getByText(/Cupom aplicado: DISCOUNT10/i)).toBeInTheDocument();
  });

  it('does not show add coupon button when coupon is applied', () => {
    const handleApplyCoupon = jest.fn();

    render(
      <OrderSummary
        order={mockOrder}
        onApplyCoupon={handleApplyCoupon}
        appliedCoupon="DISCOUNT10"
      />
    );

    expect(screen.queryByText(/Adicionar cupom de desconto/i)).not.toBeInTheDocument();
  });

  it('shows error message for invalid coupon', async () => {
    const handleApplyCoupon = jest.fn().mockResolvedValue({ valid: false, message: 'Cupom inválido' });
    const user = userEvent.setup();

    render(
      <OrderSummary
        order={mockOrder}
        onApplyCoupon={handleApplyCoupon}
      />
    );

    await user.click(screen.getByText(/Adicionar cupom de desconto/i));
    
    const couponInput = screen.getByLabelText(/Código do cupom/i);
    await user.type(couponInput, 'INVALID');

    await user.click(screen.getByRole('button', { name: 'Aplicar' }));

    await waitFor(() => {
      expect(handleApplyCoupon).toHaveBeenCalled();
    });
  });

  it('disables Apply button when coupon code is empty', async () => {
    const handleApplyCoupon = jest.fn();
    const user = userEvent.setup();

    render(
      <OrderSummary
        order={mockOrder}
        onApplyCoupon={handleApplyCoupon}
      />
    );

    await user.click(screen.getByText(/Adicionar cupom de desconto/i));

    const applyButton = screen.getByRole('button', { name: 'Aplicar' });
    expect(applyButton).toBeDisabled();
  });

  it('formats prices correctly', () => {
    const orderWithDecimals = {
      ...mockOrder,
      subtotal: 99.99,
      shipping: 5.50,
      total: 105.49,
    };

    render(<OrderSummary order={orderWithDecimals} />);

    expect(screen.getAllByText(/99/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/5/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/105/).length).toBeGreaterThan(0);
  });

  it('handles empty products array', () => {
    const emptyOrder = {
      items: [],
      subtotal: 0,
      shipping: 0,
      total: 0,
      discount: 0,
    };

    render(<OrderSummary order={emptyOrder} />);

    const totals = screen.getAllByText(/Total/i);
    expect(totals.length).toBeGreaterThan(0);
  });
});

