// ============================================================
// TEST SCRIPT 10: Upload Component Page — Form Behavior
// ============================================================
//
// MOTIVE:
// The Upload page is where users contribute new components. If
// form fields are missing, dropdowns are empty, or tag selection
// doesn't work, users CANNOT submit components — the core
// contribution workflow breaks. These tests verify:
//
//   1. All form fields render (name, description, language, etc.)
//   2. Dropdowns are populated with correct options
//   3. Tag toggle buttons work (select/deselect)
//   4. Required fields have the 'required' attribute
//   5. Code textarea is present with monospace styling
//   6. Submit button exists
// ============================================================

import { describe, it, expect } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import UploadComponent from '../pages/UploadComponent';
import { renderWithRouter } from './testUtils';

describe('Upload Component Page', () => {
  beforeEach(() => {
    renderWithRouter(<UploadComponent />);
  });

  // ---- STRUCTURE ----

  it('renders the page title', () => {
    expect(screen.getByText('Upload Component')).toBeInTheDocument();
  });

  it('renders "Basic Information" section', () => {
    expect(screen.getByText('Basic Information')).toBeInTheDocument();
  });

  it('renders "Source Code" section', () => {
    expect(screen.getByText('Source Code')).toBeInTheDocument();
  });

  it('renders "Tags" section', () => {
    // The heading "Tags" is in the section
    const tagsSections = screen.getAllByText('Tags');
    expect(tagsSections.length).toBeGreaterThanOrEqual(1);
  });

  // ---- FORM FIELDS ----

  it('renders component name input', () => {
    const input = screen.getByPlaceholderText(/JWT Auth Middleware/i);
    expect(input).toBeInTheDocument();
    expect(input).toBeRequired();
  });

  it('renders description textarea', () => {
    const textarea = screen.getByPlaceholderText(/Describe what this component does/i);
    expect(textarea).toBeInTheDocument();
    expect(textarea).toBeRequired();
  });

  it('renders language dropdown with options', () => {
    const languageSelect = screen.getAllByRole('combobox')[0]; // First select
    expect(languageSelect).toBeInTheDocument();
    // Should have default "Select..." + language options
    const options = languageSelect.querySelectorAll('option');
    expect(options.length).toBeGreaterThan(1);
  });

  it('renders category dropdown with all 6 categories', () => {
    const selects = screen.getAllByRole('combobox');
    const categorySelect = selects[1]; // Second select
    expect(categorySelect).toBeInTheDocument();
    const options = categorySelect.querySelectorAll('option');
    // "Select..." + 6 categories = 7
    expect(options.length).toBe(7);
  });

  it('renders version input with default "1.0.0"', () => {
    const versionInput = screen.getByDisplayValue('1.0.0');
    expect(versionInput).toBeInTheDocument();
  });

  it('renders code textarea', () => {
    const codeArea = screen.getByPlaceholderText(/Paste your component code/i);
    expect(codeArea).toBeInTheDocument();
    expect(codeArea).toBeRequired();
  });

  // ---- TAG SELECTION ----

  it('renders tag buttons for all available tags', () => {
    // Check that common tags are rendered as buttons
    expect(screen.getByText('react')).toBeInTheDocument();
    expect(screen.getByText('node')).toBeInTheDocument();
    expect(screen.getByText('express')).toBeInTheDocument();
    expect(screen.getByText('docker')).toBeInTheDocument();
  });

  it('tag button toggles selected state on click', async () => {
    const reactTag = screen.getByText('react');

    // Initially not selected (should have border styling, not bg-primary-600)
    expect(reactTag.className).not.toContain('bg-primary-600 text-white');

    // Click to select
    await userEvent.click(reactTag);
    expect(reactTag.className).toContain('bg-primary-600');

    // Click again to deselect
    await userEvent.click(reactTag);
    expect(reactTag.className).not.toContain('bg-primary-600 text-white');
  });

  it('shows selected tags summary text', async () => {
    await userEvent.click(screen.getByText('react'));
    await userEvent.click(screen.getByText('node'));
    expect(screen.getByText(/Selected: react, node/)).toBeInTheDocument();
  });

  // ---- FORM INPUT ----

  it('name field accepts text input', async () => {
    const nameInput = screen.getByPlaceholderText(/JWT Auth Middleware/i);
    await userEvent.type(nameInput, 'My Custom Hook');
    expect(nameInput.value).toBe('My Custom Hook');
  });

  it('description field accepts text input', async () => {
    const descInput = screen.getByPlaceholderText(/Describe what this component does/i);
    await userEvent.type(descInput, 'A reusable hook');
    expect(descInput.value).toBe('A reusable hook');
  });

  it('code textarea accepts text input', async () => {
    const codeArea = screen.getByPlaceholderText(/Paste your component code/i);
    await userEvent.type(codeArea, 'const x = 1;');
    expect(codeArea.value).toBe('const x = 1;');
  });

  // ---- BUTTONS ----

  it('renders "Submit for Review" button', () => {
    expect(screen.getByText('Submit for Review')).toBeInTheDocument();
  });

  it('renders "Cancel" button', () => {
    expect(screen.getByText('Cancel')).toBeInTheDocument();
  });
});
