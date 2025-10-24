// Common form field change handlers to reduce repetition
export const createFieldChangeHandler = <T extends Record<string, any>>(
  data: T,
  onChange: (newData: T) => void
) => {
  return (field: keyof T) => (value: string | boolean) => {
    onChange({ ...data, [field]: value });
  };
};

// Common validation state helpers
export const getFieldValidationState = (
  value: string,
  error?: string
) => {
  return {
    hasError: !!error,
    hasSuccess: !error && value.length > 0,
    error
  };
};

// Common form field props generator
export const createFormFieldProps = (
  field: string,
  value: string,
  error?: string,
  required = false
) => {
  const validation = getFieldValidationState(value, error);
  
  return {
    name: field,
    value,
    required,
    error: validation.error,
    success: validation.hasSuccess,
  };
};
