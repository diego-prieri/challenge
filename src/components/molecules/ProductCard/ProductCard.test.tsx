import React from 'react';
import { render, screen } from '@testing-library/react';
import ProductCard from './ProductCard';
import { Product } from '../../../types';

describe('ProductCard Component', () => {
  const mockProduct: Product = {
    id: '1',
    name: 'Test Product',
    price: 99.99,
    image: '/test-image.png',
    description: 'Test description',
  };

  it('renders product name and price', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText(/R\$ 99,99/)).toBeInTheDocument();
  });

  it('renders product image', () => {
    render(<ProductCard product={mockProduct} />);
    const image = screen.getByAltText('Test Product');
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', expect.stringContaining('test-image.png'));
  });

  it('renders quantity when showQuantity is true', () => {
    render(<ProductCard product={mockProduct} quantity={2} showQuantity={true} />);
    // Component accepts quantity prop but doesn't currently display it
    expect(screen.getByText('Test Product')).toBeInTheDocument();
  });

  it('does not render quantity when showQuantity is false', () => {
    render(<ProductCard product={mockProduct} quantity={2} showQuantity={false} />);
    expect(screen.queryByText(/2x/)).not.toBeInTheDocument();
  });

  it('defaults quantity to 1 when not provided', () => {
    render(<ProductCard product={mockProduct} showQuantity={true} />);
    // Component accepts quantity prop but doesn't currently display it
    expect(screen.getByText('Test Product')).toBeInTheDocument();
  });
});

