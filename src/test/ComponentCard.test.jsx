// ============================================================
// TEST SCRIPT 3: ComponentCard — The Core Display Unit
// ============================================================
//
// MOTIVE:
// ComponentCard is the most-rendered component in the app — it
// appears on Landing (trending), Browse (grid), Dashboard (my
// components), Search Results, and Profile pages. A single bug
// in this card multiplies across dozens of instances.
//
// These tests verify:
//   1. All metadata renders correctly (name, language, version)
//   2. Tags display and are capped at 3 with "+N" overflow
//   3. Stats (stars, downloads, views) are formatted properly
//   4. The card links to the correct detail page
//   5. Category label shows when available
// ============================================================

import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import ComponentCard from '../components/ComponentCard';
import { renderWithRouter } from './testUtils';

const mockComponent = {
  id: 99,
  name: 'Test Component',
  description: 'A test component for unit testing the card display.',
  version: '3.2.1',
  language: 'React',
  user_id: 1,
  category_id: 2, // UI Components
  tags: ['react', 'tailwind', 'hooks', 'typescript', 'css'],
  views: 15000,
  downloads: 7500,
  stars: 230,
  created_at: '2025-01-01',
  updated_at: '2026-04-01',
  versions: [],
  code: 'const x = 1;',
};

describe('ComponentCard Component', () => {
  it('renders the component name', () => {
    renderWithRouter(<ComponentCard component={mockComponent} />);
    expect(screen.getByText('Test Component')).toBeInTheDocument();
  });

  it('renders the language badge', () => {
    renderWithRouter(<ComponentCard component={mockComponent} />);
    expect(screen.getByText('React')).toBeInTheDocument();
  });

  it('renders the version number', () => {
    renderWithRouter(<ComponentCard component={mockComponent} />);
    expect(screen.getByText('v3.2.1')).toBeInTheDocument();
  });

  it('renders the description (truncated via CSS)', () => {
    renderWithRouter(<ComponentCard component={mockComponent} />);
    expect(screen.getByText(mockComponent.description)).toBeInTheDocument();
  });

  it('renders at most 3 tags and shows overflow count', () => {
    // Component has 5 tags, card should show 3 + "+2"
    renderWithRouter(<ComponentCard component={mockComponent} />);
    expect(screen.getByText('react')).toBeInTheDocument();
    expect(screen.getByText('tailwind')).toBeInTheDocument();
    expect(screen.getByText('hooks')).toBeInTheDocument();
    // The 4th and 5th tags should NOT be rendered individually
    expect(screen.queryByText('typescript')).not.toBeInTheDocument();
    // Overflow indicator
    expect(screen.getByText('+2')).toBeInTheDocument();
  });

  it('renders stats: stars, downloads, views', () => {
    renderWithRouter(<ComponentCard component={mockComponent} />);
    expect(screen.getByText('230')).toBeInTheDocument();        // stars
    expect(screen.getByText('7,500')).toBeInTheDocument();      // downloads (formatted)
    expect(screen.getByText('15,000')).toBeInTheDocument();     // views (formatted)
  });

  it('renders category name from category_id', () => {
    renderWithRouter(<ComponentCard component={mockComponent} />);
    expect(screen.getByText('UI Components')).toBeInTheDocument();
  });

  it('links to the correct component detail page', () => {
    renderWithRouter(<ComponentCard component={mockComponent} />);
    const link = screen.getByText('Test Component').closest('a');
    expect(link).toHaveAttribute('href', '/component/99');
  });

  it('renders without crashing when component has only 1 tag', () => {
    const singleTagComp = { ...mockComponent, tags: ['react'] };
    renderWithRouter(<ComponentCard component={singleTagComp} />);
    expect(screen.getByText('react')).toBeInTheDocument();
    // No overflow indicator should appear
    expect(screen.queryByText(/\+/)).not.toBeInTheDocument();
  });

  it('renders without crashing when component has 0 tags', () => {
    const noTagComp = { ...mockComponent, tags: [] };
    renderWithRouter(<ComponentCard component={noTagComp} />);
    // Should still render the name without crashing
    expect(screen.getByText('Test Component')).toBeInTheDocument();
  });
});
