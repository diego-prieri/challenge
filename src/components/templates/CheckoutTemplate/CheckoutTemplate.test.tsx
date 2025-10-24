import React from 'react';
import { render, screen } from '@testing-library/react';
import CheckoutTemplate from './CheckoutTemplate';

describe('CheckoutTemplate Component', () => {
  it('renders header section', () => {
    render(
      <CheckoutTemplate>
        <div>Content</div>
      </CheckoutTemplate>
    );

    expect(screen.getByRole('banner')).toBeInTheDocument();
  });

  it('renders main content area', () => {
    render(
      <CheckoutTemplate>
        <div>Test Content</div>
      </CheckoutTemplate>
    );

    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('renders children correctly', () => {
    render(
      <CheckoutTemplate>
        <div data-testid="child-element">Child Element</div>
      </CheckoutTemplate>
    );

    expect(screen.getByTestId('child-element')).toBeInTheDocument();
  });

  it('renders logo in header', () => {
    render(
      <CheckoutTemplate>
        <div>Content</div>
      </CheckoutTemplate>
    );

    const logo = screen.getByAltText(/inspire/i);
    expect(logo).toBeInTheDocument();
  });

  it('renders security badge', () => {
    render(
      <CheckoutTemplate>
        <div>Content</div>
      </CheckoutTemplate>
    );

    expect(screen.getByText(/COMPRA SEGURA/i)).toBeInTheDocument();
    expect(screen.getByText(/100% PROTEGIDO/i)).toBeInTheDocument();
  });

  it('applies correct layout structure', () => {
    const { container } = render(
      <CheckoutTemplate>
        <div>Content</div>
      </CheckoutTemplate>
    );

    const template = container.querySelector('.checkoutTemplate');
    expect(template).toBeInTheDocument();
  });

  it('renders multiple children', () => {
    render(
      <CheckoutTemplate>
        <div>First Child</div>
        <div>Second Child</div>
      </CheckoutTemplate>
    );

    expect(screen.getByText('First Child')).toBeInTheDocument();
    expect(screen.getByText('Second Child')).toBeInTheDocument();
  });

  it('maintains responsive layout structure', () => {
    const { container } = render(
      <CheckoutTemplate>
        <div>Content</div>
      </CheckoutTemplate>
    );

    const main = container.querySelector('main');
    expect(main).toBeInTheDocument();
  });
});

