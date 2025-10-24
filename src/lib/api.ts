// API Service for consuming the mock API
import { 
  Product, 
  DeliveryOption, 
  OrderSummary, 
  CheckoutFormData,
  CheckoutApiResponse,
  ApiResponse 
} from '../types';

const API_BASE_URL = process.env.NODE_ENV === 'development' 
  ? 'http://localhost:5001' 
  : '/api';

class ApiService {
  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    
    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
        ...options,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`API request failed for ${endpoint}:`, error);
      throw error;
    }
  }

  // Products
  async getProducts(): Promise<Product[]> {
    return this.request<Product[]>('/products');
  }

  async getProduct(id: string): Promise<Product> {
    return this.request<Product>(`/products/${id}`);
  }

  // Delivery Options
  async getDeliveryOptions(): Promise<DeliveryOption[]> {
    return this.request<DeliveryOption[]>('/deliveryOptions');
  }

  async getDeliveryOption(id: string): Promise<DeliveryOption> {
    return this.request<DeliveryOption>(`/deliveryOptions/${id}`);
  }

  // Countries
  async getCountries(): Promise<Array<{ code: string; name: string }>> {
    return this.request<Array<{ code: string; name: string }>>('/countries');
  }

  // Address lookup by CEP
  async lookupAddressByCep(cep: string): Promise<{
    street: string;
    neighborhood: string;
    city: string;
    state: string;
    country: string;
  }> {
    const cleanCep = cep.replace(/\D/g, '');
    
    // Mock CEP lookup - in real app would call ViaCEP or similar service
    const mockAddresses = {
      '73368500': {
        street: 'Quadra 10E Conjunto A',
        neighborhood: 'Arapoanga',
        city: 'Planaltina',
        state: 'Distrito Federal',
        country: 'Brasil',
      },
      '01310100': {
        street: 'Avenida Paulista',
        neighborhood: 'Bela Vista',
        city: 'São Paulo',
        state: 'São Paulo',
        country: 'Brasil',
      },
      '20040020': {
        street: 'Rua Primeiro de Março',
        neighborhood: 'Centro',
        city: 'Rio de Janeiro',
        state: 'Rio de Janeiro',
        country: 'Brasil',
      },
    };

    const address = mockAddresses[cleanCep as keyof typeof mockAddresses];
    
    if (!address) {
      throw new Error('CEP não encontrado');
    }

    return address;
  }

  // Coupons
  async validateCoupon(code: string, orderValue: number): Promise<{
    valid: boolean;
    discount: number;
    message: string;
  }> {
    try {
      const coupons = await this.request<Array<{
        code: string;
        discountType: 'percentage' | 'fixed' | 'shipping';
        discountValue: number;
        minOrderValue: number;
        maxDiscountValue?: number;
        isActive: boolean;
        expiresAt: string;
      }>>('/coupons');

      const coupon = coupons.find(c => c.code.toUpperCase() === code.toUpperCase());
      
      if (!coupon || !coupon.isActive) {
        return {
          valid: false,
          discount: 0,
          message: 'Cupom inválido ou expirado',
        };
      }

      if (new Date(coupon.expiresAt) < new Date()) {
        return {
          valid: false,
          discount: 0,
          message: 'Cupom expirado',
        };
      }

      if (orderValue < coupon.minOrderValue) {
        return {
          valid: false,
          discount: 0,
          message: `Valor mínimo do pedido: R$ ${coupon.minOrderValue.toFixed(2)}`,
        };
      }

      let discount = 0;
      
      switch (coupon.discountType) {
        case 'percentage':
          discount = (orderValue * coupon.discountValue) / 100;
          if (coupon.maxDiscountValue) {
            discount = Math.min(discount, coupon.maxDiscountValue);
          }
          break;
        case 'fixed':
          discount = coupon.discountValue;
          break;
        case 'shipping':
          discount = coupon.discountValue; // This would be applied to shipping
          break;
      }

      return {
        valid: true,
        discount,
        message: `Desconto aplicado: R$ ${discount.toFixed(2)}`,
      };
    } catch (error) {
      return {
        valid: false,
        discount: 0,
        message: 'Erro ao validar cupom',
      };
    }
  }

  // Orders
  async createOrder(orderData: OrderSummary): Promise<CheckoutApiResponse> {
    return this.request<CheckoutApiResponse>('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  }

  async submitCheckout(formData: CheckoutFormData): Promise<CheckoutApiResponse> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock successful checkout
    return {
      orderId: `ORD${Date.now()}`,
      status: 'pending',
      message: 'Pedido criado com sucesso! Redirecionando para pagamento...',
    };
  }

  // Validation
  async validateCpfCnpj(document: string): Promise<{ valid: boolean; message: string }> {
    const cleanDocument = document.replace(/\D/g, '');
    
    if (cleanDocument.length === 11) {
      // CPF validation
      return this.validateCpf(cleanDocument);
    } else if (cleanDocument.length === 14) {
      // CNPJ validation
      return this.validateCnpj(cleanDocument);
    } else {
      return {
        valid: false,
        message: 'CPF deve ter 11 dígitos ou CNPJ deve ter 14 dígitos',
      };
    }
  }

  private validateCpf(cpf: string): { valid: boolean; message: string } {
    // Simple CPF validation - in real app would be more comprehensive
    if (/^(\d)\1{10}$/.test(cpf)) {
      return {
        valid: false,
        message: 'CPF inválido',
      };
    }

    // Basic checksum validation
    let sum = 0;
    for (let i = 0; i < 9; i++) {
      sum += parseInt(cpf[i]) * (10 - i);
    }
    let remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(cpf[9])) {
      return {
        valid: false,
        message: 'CPF inválido',
      };
    }

    sum = 0;
    for (let i = 0; i < 10; i++) {
      sum += parseInt(cpf[i]) * (11 - i);
    }
    remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(cpf[10])) {
      return {
        valid: false,
        message: 'CPF inválido',
      };
    }

    return {
      valid: true,
      message: 'CPF válido',
    };
  }

  private validateCnpj(cnpj: string): { valid: boolean; message: string } {
    // Simple CNPJ validation - in real app would be more comprehensive
    if (/^(\d)\1{13}$/.test(cnpj)) {
      return {
        valid: false,
        message: 'CNPJ inválido',
      };
    }

    // Basic checksum validation
    let sum = 0;
    let weight = 2;
    for (let i = 11; i >= 0; i--) {
      sum += parseInt(cnpj[i]) * weight;
      weight = weight === 9 ? 2 : weight + 1;
    }
    let remainder = sum % 11;
    const digit1 = remainder < 2 ? 0 : 11 - remainder;
    if (digit1 !== parseInt(cnpj[12])) {
      return {
        valid: false,
        message: 'CNPJ inválido',
      };
    }

    sum = 0;
    weight = 2;
    for (let i = 12; i >= 0; i--) {
      sum += parseInt(cnpj[i]) * weight;
      weight = weight === 9 ? 2 : weight + 1;
    }
    remainder = sum % 11;
    const digit2 = remainder < 2 ? 0 : 11 - remainder;
    if (digit2 !== parseInt(cnpj[13])) {
      return {
        valid: false,
        message: 'CNPJ inválido',
      };
    }

    return {
      valid: true,
      message: 'CNPJ válido',
    };
  }
}

export const apiService = new ApiService();
export default apiService;
