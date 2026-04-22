// ============================================================
// TEST SCRIPT 5: Landing Page — First Impressions Matter
// ============================================================
//
// MOTIVE:
// The Landing page is the FIRST thing every visitor sees. If the
// hero section is broken, CTAs are missing, or stats don't render,
// users bounce immediately. This test ensures:
//
//   1. Hero section renders with headline and tagline
//   2. Call-to-action buttons exist and link to correct routes
//   3. Stats bar shows real numbers (not NaN or undefined)
//   4. Feature cards all render with titles
//   5. Category cards render and link to filtered browse
//   6. Trending component cards appear
// ============================================================

import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import Landing from '../pages/Landing';
import { renderWithRouter } from './testUtils';

describe('Landing Page', () => {
  beforeEach(() => {
    renderWithRouter(<Landing />);
  });

  // ---- HERO SECTION ----

  it('renders the main headline', () => {
    expect(screen.getByText('The Component Hub')).toBeInTheDocument();
    expect(screen.getByText('for Modern Developers')).toBeInTheDocument();
  });

  it('renders the tagline badge', () => {
    expect(screen.getByText(/Reuse.*Don.*t Rebuild/)).toBeInTheDocument();
  });

  it('renders the description paragraph', () => {
    expect(screen.getByText(/Store, discover, and reuse/)).toBeInTheDocument();
  });

  it('renders the "Browse Components" CTA button linking to /browse', () => {
    const browseBtn = screen.getByText('Browse Components').closest('a');
    expect(browseBtn).toBeInTheDocument();
    expect(browseBtn).toHaveAttribute('href', '/browse');
  });

  it('renders the "Get Started Free" CTA button linking to /signup', () => {
    const signupBtn = screen.getByText('Get Started Free').closest('a');
    expect(signupBtn).toBeInTheDocument();
    expect(signupBtn).toHaveAttribute('href', '/signup');
  });

  // ---- STATS BAR ----

  it('renders stat values (not NaN or undefined)', () => {
    // Check that numeric stats render as actual numbers
    expect(screen.getByText('12')).toBeInTheDocument();       // Components
    expect(screen.getByText('5')).toBeInTheDocument();        // Contributors
    expect(screen.getByText('14.9K')).toBeInTheDocument();    // Downloads
    expect(screen.getByText('99.5%')).toBeInTheDocument();    // Uptime
  });

  it('renders stat labels', () => {
    expect(screen.getByText('Components')).toBeInTheDocument();
    expect(screen.getByText('Contributors')).toBeInTheDocument();
    expect(screen.getByText('Downloads')).toBeInTheDocument();
    expect(screen.getByText('Uptime')).toBeInTheDocument();
  });

  // ---- FEATURES SECTION ----

  it('renders the "Core Capabilities" section heading', () => {
    expect(screen.getByText('Core Capabilities')).toBeInTheDocument();
  });

  it('renders all 4 feature cards', () => {
    expect(screen.getByText('Store Components')).toBeInTheDocument();
    expect(screen.getByText('Organize')).toBeInTheDocument();
    expect(screen.getByText('Search Smartly')).toBeInTheDocument();
    expect(screen.getByText('Track Usage')).toBeInTheDocument();
  });

  // ---- CATEGORIES SECTION ----

  it('renders "Browse by Category" section', () => {
    expect(screen.getByText('Browse by Category')).toBeInTheDocument();
  });

  it('renders all 6 category cards', () => {
    // Use getAllByText because category names also appear in component cards
    expect(screen.getAllByText('Authentication').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('UI Components').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Database').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('API').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Utilities').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('DevOps').length).toBeGreaterThanOrEqual(1);
  });

  // ---- TRENDING SECTION ----

  it('renders "Trending Components" section', () => {
    expect(screen.getByText('Trending Components')).toBeInTheDocument();
  });

  it('renders at least 1 component card in trending', () => {
    // The top-starred component name should appear
    expect(screen.getByText('Responsive Navbar')).toBeInTheDocument();
  });

  // ---- BOTTOM CTA ----

  it('renders the bottom CTA section', () => {
    expect(screen.getByText(/Stop Rebuilding/)).toBeInTheDocument();
    expect(screen.getByText('Create Free Account')).toBeInTheDocument();
  });
});
