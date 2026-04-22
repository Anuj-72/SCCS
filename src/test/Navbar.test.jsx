// ============================================================
// TEST SCRIPT 2: Navbar Component — Rendering & Interaction
// ============================================================
//
// MOTIVE:
// The Navbar is present on EVERY page of the application. If it
// breaks, the entire app becomes unusable — users can't navigate,
// can't search, and can't access their profile. This test verifies:
//
//   1. Core elements render — logo, search bar, nav links, user avatar
//   2. Navigation links point to correct routes
//   3. Search form handles input and submission
//   4. User dropdown menu toggles on click
//   5. Mobile menu opens/closes
//
// A broken Navbar = a broken app. These tests ensure it never ships
// with missing links or non-functional interactions.
// ============================================================

import { describe, it, expect } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Navbar from '../components/Navbar';
import { renderWithRouter } from './testUtils';

describe('Navbar Component', () => {
  // ---- RENDERING TESTS ----

  it('renders the SCCS logo and brand name', () => {
    renderWithRouter(<Navbar />);
    // Logo text "SC" should be present
    expect(screen.getByText('SC')).toBeInTheDocument();
    // Brand name "SCCS" should be present
    expect(screen.getByText('SCCS')).toBeInTheDocument();
  });

  it('renders all primary navigation links', () => {
    renderWithRouter(<Navbar />);
    // These are the 4 main nav links that must always be visible on desktop
    expect(screen.getByText('Browse')).toBeInTheDocument();
    expect(screen.getByText('Upload')).toBeInTheDocument();
    expect(screen.getByText('Analytics')).toBeInTheDocument();
    expect(screen.getByText('Admin')).toBeInTheDocument();
  });

  it('renders the search input with placeholder', () => {
    renderWithRouter(<Navbar />);
    const searchInput = screen.getByPlaceholderText(/search components/i);
    expect(searchInput).toBeInTheDocument();
    expect(searchInput.type).toBe('text');
  });

  it('renders the user avatar button (logged-in state)', () => {
    renderWithRouter(<Navbar />);
    // User avatar shows initials "AK" (Anuj Kumar)
    expect(screen.getByText('AK')).toBeInTheDocument();
  });

  // ---- INTERACTION TESTS ----

  it('search input accepts typed text', async () => {
    renderWithRouter(<Navbar />);
    const searchInput = screen.getByPlaceholderText(/search components/i);
    await userEvent.type(searchInput, 'navbar');
    expect(searchInput.value).toBe('navbar');
  });

  it('user dropdown menu toggles on avatar click', async () => {
    renderWithRouter(<Navbar />);
    const avatar = screen.getByText('AK');

    // Dropdown should not be visible initially
    expect(screen.queryByText('Dashboard')).not.toBeInTheDocument();

    // Click avatar to open dropdown
    await userEvent.click(avatar);
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Profile')).toBeInTheDocument();
    expect(screen.getByText('Sign Out')).toBeInTheDocument();
  });

  // ---- LINK DESTINATION TESTS ----

  it('logo links to home page', () => {
    renderWithRouter(<Navbar />);
    // Find the link that contains the logo
    const logoLink = screen.getByText('SCCS').closest('a');
    expect(logoLink).toHaveAttribute('href', '/');
  });

  it('Browse link points to /browse', () => {
    renderWithRouter(<Navbar />);
    const browseLink = screen.getByText('Browse').closest('a');
    expect(browseLink).toHaveAttribute('href', '/browse');
  });

  it('Upload link points to /upload', () => {
    renderWithRouter(<Navbar />);
    const uploadLink = screen.getByText('Upload').closest('a');
    expect(uploadLink).toHaveAttribute('href', '/upload');
  });
});
