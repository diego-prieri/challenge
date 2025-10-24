import React from 'react';
import { render, screen } from '@testing-library/react';
import FormSection from './FormSection';

describe('FormSection Component', () => {
  it('renders form section with title', () => {
    render(
      <FormSection title="Test Section">
        <div>Content</div>
      </FormSection>
    );
    expect(screen.getByText('Test Section')).toBeInTheDocument();
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('renders children content', () => {
    render(
      <FormSection title="Test Section">
        <input type="text" placeholder="Test input" />
        <button>Test button</button>
      </FormSection>
    );
    expect(screen.getByPlaceholderText('Test input')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Test button' })).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(
      <FormSection title="Test Section" className="custom-class">
        <div>Content</div>
      </FormSection>
    );
    expect(container.firstChild).toHaveClass('custom-class');
  });
});

