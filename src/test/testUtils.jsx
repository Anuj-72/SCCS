// ============================================================
// TEST UTILITIES — Custom render wrapper
// ============================================================
// MOTIVE: React Router components (Link, useNavigate, useParams)
// crash if rendered outside a <Router>. This custom render
// function wraps every component in a MemoryRouter so all tests
// get routing context for free. Without this, every single test
// file would need its own boilerplate router wrapper.
// ============================================================

import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

/**
 * Custom render that wraps the component in MemoryRouter.
 * @param {JSX.Element} ui - The component to render
 * @param {object} options - Extra options
 * @param {string[]} options.initialEntries - Route history entries
 * @returns {RenderResult} The render result from @testing-library/react
 */
export function renderWithRouter(ui, { initialEntries = ['/'], ...options } = {}) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      {ui}
    </MemoryRouter>,
    options
  );
}

export { render };
