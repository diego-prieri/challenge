import { useCallback } from 'react';

interface AnalyticsEvent {
  event: string;
  data?: Record<string, any>;
  timestamp?: number;
}

export const useAnalytics = () => {
  const trackEvent = useCallback((event: string, data?: Record<string, any>) => {
    // En un entorno real, aquí enviarías los datos a tu servicio de analytics
    const analyticsEvent: AnalyticsEvent = {
      event,
      data,
      timestamp: Date.now(),
    };
    
    // Log para desarrollo
    if (process.env.NODE_ENV === 'development') {
      console.log('Analytics Event:', analyticsEvent);
    }
    
    // En producción, enviarías a Google Analytics, Mixpanel, etc.
    // gtag('event', event, data);
  }, []);

  const trackPageView = useCallback((page: string) => {
    trackEvent('page_view', { page });
  }, [trackEvent]);

  const trackFormStart = useCallback((formName: string) => {
    trackEvent('form_start', { form_name: formName });
  }, [trackEvent]);

  const trackFormComplete = useCallback((formName: string, data?: Record<string, any>) => {
    trackEvent('form_complete', { form_name: formName, ...data });
  }, [trackEvent]);

  const trackFormError = useCallback((formName: string, error: string) => {
    trackEvent('form_error', { form_name: formName, error });
  }, [trackEvent]);

  const trackCouponApplied = useCallback((couponCode: string, discount: number) => {
    trackEvent('coupon_applied', { coupon_code: couponCode, discount });
  }, [trackEvent]);

  const trackCepLookup = useCallback((cep: string, success: boolean) => {
    trackEvent('cep_lookup', { cep, success });
  }, [trackEvent]);

  return {
    trackEvent,
    trackPageView,
    trackFormStart,
    trackFormComplete,
    trackFormError,
    trackCouponApplied,
    trackCepLookup,
  };
};