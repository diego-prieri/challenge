// Types for the checkout page components

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description?: string;
}

export interface OrderItem {
  product: Product;
  quantity: number;
}

export interface OrderSummary {
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  discount?: number;
}

export interface ContactInfo {
  email: string;
  receiveOffers: boolean;
}

export interface DeliveryOption {
  id: string;
  name: string;
  address: string;
  price: number;
  isFree: boolean;
}

export interface BillingInfo {
  country: string;
  cpfOrCnpj: string;
}

export interface PayerInfo {
  firstName: string;
  lastName: string;
  phone: string;
  cep: string;
  address?: string;
  city?: string;
  state?: string;
  number?: string;
  complement?: string;
  anotherPersonPickup: boolean;
  pickupPersonName?: string;
  pickupPersonLastName?: string;
}

export interface CheckoutFormData {
  contact: ContactInfo;
  delivery: DeliveryOption;
  billing: BillingInfo;
  payer: PayerInfo;
}

export interface FormFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  type?: 'text' | 'email' | 'tel' | 'password';
  required?: boolean;
  disabled?: boolean;
  error?: string;
  success?: boolean;
  helperText?: string;
}

export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  className?: string;
}

export interface CheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  required?: boolean;
  error?: string;
}

export interface RadioProps {
  label: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  disabled?: boolean;
  required?: boolean;
  description?: string;
  price?: number;
  isFree?: boolean;
}

export interface RadioGroupProps {
  name: string;
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  error?: string;
}

export interface RadioOption {
  id: string;
  label: string;
  description?: string;
  price?: number;
  isFree?: boolean;
  className?: string;
}

export interface SelectProps {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  error?: string;
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface FormSectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export interface ProductCardProps {
  product: Product;
  quantity?: number;
  showQuantity?: boolean;
}

export interface OrderSummaryProps {
  order: OrderSummary;
  onApplyCoupon?: (code: string) => Promise<{ valid: boolean; message: string }>;
  couponLoading?: boolean;
  appliedCoupon?: string | null;
}

export interface ValidationRule {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  custom?: (value: string) => string | undefined;
}

export interface ValidationErrors {
  [key: string]: string;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface CheckoutApiResponse {
  orderId: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  message: string;
}
