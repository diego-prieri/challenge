import type { Meta, StoryObj } from '@storybook/react';
import CheckoutTemplate from './CheckoutTemplate';

const meta: Meta<typeof CheckoutTemplate> = {
  title: 'Templates/CheckoutTemplate',
  component: CheckoutTemplate,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <div style={{ padding: '20px', background: '#f5f5f5', minHeight: '400px' }}>
        <h2>Checkout Content</h2>
        <p>This is the main content area of the checkout page.</p>
      </div>
    ),
  },
};

export const WithFormContent: Story = {
  args: {
    children: (
      <div style={{ padding: '20px' }}>
        <h2>Form Section</h2>
        <form style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <input type="text" placeholder="Nome" style={{ padding: '8px', border: '1px solid #ccc' }} />
          <input type="email" placeholder="E-mail" style={{ padding: '8px', border: '1px solid #ccc' }} />
          <button type="submit" style={{ padding: '12px', background: '#007bff', color: 'white', border: 'none' }}>
            Continuar
          </button>
        </form>
      </div>
    ),
  },
};

export const WithSidebar: Story = {
  args: {
    children: (
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', padding: '20px' }}>
        <div style={{ background: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
          <h3>Main Content</h3>
          <p>This represents the main form area.</p>
        </div>
        <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #ddd' }}>
          <h3>Order Summary</h3>
          <p>This represents the sidebar with order details.</p>
        </div>
      </div>
    ),
  },
};

export const MobileLayout: Story = {
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
  },
  args: {
    children: (
      <div style={{ padding: '16px' }}>
        <h2>Mobile Checkout</h2>
        <p>This shows how the template adapts to mobile screens.</p>
        <div style={{ background: '#f9f9f9', padding: '16px', marginTop: '20px' }}>
          <h3>Order Summary</h3>
          <p>On mobile, the sidebar content appears below the main content.</p>
        </div>
      </div>
    ),
  },
};

export const WithBreadcrumb: Story = {
  args: {
    children: (
      <div>
        <nav style={{ background: '#f8f9fa', padding: '12px 20px', borderBottom: '1px solid #dee2e6' }}>
          <span style={{ color: '#6c757d' }}>Home / Produtos / Checkout</span>
        </nav>
        <div style={{ padding: '20px' }}>
          <h2>Checkout Page</h2>
          <p>This shows the template with a breadcrumb navigation.</p>
        </div>
      </div>
    ),
  },
};
