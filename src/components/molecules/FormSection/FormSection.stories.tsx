import type { Meta, StoryObj } from '@storybook/react';
import FormSection from './FormSection';
import Input from '../../atoms/Input/Input';
import Checkbox from '../../atoms/Checkbox/Checkbox';

const meta: Meta<typeof FormSection> = {
  title: 'Molecules/FormSection',
  component: FormSection,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: { type: 'text' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Form Section Title',
    children: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <Input
          label="Sample Input"
          name="sample"
          value=""
          onChange={() => {}}
          placeholder="Enter text"
        />
        <Checkbox
          label="Sample Checkbox"
          checked={false}
          onChange={() => {}}
        />
      </div>
    ),
  },
};

export const ContactForm: Story = {
  args: {
    title: 'Dados de contato',
    children: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <Input
          label="E-mail"
          name="email"
          value="user@example.com"
          onChange={() => {}}
          type="email"
          success={true}
        />
        <Checkbox
          label="Receber ofertas e novidades por e-mail"
          checked={true}
          onChange={() => {}}
        />
      </div>
    ),
  },
};

export const DeliveryForm: Story = {
  args: {
    title: 'Entrega',
    children: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ 
          padding: '12px', 
          border: '2px solid #2196F3', 
          borderRadius: '8px',
          backgroundColor: 'rgba(33, 150, 243, 0.05)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              border: '2px solid #2196F3',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <div style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: '#2196F3'
              }} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: '500', color: '#212121' }}>
                Pedido a ser retirado em MUNDALUA Castelo
              </div>
              <div style={{ fontSize: '12px', color: '#757575' }}>
                Avenida Miguel Perrela, 455 - Castelo
              </div>
            </div>
            <div style={{ color: '#2196F3', fontSize: '12px', fontWeight: '500' }}>
              Grátis
            </div>
          </div>
        </div>
      </div>
    ),
  },
};
