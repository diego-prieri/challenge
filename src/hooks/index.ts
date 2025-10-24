// Custom hooks for API state management
import { useState, useEffect, useCallback } from 'react';
import { apiService } from '../lib/api';
import type { Product, DeliveryOption, CheckoutFormData, CheckoutApiResponse } from '../types';

// Hook for fetching products
export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getProducts();
      setProducts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar produtos');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return { products, loading, error, refetch: fetchProducts };
};

// Hook for fetching delivery options
export const useDeliveryOptions = () => {
  const [deliveryOptions, setDeliveryOptions] = useState<DeliveryOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDeliveryOptions = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getDeliveryOptions();
      setDeliveryOptions(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar opções de entrega');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDeliveryOptions();
  }, [fetchDeliveryOptions]);

  return { deliveryOptions, loading, error, refetch: fetchDeliveryOptions };
};

// Hook for CEP lookup
export const useCepLookup = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const lookupCep = useCallback(async (cep: string) => {
    try {
      setLoading(true);
      setError(null);
      const address = await apiService.lookupAddressByCep(cep);
      return address;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao buscar CEP';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { lookupCep, loading, error };
};

// Hook for coupon validation
export const useCouponValidation = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateCoupon = useCallback(async (code: string, orderValue: number) => {
    try {
      setLoading(true);
      setError(null);
      const result = await apiService.validateCoupon(code, orderValue);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao validar cupom';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { validateCoupon, loading, error };
};

// Hook for checkout submission
export const useCheckout = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const submitCheckout = useCallback(async (formData: CheckoutFormData) => {
    try {
      setLoading(true);
      setError(null);
      setSuccess(false);
      
      const result = await apiService.submitCheckout(formData);
      setSuccess(true);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao processar checkout';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setError(null);
    setSuccess(false);
  }, []);

  return { submitCheckout, loading, error, success, reset };
};

// Hook for form validation
export const useFormValidation = () => {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateField = useCallback(async (field: string, value: string) => {
    let error = '';

    switch (field) {
      case 'email':
        if (!value) {
          error = 'Este campo deve ser preenchido';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          error = 'E-mail inválido';
        }
        break;
      
      case 'cpfOrCnpj':
        if (!value) {
          error = 'Este campo deve ser preenchido';
        } else {
          try {
            const result = await apiService.validateCpfCnpj(value);
            if (!result.valid) {
              error = result.message;
            }
          } catch {
            error = 'Erro ao validar documento';
          }
        }
        break;
      
      case 'phone':
        if (!value) {
          error = 'Este campo deve ser preenchido';
        } else if (value.replace(/\D/g, '').length < 10) {
          error = 'Telefone inválido';
        }
        break;
      
      case 'cep':
        if (!value) {
          error = 'Este campo deve ser preenchido';
        } else if (value.replace(/\D/g, '').length !== 8) {
          error = 'CEP deve ter 8 dígitos';
        }
        break;
      
      default:
        if (!value || value.trim().length === 0) {
          error = 'Este campo deve ser preenchido';
        }
    }

    setErrors(prev => ({
      ...prev,
      [field]: error,
    }));

    return error === '';
  }, []);

  const validateForm = useCallback(async (formData: CheckoutFormData) => {
    const fieldsToValidate = [
      { key: 'email', value: formData.contact.email },
      { key: 'cpfOrCnpj', value: formData.billing.cpfOrCnpj },
      { key: 'firstName', value: formData.payer.firstName },
      { key: 'lastName', value: formData.payer.lastName },
      { key: 'phone', value: formData.payer.phone },
      { key: 'cep', value: formData.payer.cep },
    ];

    const validationPromises = fieldsToValidate.map(field => 
      validateField(field.key, field.value)
    );

    const results = await Promise.all(validationPromises);
    const isValid = results.every(result => result);

    return isValid;
  }, [validateField]);

  const clearError = useCallback((field: string) => {
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors[field];
      return newErrors;
    });
  }, []);

  const clearAllErrors = useCallback(() => {
    setErrors({});
  }, []);

  return {
    errors,
    validateField,
    validateForm,
    clearError,
    clearAllErrors,
  };
};
