// ============================================================
// TEST SCRIPT 8: Footer — Site-wide Navigation & Branding
// ============================================================
//
// MOTIVE:
// The Footer appears on every page and provides secondary
// navigation links, branding, and legal links. If footer links
// break, users can't find documentation, API references, or
// legal pages. This test verifies:
//
//   1. Brand logo and tagline render
//   2. All link groups (Product, Resources, Company) render
//   3. Links point to correct routes
//   4. Copyright notice shows current year
//   5. "Made with ❤️" attribution renders
// ============================================================

import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import Footer from '../components/Footer';
import { renderWithRouter } from './testUtils';

describe('Footer Component', () => {
  beforeEach(() => {
    renderWithRouter(<Footer />);
  });

  it('renders the SCCS brand logo', () => {
    // Footer should have the "SC" logo and "SCCS" text
    const logos = screen.getAllByText('SC');
    expect(logos.length).toBeGreaterThanOrEqual(1);
  });

  it('renders the tagline', () => {
    expect(screen.getByText(/centralized hub for reusable code/i)).toBeInTheDocument();
  });

  it('renders Product section links', () => {
    expect(screen.getByText('Product')).toBeInTheDocument();
    expect(screen.getByText('Browse Components')).toBeInTheDocument();
    expect(screen.getByText('Upload')).toBeInTheDocument();
    expect(screen.getByText('Analytics')).toBeInTheDocument();
  });

  it('renders Resources section links', () => {
    expect(screen.getByText('Resources')).toBeInTheDocument();
    expect(screen.getByText('Documentation')).toBeInTheDocument();
    expect(screen.getByText('API Reference')).toBeInTheDocument();
  });

  it('renders Company section links', () => {
    expect(screen.getByText('Company')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Privacy')).toBeInTheDocument();
    expect(screen.getByText('Terms')).toBeInTheDocument();
  });

  it('renders copyright notice with year', () => {
    expect(screen.getByText(/© 2026 SCCS/)).toBeInTheDocument();
  });

  it('renders "Made with" attribution', () => {
    expect(screen.getByText(/Made with/)).toBeInTheDocument();
    expect(screen.getByText(/SCCS Team/)).toBeInTheDocument();
  });

  it('Browse Components link points to /browse', () => {
    const link = screen.getByText('Browse Components').closest('a');
    expect(link).toHaveAttribute('href', '/browse');
  });

  it('Upload link points to /upload', () => {
    const link = screen.getByText('Upload').closest('a');
    expect(link).toHaveAttribute('href', '/upload');
  });
});
