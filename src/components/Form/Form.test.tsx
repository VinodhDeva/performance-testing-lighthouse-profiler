import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Form, { FormData } from './Form';

describe('Form Component', () => {
  it('renders all form fields', () => {
    const mockSubmit = vi.fn();
    render(<Form onSubmit={mockSubmit} />);

    expect(screen.getByLabelText(/text input/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/select option/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/i agree to the terms/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument();
  });

  it('displays validation errors when submitting empty form', async () => {
    const mockSubmit = vi.fn();
    render(<Form onSubmit={mockSubmit} />);

    const submitButton = screen.getByRole('button', { name: /submit/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/text input is required/i)).toBeInTheDocument();
      expect(screen.getByText(/email is required/i)).toBeInTheDocument();
      expect(screen.getByText(/please select an option/i)).toBeInTheDocument();
    });

    expect(mockSubmit).not.toHaveBeenCalled();
  });

  it('validates text input length', async () => {
    const mockSubmit = vi.fn();
    render(<Form onSubmit={mockSubmit} />);

    const textInput = screen.getByLabelText(/text input/i);
    
    // Test minimum length
    await userEvent.type(textInput, 'ab');
    fireEvent.blur(textInput);

    await waitFor(() => {
      expect(screen.getByText(/must be at least 3 characters/i)).toBeInTheDocument();
    });
  });

  it('validates email format', async () => {
    const mockSubmit = vi.fn();
    render(<Form onSubmit={mockSubmit} />);

    const emailInput = screen.getByLabelText(/email/i);
    
    await userEvent.type(emailInput, 'invalid-email');
    fireEvent.blur(emailInput);

    await waitFor(() => {
      expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
    });
  });

  it('submits form with valid data', async () => {
    const mockSubmit = vi.fn();
    render(<Form onSubmit={mockSubmit} />);

    const textInput = screen.getByLabelText(/text input/i);
    const emailInput = screen.getByLabelText(/email/i);
    const selectInput = screen.getByLabelText(/select option/i);
    const checkboxInput = screen.getByLabelText(/i agree to the terms/i);
    const submitButton = screen.getByRole('button', { name: /submit/i });

    await userEvent.type(textInput, 'Valid text input');
    await userEvent.type(emailInput, 'test@example.com');
    await userEvent.selectOptions(selectInput, 'option1');
    await userEvent.click(checkboxInput);

    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockSubmit).toHaveBeenCalledWith({
        textInput: 'Valid text input',
        emailInput: 'test@example.com',
        selectInput: 'option1',
        checkboxInput: true,
      });
    });
  });

  it('has proper ARIA attributes', () => {
    const mockSubmit = vi.fn();
    render(<Form onSubmit={mockSubmit} />);

    const textInput = screen.getByLabelText(/text input/i);
    const emailInput = screen.getByLabelText(/email/i);
    const selectInput = screen.getByLabelText(/select option/i);

    expect(textInput).toHaveAttribute('aria-required', 'true');
    expect(emailInput).toHaveAttribute('aria-required', 'true');
    expect(selectInput).toHaveAttribute('aria-required', 'true');
  });

  it('updates ARIA attributes when validation fails', async () => {
    const mockSubmit = vi.fn();
    render(<Form onSubmit={mockSubmit} />);

    const textInput = screen.getByLabelText(/text input/i);
    const submitButton = screen.getByRole('button', { name: /submit/i });

    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(textInput).toHaveAttribute('aria-invalid', 'true');
      expect(textInput).toHaveAttribute('aria-describedby', 'textInput-error');
    });
  });

  it('clears errors when user starts typing', async () => {
    const mockSubmit = vi.fn();
    render(<Form onSubmit={mockSubmit} />);

    const textInput = screen.getByLabelText(/text input/i);
    const submitButton = screen.getByRole('button', { name: /submit/i });

    // Trigger validation error
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/text input is required/i)).toBeInTheDocument();
    });

    // Start typing
    await userEvent.type(textInput, 'New text');

    // Error should be cleared
    expect(screen.queryByText(/text input is required/i)).not.toBeInTheDocument();
  });

  it('uses initial values when provided', () => {
    const mockSubmit = vi.fn();
    const initialValues: Partial<FormData> = {
      textInput: 'Initial text',
      emailInput: 'initial@example.com',
      selectInput: 'option2',
      checkboxInput: true,
    };

    render(<Form onSubmit={mockSubmit} initialValues={initialValues} />);

    expect(screen.getByLabelText(/text input/i)).toHaveValue('Initial text');
    expect(screen.getByLabelText(/email/i)).toHaveValue('initial@example.com');
    expect(screen.getByLabelText(/select option/i)).toHaveValue('option2');
    expect(screen.getByLabelText(/i agree to the terms/i)).toBeChecked();
  });
});
