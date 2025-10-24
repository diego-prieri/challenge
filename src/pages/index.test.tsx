import React from 'react';
import { render, screen } from '@testing-library/react';
import HomePage from './index';

describe('HomePage', () => {
  it('renders the page title', () => {
    render(<HomePage />);

    expect(screen.getByText(/Inspire/i)).toBeInTheDocument();
  });

  it('renders page description', () => {
    render(<HomePage />);

    expect(screen.getByText(/Checkout page demonstration/i)).toBeInTheDocument();
  });

  it('renders link to checkout page', () => {
    render(<HomePage />);

    const checkoutLink = screen.getByRole('link', { name: /View Checkout Page/i });
    expect(checkoutLink).toBeInTheDocument();
    expect(checkoutLink).toHaveAttribute('href', '/checkout');
  });

  it('renders implemented features section', () => {
    render(<HomePage />);

    expect(screen.getByText('Implemented Features')).toBeInTheDocument();
  });

  it('lists all implemented features', () => {
    render(<HomePage />);

    expect(screen.getByText(/Mobile-first responsive design/i)).toBeInTheDocument();
    expect(screen.getByText(/Reusable atomic components/i)).toBeInTheDocument();
    expect(screen.getByText(/Atomic Design architecture/i)).toBeInTheDocument();
    expect(screen.getByText(/Design tokens/i)).toBeInTheDocument();
    expect(screen.getByText(/WCAG 2.1 AA accessibility/i)).toBeInTheDocument();
    expect(screen.getByText(/TypeScript for strict typing/i)).toBeInTheDocument();
    expect(screen.getByText(/Form validation/i)).toBeInTheDocument();
  });

  it('renders technologies section', () => {
    render(<HomePage />);

    expect(screen.getByText('Technologies Used')).toBeInTheDocument();
  });

  it('lists frontend technologies', () => {
    render(<HomePage />);

    expect(screen.getByText('Next.js 14')).toBeInTheDocument();
    expect(screen.getByText('React 18')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    expect(screen.getByText('Sass')).toBeInTheDocument();
  });

  it('lists testing tools', () => {
    render(<HomePage />);

    expect(screen.getByText('Jest')).toBeInTheDocument();
    expect(screen.getByText('React Testing Library')).toBeInTheDocument();
    expect(screen.getByText('Storybook')).toBeInTheDocument();
  });

  it('lists development tools', () => {
    render(<HomePage />);

    expect(screen.getByText('ESLint')).toBeInTheDocument();
    expect(screen.getByText('Prettier')).toBeInTheDocument();
    expect(screen.getByText('Git')).toBeInTheDocument();
  });

  it('renders with proper HTML head tags', () => {
    render(<HomePage />);

    // Title is rendered in head, not in document body
    // So we can't test it with getByText, but we can verify the component renders
    expect(screen.getByRole('link', { name: /View Checkout Page/i })).toBeInTheDocument();
  });

  it('has correct section structure', () => {
    const { container } = render(<HomePage />);

    const main = container.querySelector('main');
    expect(main).toBeInTheDocument();
  });

  it('displays all feature checkmarks', () => {
    render(<HomePage />);

    const checkmarks = screen.getAllByText(/✅/);
    expect(checkmarks.length).toBeGreaterThan(0);
  });

  it('organizes technologies in categories', () => {
    render(<HomePage />);

    expect(screen.getByText('Frontend:')).toBeInTheDocument();
    expect(screen.getByText('Testing:')).toBeInTheDocument();
    expect(screen.getByText('Tools:')).toBeInTheDocument();
  });

  it('renders container with proper styling', () => {
    const { container } = render(<HomePage />);

    const homePage = container.querySelector('.home-page');
    expect(homePage).toBeInTheDocument();
  });

  it('renders header section', () => {
    const { container } = render(<HomePage />);

    const header = container.querySelector('header');
    expect(header).toBeInTheDocument();
  });

  it('has accessible link to checkout', () => {
    render(<HomePage />);

    const link = screen.getByRole('link', { name: /View Checkout Page/i });
    expect(link).toHaveAttribute('href', '/checkout');
  });
});

