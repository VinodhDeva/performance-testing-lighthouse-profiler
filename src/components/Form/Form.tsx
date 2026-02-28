import React, { useState, FormEvent, ChangeEvent, FocusEvent, Profiler } from 'react';
import './Form.css';
import { performanceMonitor } from '../../utils/performanceMonitor';

export interface FormProps {
  onSubmit: (data: FormData) => void;
  initialValues?: Partial<FormData>;
}

export interface FormData {
  textInput: string;
  emailInput: string;
  selectInput: string;
  checkboxInput: boolean;
}

export interface ValidationErrors {
  textInput?: string;
  emailInput?: string;
  selectInput?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SELECT_OPTIONS = ['option1', 'option2', 'option3'];

const FormComponent: React.FC<FormProps> = ({ onSubmit, initialValues = {} }) => {
  const [formData, setFormData] = useState<FormData>({
    textInput: initialValues.textInput || '',
    emailInput: initialValues.emailInput || '',
    selectInput: initialValues.selectInput || '',
    checkboxInput: initialValues.checkboxInput || false,
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = (name: keyof FormData, value: string | boolean): string | undefined => {
    switch (name) {
      case 'textInput':
        if (typeof value === 'string') {
          if (!value.trim()) {
            return 'Text input is required';
          }
          if (value.length < 3) {
            return 'Text input must be at least 3 characters';
          }
          if (value.length > 100) {
            return 'Text input must not exceed 100 characters';
          }
        }
        break;

      case 'emailInput':
        if (typeof value === 'string') {
          if (!value.trim()) {
            return 'Email is required';
          }
          if (!EMAIL_REGEX.test(value)) {
            return 'Please enter a valid email address';
          }
        }
        break;

      case 'selectInput':
        if (typeof value === 'string') {
          if (!value) {
            return 'Please select an option';
          }
          if (!SELECT_OPTIONS.includes(value)) {
            return 'Invalid option selected';
          }
        }
        break;

      default:
        break;
    }
    return undefined;
  };

  const validateForm = (): ValidationErrors => {
    const newErrors: ValidationErrors = {};

    const textError = validateField('textInput', formData.textInput);
    if (textError) newErrors.textInput = textError;

    const emailError = validateField('emailInput', formData.emailInput);
    if (emailError) newErrors.emailInput = emailError;

    const selectError = validateField('selectInput', formData.selectInput);
    if (selectError) newErrors.selectInput = selectError;

    return newErrors;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    // Clear error when user starts typing
    if (errors[name as keyof ValidationErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleBlur = (e: FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));

    // Validate on blur
    const error = validateField(name as keyof FormData, value);
    if (error) {
      setErrors((prev) => ({
        ...prev,
        [name]: error,
      }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Mark all fields as touched
    setTouched({
      textInput: true,
      emailInput: true,
      selectInput: true,
    });

    // Validate all fields
    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length === 0) {
      // No errors, submit the form
      onSubmit(formData);
    } else {
      // Set errors to display
      setErrors(validationErrors);
    }
  };

  const getFieldError = (fieldName: keyof ValidationErrors): string | undefined => {
    return touched[fieldName] ? errors[fieldName] : undefined;
  };

  return (
    <Profiler id="Form" onRender={performanceMonitor.onRenderCallback}>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="textInput" className="form-label">
            Text Input <span className="required-indicator">*</span>
          </label>
          <input
            type="text"
            id="textInput"
            name="textInput"
            className={`form-input ${getFieldError('textInput') ? 'form-input-error' : ''}`}
            value={formData.textInput}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-required="true"
            aria-invalid={!!getFieldError('textInput')}
            aria-describedby={getFieldError('textInput') ? 'textInput-error' : undefined}
          />
          {getFieldError('textInput') && (
            <span id="textInput-error" className="error-message" role="alert">
              {getFieldError('textInput')}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="emailInput" className="form-label">
            Email <span className="required-indicator">*</span>
          </label>
          <input
            type="email"
            id="emailInput"
            name="emailInput"
            className={`form-input ${getFieldError('emailInput') ? 'form-input-error' : ''}`}
            value={formData.emailInput}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-required="true"
            aria-invalid={!!getFieldError('emailInput')}
            aria-describedby={getFieldError('emailInput') ? 'emailInput-error' : undefined}
          />
          {getFieldError('emailInput') && (
            <span id="emailInput-error" className="error-message" role="alert">
              {getFieldError('emailInput')}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="selectInput" className="form-label">
            Select Option <span className="required-indicator">*</span>
          </label>
          <select
            id="selectInput"
            name="selectInput"
            className={`form-select ${getFieldError('selectInput') ? 'form-input-error' : ''}`}
            value={formData.selectInput}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-required="true"
            aria-invalid={!!getFieldError('selectInput')}
            aria-describedby={getFieldError('selectInput') ? 'selectInput-error' : undefined}
          >
            <option value="">-- Select an option --</option>
            <option value="option1">Option 1</option>
            <option value="option2">Option 2</option>
            <option value="option3">Option 3</option>
          </select>
          {getFieldError('selectInput') && (
            <span id="selectInput-error" className="error-message" role="alert">
              {getFieldError('selectInput')}
            </span>
          )}
        </div>

        <div className="form-group form-group-checkbox">
          <label htmlFor="checkboxInput" className="form-label-checkbox">
            <input
              type="checkbox"
              id="checkboxInput"
              name="checkboxInput"
              className="form-checkbox"
              checked={formData.checkboxInput}
              onChange={handleChange}
            />
            <span>I agree to the terms and conditions</span>
          </label>
        </div>

        <div className="form-actions">
          <button type="submit" className="form-submit-button">
            Submit
          </button>
        </div>
      </form>
    </Profiler>
  );
};

// Export memoized component to prevent unnecessary re-renders
const Form = React.memo(FormComponent);

export default Form;
