import React from 'react';
import { render, screen } from '@testing-library/react';
import Breadcrumb from './Breadcrumb';

describe('Breadcrumb Component', () => {
  const mockItems = [
    { label: 'Carrinho', href: '/cart', isActive: false },
    { label: 'Identificação', href: '/identification', isActive: true },
    { label: 'Pagamento', href: '/payment', isActive: false },
  ];

  it('renders all breadcrumb steps', () => {
    render(<Breadcrumb items={mockItems} />);
    
    expect(screen.getByText('Carrinho')).toBeInTheDocument();
    expect(screen.getByText('Identificação')).toBeInTheDocument();
    expect(screen.getByText('Pagamento')).toBeInTheDocument();
  });

  it('marks current step correctly', () => {
    render(<Breadcrumb items={mockItems} />);
    
    const identificacaoStep = screen.getByText('Identificação');
    expect(identificacaoStep).toHaveAttribute('aria-current', 'page');
  });

  it('renders step numbers', () => {
    const itemsWithNumbers = [
      { label: '1. Carrinho', href: '/cart', isActive: false },
      { label: '2. Identificação', isActive: true },
      { label: '3. Pagamento', href: '/payment', isActive: false },
    ];
    render(<Breadcrumb items={itemsWithNumbers} />);
    
    const stepNumbers = screen.getAllByText(/\d+/);
    expect(stepNumbers.length).toBeGreaterThan(0);
  });

  it('renders links for clickable steps', () => {
    render(<Breadcrumb items={mockItems} />);
    
    const carrinhoLink = screen.getByRole('link', { name: /Carrinho/i });
    expect(carrinhoLink).toHaveAttribute('href', '/cart');
  });

  it('does not render link for active step', () => {
    render(<Breadcrumb items={mockItems} />);
    
    const activeStep = screen.getByText('Identificação');
    expect(activeStep.tagName).toBe('SPAN');
  });

  it('shows completed steps as links', () => {
    render(<Breadcrumb items={mockItems} />);
    
    const links = screen.getAllByRole('link');
    expect(links.length).toBeGreaterThan(0);
  });

  it('renders with empty items array', () => {
    render(<Breadcrumb items={[]} />);
    expect(screen.getByRole('navigation')).toBeInTheDocument();
  });

  it('handles single step', () => {
    const singleStep = [{ label: 'Only Step', href: '/step', isActive: true }];
    render(<Breadcrumb items={singleStep} />);
    
    expect(screen.getByText('Only Step')).toBeInTheDocument();
  });
});

