import { useState, useEffect } from 'react';

interface ValidationResult {
  isValidating: boolean;
  error: string | null;
  isValid: boolean;
}

export const useDebouncedValidation = (
  value: string,
  validator: (value: string) => Promise<boolean> | boolean,
  delay: number = 500
): ValidationResult => {
  const [isValidating, setIsValidating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    if (value.length === 0) {
      setIsValidating(false);
      setError(null);
      setIsValid(false);
      return;
    }

    const timeoutId = setTimeout(async () => {
      setIsValidating(true);
      try {
        const result = await validator(value);
        setIsValid(result);
        setError(result ? null : 'Campo inválido');
      } catch (err) {
        setError('Error de validación');
        setIsValid(false);
      } finally {
        setIsValidating(false);
      }
    }, delay);

    return () => clearTimeout(timeoutId);
  }, [value, validator, delay]);

  return { isValidating, error, isValid };
};
