import { useState } from 'react';
import { AlertCircle, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const FormInput = ({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  validation,
  className = '',
  autoFocus = false,
  ...props
}) => {
  const [touched, setTouched] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const { t } = useTranslation();

  const validate = () => {
    if (!touched && !value) return { isValid: true, message: '' };

    if (required && !value) {
      return { isValid: false, message: `${label} ${t('formInput.required')}` };
    }

    if (validation) {
      return validation(value);
    }

    // Default validations
    if (type === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        return { isValid: false, message: t('formInput.invalidEmail') };
      }
    }

    if (type === 'tel' && value) {
      const phoneRegex = /^[\d\s\+\-\(\)]+$/;
      if (!phoneRegex.test(value) || value.length < 8) {
        return { isValid: false, message: t('formInput.invalidPhone') };
      }
    }

    return { isValid: true, message: '' };
  };

  const validationResult = validate();
  const showError = touched && !validationResult.isValid;
  const showSuccess = touched && validationResult.isValid && value;

  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={(e) => {
            onChange(e);
            if (!touched) setTouched(true);
          }}
          onBlur={() => {
            setTouched(true);
            setIsFocused(false);
          }}
          onFocus={() => setIsFocused(true)}
          placeholder={placeholder}
          autoFocus={autoFocus}
          className={`w-full px-4 py-3 pr-10 border rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-offset-1 ${
            showError
              ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
              : showSuccess
              ? 'border-green-300 focus:border-emerald-500 focus:ring-emerald-500'
              : 'border-gray-300 focus:border-emerald-500 focus:ring-emerald-500'
          }`}
          aria-invalid={showError}
          aria-describedby={showError ? `${label}-error` : undefined}
          {...props}
        />

        {/* Validation icons */}
        {showError && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            <AlertCircle className="w-5 h-5 text-red-500" />
          </div>
        )}
        {showSuccess && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            <Check className="w-5 h-5 text-green-500" />
          </div>
        )}
      </div>

      {/* Error message */}
      {showError && (
        <p
          id={`${label}-error`}
          className="mt-2 text-sm text-red-600 flex items-center gap-1 animate-in fade-in slide-in-from-top-1 duration-200"
          role="alert"
        >
          <AlertCircle className="w-4 h-4" />
          {validationResult.message}
        </p>
      )}

      {/* Success message (optional) */}
      {showSuccess && isFocused && (
        <p className="mt-2 text-sm text-green-600 flex items-center gap-1 animate-in fade-in slide-in-from-top-1 duration-200">
          <Check className="w-4 h-4" />
          {t('formInput.looksGood')}
        </p>
      )}
    </div>
  );
};

export default FormInput;
