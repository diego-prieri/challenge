import React, { useState, useCallback, useEffect, lazy, Suspense } from 'react';
import CheckoutTemplate from '../components/templates/CheckoutTemplate';
import { Button } from '../components/atoms';
import {
  ContactForm,
  DeliveryForm,
  BillingForm,
} from '../components/organisms';

// Lazy loading para componentes pesados
const OrderSummary = lazy(() => import('../components/organisms/OrderSummary'));
import {
  CheckoutFormData,
  ContactInfo,
  DeliveryOption,
  BillingInfo,
  PayerInfo,
  OrderSummary as OrderSummaryType,
} from '../types';
import { 
  useProducts, 
  useDeliveryOptions, 
  useCepLookup, 
  useFormValidation,
  useCheckout,
  useCouponValidation
} from '../hooks';
import { useAnalytics } from '../hooks/useAnalytics';
import styles from './CheckoutPage.module.scss';

const CheckoutPage: React.FC = () => {
  // API hooks
  const { products, loading: productsLoading } = useProducts();
  const { deliveryOptions, loading: deliveryLoading } = useDeliveryOptions();
  const { lookupCep, loading: cepLoading } = useCepLookup();
  const { errors, validateField, validateForm } = useFormValidation();
  const { submitCheckout, loading: checkoutLoading } = useCheckout();
  const { validateCoupon, loading: couponLoading } = useCouponValidation();
  const { trackPageView, trackFormStart, trackFormComplete, trackCouponApplied, trackCepLookup } = useAnalytics();
  
  // Coupon state
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  
  // Estados de loading granulares
  const [loadingStates, setLoadingStates] = useState({
    cep: false,
    coupon: false,
    submit: false,
    delivery: false
  });

  const [formData, setFormData] = useState<CheckoutFormData>({
    contact: {
      email: '',
      receiveOffers: true,
    },
    delivery: {} as DeliveryOption,
    billing: {
      country: 'BR',
      cpfOrCnpj: '',
    },
    payer: {
      firstName: '',
      lastName: '',
      phone: '',
      cep: '',
      address: '',
      number: '',
      complement: '',
      anotherPersonPickup: false,
      pickupPersonName: '',
      pickupPersonLastName: '',
    },
  });

  // Set default delivery option when loaded
  useEffect(() => {
    if (deliveryOptions.length > 0 && !formData.delivery.id) {
      setFormData(prev => ({
        ...prev,
        delivery: deliveryOptions[0],
      }));
    }
  }, [deliveryOptions, formData.delivery.id]);

  // Track page view on mount
  useEffect(() => {
    trackPageView('checkout');
    trackFormStart('checkout');
  }, [trackPageView, trackFormStart]);

  // Create order summary from products
  const subtotal = products.slice(0, 2).reduce((sum, product) => sum + product.price, 0);
  const shipping = formData.delivery.price || 0;
  const total = subtotal + shipping - couponDiscount;
  
  const orderSummary: OrderSummaryType = {
    items: products.slice(0, 2).map(product => ({
      product,
      quantity: 1,
    })),
    subtotal,
    shipping,
    total,
    ...(couponDiscount > 0 && { discount: couponDiscount }),
  };

  // Form handlers
  const handleContactChange = useCallback((contact: ContactInfo) => {
    setFormData(prev => ({ ...prev, contact }));
    validateField('email', contact.email);
  }, [validateField]);

  const handleDeliveryChange = useCallback((optionId: string) => {
    const selectedOption = deliveryOptions.find(opt => opt.id === optionId);
    if (selectedOption) {
      setFormData(prev => ({ ...prev, delivery: selectedOption }));
    }
  }, [deliveryOptions]);

  const handleBillingChange = useCallback((billing: BillingInfo) => {
    setFormData(prev => ({ ...prev, billing }));
    validateField('cpfOrCnpj', billing.cpfOrCnpj);
  }, [validateField]);

  const handlePayerChange = useCallback(async (payer: PayerInfo) => {
    setFormData(prev => ({ ...prev, payer }));
    
    // Validate required fields
    validateField('firstName', payer.firstName);
    validateField('lastName', payer.lastName);
    validateField('phone', payer.phone);
    const isCepValid = await validateField('cep', payer.cep);
    
    // Auto-lookup address when CEP is valid
    if (isCepValid && payer.cep.replace(/\D/g, '').length === 8) {
      setLoadingStates(prev => ({ ...prev, cep: true }));
      try {
        const address = await lookupCep(payer.cep);
        setFormData(prev => ({
          ...prev,
          payer: {
            ...prev.payer,
            address: `${address.street}, ${address.neighborhood}`,
            city: address.city,
            state: address.state,
          },
        }));
        trackCepLookup(payer.cep, true);
      } catch (error) {
        console.error('CEP lookup failed:', error);
        trackCepLookup(payer.cep, false);
      } finally {
        setLoadingStates(prev => ({ ...prev, cep: false }));
      }
    }
  }, [validateField, lookupCep]);

  const handleCepLookup = useCallback(async () => {
    if (!formData.payer.cep) return;
    
    try {
      const address = await lookupCep(formData.payer.cep);
      setFormData(prev => ({
        ...prev,
        payer: {
          ...prev.payer,
          address: `${address.street}, ${address.neighborhood}`,
          city: address.city,
          state: address.state,
        },
      }));
    } catch (error) {
      console.error('CEP lookup failed:', error);
    }
  }, [formData.payer.cep, lookupCep]);

  const handleApplyCoupon = useCallback(async (code: string) => {
    setLoadingStates(prev => ({ ...prev, coupon: true }));
    try {
      const result = await validateCoupon(code, subtotal + shipping);
      if (result.valid) {
        setCouponDiscount(result.discount);
        setAppliedCoupon(code);
        trackCouponApplied(code, result.discount);
      }
      return result;
    } catch (error) {
      return {
        valid: false,
        message: 'Erro ao validar cupom',
      };
    } finally {
      setLoadingStates(prev => ({ ...prev, coupon: false }));
    }
  }, [validateCoupon, subtotal, shipping]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    const isValid = await validateForm(formData);
    if (!isValid) {
      return;
    }
    
    try {
      await submitCheckout(formData);
      trackFormComplete('checkout', { 
        subtotal, 
        shipping, 
        discount: couponDiscount,
        total: subtotal + shipping - couponDiscount 
      });
      console.log('Checkout successful!');
      // In real app, would redirect to payment page
    } catch (error) {
      console.error('Checkout failed:', error);
    }
  }, [formData, validateForm, submitCheckout]);

  return (
    <CheckoutTemplate>
      <form onSubmit={handleSubmit} className={styles.checkoutPage}>
        <div className={styles.checkoutPage__form}>
          <ContactForm
            data={formData.contact}
            errors={errors}
            onChange={handleContactChange}
          />
          
          <DeliveryForm
            selectedOption={formData.delivery.id || ''}
            options={deliveryOptions}
            errors={errors}
            onChange={handleDeliveryChange}
            onShowMoreOptions={() => console.log('Show more options')}
          />
          
          <BillingForm
            data={formData.billing}
            payerData={formData.payer}
            errors={errors}
            onChange={handleBillingChange}
            onPayerChange={handlePayerChange}
            onCepLookup={handleCepLookup}
          />
          
          <div className={styles.checkoutPage__submitButton}>
            <Button
              type="submit"
              variant="primary"
              size="lg"       
              loading={checkoutLoading}
              disabled={checkoutLoading || productsLoading || deliveryLoading}
            >
              CONTINUAR PARA PAGAMENTO
            </Button>
          </div>
        </div>
        
      </form>
      <aside className={styles.checkoutPage__sidebar}>
        <Suspense fallback={<div className={styles.checkoutPage__loading}>Cargando resumen...</div>}>
          <OrderSummary
            order={orderSummary}
            onApplyCoupon={handleApplyCoupon}
            couponLoading={couponLoading}
            appliedCoupon={appliedCoupon}
          />
        </Suspense>
      </aside>
    </CheckoutTemplate>
  );
};

export default CheckoutPage;
