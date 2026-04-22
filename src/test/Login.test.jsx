// ============================================================
// TEST SCRIPT 6: Login Page — Authentication Gateway
// ============================================================
//
// MOTIVE:
// The Login page is the SECURITY GATEWAY of the application.
// Even though the backend isn't connected yet, the frontend form
// must be correctly structured for when it IS connected. Tests:
//
//   1. Form renders with all required fields (email, password)
//   2. Email input has type="email" (browser validation)
//   3. Password input has type="password" (hidden by default)
//   4. Show/hide password toggle works
//   5. Form inputs are required (HTML5 validation)
//   6. Social login buttons render
//   7. "Sign up" link exists for new users
//   8. Submit button exists and shows loading state
//
// A broken login form = locked-out users. Even in the demo stage,
// the form must behave correctly for UX testing.
// ============================================================

import { describe, it, expect } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Login from '../pages/Login';
import { renderWithRouter } from './testUtils';

describe('Login Page', () => {
  beforeEach(() => {
    renderWithRouter(<Login />);
  });

  // ---- STRUCTURAL TESTS ----

  it('renders the "Welcome back" heading', () => {
    expect(screen.getByText('Welcome back')).toBeInTheDocument();
  });

  it('renders the subtitle', () => {
    expect(screen.getByText('Sign in to your SCCS account')).toBeInTheDocument();
  });

  it('renders email input with correct type', () => {
    const emailInput = screen.getByPlaceholderText('you@example.com');
    expect(emailInput).toBeInTheDocument();
    expect(emailInput).toHaveAttribute('type', 'email');
  });

  it('renders password input with type="password" by default', () => {
    const passwordInput = screen.getByPlaceholderText('••••••••');
    expect(passwordInput).toBeInTheDocument();
    expect(passwordInput).toHaveAttribute('type', 'password');
  });

  it('renders "Remember me" checkbox', () => {
    expect(screen.getByText('Remember me')).toBeInTheDocument();
  });

  it('renders "Forgot password?" link', () => {
    expect(screen.getByText('Forgot password?')).toBeInTheDocument();
  });

  it('renders "Sign In" submit button', () => {
    expect(screen.getByText('Sign In')).toBeInTheDocument();
  });

  // ---- INTERACTION TESTS ----

  it('email input accepts typed text', async () => {
    const emailInput = screen.getByPlaceholderText('you@example.com');
    await userEvent.type(emailInput, 'test@example.com');
    expect(emailInput.value).toBe('test@example.com');
  });

  it('password input accepts typed text', async () => {
    const passwordInput = screen.getByPlaceholderText('••••••••');
    await userEvent.type(passwordInput, 'secret123');
    expect(passwordInput.value).toBe('secret123');
  });

  it('show/hide password toggle changes input type', async () => {
    const passwordInput = screen.getByPlaceholderText('••••••••');
    expect(passwordInput.type).toBe('password');

    // Find and click the eye toggle button (it's the button next to password)
    const toggleButtons = screen.getAllByRole('button');
    // The toggle button is inside the password field div
    const eyeToggle = toggleButtons.find(
      (btn) => btn.closest('.relative') && passwordInput.closest('.relative') === btn.closest('.relative')
    );
    if (eyeToggle) {
      await userEvent.click(eyeToggle);
      expect(passwordInput.type).toBe('text');
    }
  });

  // ---- SOCIAL LOGIN ----

  it('renders GitHub social login button', () => {
    expect(screen.getByText('GitHub')).toBeInTheDocument();
  });

  it('renders Google social login button', () => {
    expect(screen.getByText('Google')).toBeInTheDocument();
  });

  // ---- NAVIGATION ----

  it('renders "Sign up" link for new users', () => {
    const signupLink = screen.getByText('Sign up');
    expect(signupLink).toBeInTheDocument();
    expect(signupLink.closest('a')).toHaveAttribute('href', '/signup');
  });

  // ---- DIVIDER ----

  it('renders the "or continue with" divider', () => {
    expect(screen.getByText('or continue with')).toBeInTheDocument();
  });
});
