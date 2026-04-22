// ============================================================
// TEST SCRIPT 7: Sidebar — Category Navigation
// ============================================================
//
// MOTIVE:
// The Sidebar drives category-based filtering on the Browse page.
// If a category button doesn't call onCategoryChange, filters
// silently fail and users see all components regardless of their
// selection. If the "All Components" option is missing, users
// can't reset their filter. These tests verify:
//
//   1. All 6 categories + "All Components" render
//   2. The active category gets highlighted styling
//   3. Clicking a category calls onCategoryChange with correct ID
//   4. Clicking "All Components" passes null to reset filter
// ============================================================

import { describe, it, expect, vi } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import Sidebar from '../components/Sidebar';
import { renderWithRouter } from './testUtils';

describe('Sidebar Component', () => {
  it('renders "All Components" option', () => {
    renderWithRouter(<Sidebar activeCategory={null} onCategoryChange={() => {}} />);
    expect(screen.getByText('All Components')).toBeInTheDocument();
  });

  it('renders all 6 category names', () => {
    renderWithRouter(<Sidebar activeCategory={null} onCategoryChange={() => {}} />);
    expect(screen.getByText('Authentication')).toBeInTheDocument();
    expect(screen.getByText('UI Components')).toBeInTheDocument();
    expect(screen.getByText('Database')).toBeInTheDocument();
    expect(screen.getByText('API')).toBeInTheDocument();
    expect(screen.getByText('Utilities')).toBeInTheDocument();
    expect(screen.getByText('DevOps')).toBeInTheDocument();
  });

  it('renders category icons as emoji', () => {
    renderWithRouter(<Sidebar activeCategory={null} onCategoryChange={() => {}} />);
    expect(screen.getByText('🔐')).toBeInTheDocument();
    expect(screen.getByText('🎨')).toBeInTheDocument();
  });

  it('highlights "All Components" when activeCategory is null', () => {
    renderWithRouter(<Sidebar activeCategory={null} onCategoryChange={() => {}} />);
    const allButton = screen.getByText('All Components').closest('button');
    expect(allButton.className).toContain('bg-primary');
  });

  it('highlights the active category', () => {
    renderWithRouter(<Sidebar activeCategory={3} onCategoryChange={() => {}} />);
    const dbButton = screen.getByText('Database').closest('button');
    expect(dbButton.className).toContain('bg-primary');
  });

  it('calls onCategoryChange with category ID when clicked', () => {
    const handleChange = vi.fn();
    renderWithRouter(<Sidebar activeCategory={null} onCategoryChange={handleChange} />);
    fireEvent.click(screen.getByText('Authentication'));
    expect(handleChange).toHaveBeenCalledWith(1);
  });

  it('calls onCategoryChange with null when "All Components" is clicked', () => {
    const handleChange = vi.fn();
    renderWithRouter(<Sidebar activeCategory={1} onCategoryChange={handleChange} />);
    fireEvent.click(screen.getByText('All Components'));
    expect(handleChange).toHaveBeenCalledWith(null);
  });
});
