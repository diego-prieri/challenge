import React from 'react';
import { render, screen } from '@testing-library/react';
import CheckoutHeader from './CheckoutHeader';

describe('CheckoutHeader Component', () => {
  it('renders the logo', () => {
    render(<CheckoutHeader />);
    
    const logo = screen.getByAltText(/inspire/i);
    expect(logo).toBeInTheDocument();
  });

  it('renders the logo as a link', () => {
    render(<CheckoutHeader />);
    
    const logoLink = screen.getByRole('link');
    expect(logoLink).toBeInTheDocument();
  });

  it('logo link points to home page', () => {
    render(<CheckoutHeader />);
    
    const logoLink = screen.getByRole('link');
    expect(logoLink).toHaveAttribute('href', '/');
  });

  it('renders the security badge', () => {
    render(<CheckoutHeader />);
    
    const badge = screen.getByAltText(/security badge/i);
    expect(badge).toBeInTheDocument();
  });

  it('displays secure checkout text', () => {
    render(<CheckoutHeader />);
    
    expect(screen.getByText(/COMPRA SEGURA/i)).toBeInTheDocument();
    expect(screen.getByText(/100% PROTEGIDO/i)).toBeInTheDocument();
  });

  it('applies correct styling classes', () => {
    const { container } = render(<CheckoutHeader />);
    
    const header = container.querySelector('header');
    expect(header).toHaveClass('checkoutHeader');
  });

  it('renders logo with correct dimensions', () => {
    render(<CheckoutHeader />);
    
    const logo = screen.getByAltText(/inspire/i);
    expect(logo).toHaveAttribute('width');
    expect(logo).toHaveAttribute('height');
  });

  it('renders badge with correct dimensions', () => {
    render(<CheckoutHeader />);
    
    const badge = screen.getByAltText(/security badge/i);
    expect(badge).toHaveAttribute('width');
    expect(badge).toHaveAttribute('height');
  });
});

