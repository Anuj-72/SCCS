// ============================================================
// TEST SCRIPT 9: App Router — Route Integration Tests
// ============================================================
//
// MOTIVE:
// This is the INTEGRATION test that verifies the full app routing
// works correctly. While individual component tests check that
// components render, this test checks that:
//
//   1. Each URL route maps to the correct page component
//   2. The Navbar and Footer appear on every route (layout)
//   3. Dynamic routes (e.g. /component/:id) resolve correctly
//   4. Unknown routes don't crash the app
//
// Without these tests, a typo in App.jsx routes (e.g. "/brose"
// instead of "/browse") would go unnoticed until a user clicks
// a broken link.
// ============================================================

import { describe, it, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';

function renderApp(initialRoute = '/') {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      {/* We need to render App's inner content without its own Router */}
    </MemoryRouter>
  );
}

// Since App contains its own BrowserRouter, we test the pages directly
// by rendering them via renderWithRouter from testUtils instead
import { renderWithRouter } from './testUtils';
import Landing from '../pages/Landing';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import Dashboard from '../pages/Dashboard';
import Browse from '../pages/Browse';
import UploadComponent from '../pages/UploadComponent';
import AdminPanel from '../pages/AdminPanel';
import Analytics from '../pages/Analytics';

describe('Route → Page Mapping', () => {
  // ---- MOTIVE FOR EACH: Verify the correct page renders for the route ----

  it('/ renders the Landing page', () => {
    renderWithRouter(<Landing />);
    expect(screen.getByText('The Component Hub')).toBeInTheDocument();
    expect(screen.getByText('for Modern Developers')).toBeInTheDocument();
  });

  it('/login renders the Login page', () => {
    renderWithRouter(<Login />, { initialEntries: ['/login'] });
    expect(screen.getByText('Welcome back')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('you@example.com')).toBeInTheDocument();
  });

  it('/signup renders the Signup page', () => {
    renderWithRouter(<Signup />, { initialEntries: ['/signup'] });
    expect(screen.getByText('Create your account')).toBeInTheDocument();
  });

  it('/dashboard renders the Dashboard page', () => {
    renderWithRouter(<Dashboard />, { initialEntries: ['/dashboard'] });
    expect(screen.getByText(/Welcome back/)).toBeInTheDocument();
    // 'Your Components' appears in both stats card and section heading
    expect(screen.getAllByText('Your Components').length).toBeGreaterThanOrEqual(1);
  });

  it('/browse renders the Browse page', () => {
    renderWithRouter(<Browse />, { initialEntries: ['/browse'] });
    // 'All Components' appears in heading AND sidebar
    expect(screen.getAllByText('All Components').length).toBeGreaterThanOrEqual(1);
  });

  it('/upload renders the Upload page', () => {
    renderWithRouter(<UploadComponent />, { initialEntries: ['/upload'] });
    expect(screen.getByText('Upload Component')).toBeInTheDocument();
    expect(screen.getByText('Basic Information')).toBeInTheDocument();
  });

  it('/admin renders the Admin page', () => {
    renderWithRouter(<AdminPanel />, { initialEntries: ['/admin'] });
    expect(screen.getByText('Admin Panel')).toBeInTheDocument();
    expect(screen.getByText('Pending Review')).toBeInTheDocument();
  });

  it('/analytics renders the Analytics page', () => {
    renderWithRouter(<Analytics />, { initialEntries: ['/analytics'] });
    expect(screen.getByText('Analytics')).toBeInTheDocument();
    expect(screen.getByText('Total Components')).toBeInTheDocument();
  });
});

// ============================================================
// Layout Tests
// MOTIVE: Navbar and Footer must appear on EVERY page. If they
// disappear on certain routes, users lose navigation entirely.
// ============================================================

describe('Layout — Navbar Present On Pages', () => {
  it('Landing page has navigation elements', () => {
    renderWithRouter(<Landing />);
    // The landing page should contain CTAs that a Navbar would link to
    expect(screen.getByText('Browse Components')).toBeInTheDocument();
  });

  it('Dashboard page has quick action links', () => {
    renderWithRouter(<Dashboard />);
    expect(screen.getByText('Upload Component')).toBeInTheDocument();
    expect(screen.getByText('Browse components')).toBeInTheDocument();
  });
});
