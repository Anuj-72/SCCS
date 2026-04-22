// ============================================================
// TEST SCRIPT 4: UI Primitives — TagBadge, StatsCard, Modal, etc.
// ============================================================
//
// MOTIVE:
// These are the atomic building blocks used across many pages:
//   - TagBadge: used in ComponentCard, ComponentDetail, Browse
//   - StatsCard: used in Dashboard, Analytics
//   - Modal: used in AdminPanel for preview
//   - VersionTimeline: used in ComponentDetail
//   - Pagination: used in Browse, Search
//
// Because they are SHARED, a bug in one primitive cascades to
// every page that uses it. These tests isolate each primitive
// and verify it renders correctly with different prop combinations,
// including edge cases (empty data, zero values, missing props).
// ============================================================

import { describe, it, expect, vi } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import {
  TagBadge,
  StatsCard,
  Modal,
  VersionTimeline,
  Pagination,
  CategoryChip,
} from '../components/UIComponents';
import { renderWithRouter } from './testUtils';
import { render } from '@testing-library/react';

// ============================================================
// TagBadge
// MOTIVE: Tags are the primary discovery mechanism. If badges
// don't render text or don't fire click handlers, users can't
// filter by tag.
// ============================================================

describe('TagBadge', () => {
  it('renders the tag text', () => {
    render(<TagBadge tag="react" />);
    expect(screen.getByText('react')).toBeInTheDocument();
  });

  it('applies primary variant class by default', () => {
    render(<TagBadge tag="node" />);
    const badge = screen.getByText('node');
    expect(badge.className).toContain('badge-primary');
  });

  it('applies specified variant class', () => {
    render(<TagBadge tag="express" variant="secondary" />);
    const badge = screen.getByText('express');
    expect(badge.className).toContain('badge-secondary');
  });

  it('calls onClick when provided and clicked', () => {
    const handleClick = vi.fn();
    render(<TagBadge tag="docker" onClick={handleClick} />);
    fireEvent.click(screen.getByText('docker'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('does not add cursor-pointer class when onClick is absent', () => {
    render(<TagBadge tag="test" />);
    const badge = screen.getByText('test');
    expect(badge.className).not.toContain('cursor-pointer');
  });
});

// ============================================================
// StatsCard
// MOTIVE: Dashboard and Analytics pages display 4-8 stat cards.
// If the value or label doesn't render, users see empty cards.
// If the trend arrow is wrong, users get misleading analytics.
// ============================================================

describe('StatsCard', () => {
  it('renders label and value', () => {
    render(
      <StatsCard
        icon={<span data-testid="icon">📦</span>}
        label="Total Components"
        value={42}
      />
    );
    expect(screen.getByText('Total Components')).toBeInTheDocument();
    expect(screen.getByText('42')).toBeInTheDocument();
  });

  it('formats numeric values with locale separators', () => {
    render(
      <StatsCard
        icon={<span>📦</span>}
        label="Downloads"
        value={14943}
      />
    );
    expect(screen.getByText('14,943')).toBeInTheDocument();
  });

  it('renders string values as-is (e.g. "99.5%")', () => {
    render(
      <StatsCard
        icon={<span>⬆️</span>}
        label="Uptime"
        value="99.5%"
      />
    );
    expect(screen.getByText('99.5%')).toBeInTheDocument();
  });

  it('renders trend indicator when provided', () => {
    render(
      <StatsCard
        icon={<span>📦</span>}
        label="Components"
        value={12}
        trend="+4 this month"
        trendUp={true}
      />
    );
    expect(screen.getByText(/\+4 this month/)).toBeInTheDocument();
  });

  it('renders the icon element', () => {
    render(
      <StatsCard
        icon={<span data-testid="stat-icon">📦</span>}
        label="Test"
        value={0}
      />
    );
    expect(screen.getByTestId('stat-icon')).toBeInTheDocument();
  });
});

// ============================================================
// Modal
// MOTIVE: The Modal is used in Admin panel for previewing pending
// components. If it doesn't render when isOpen=true or doesn't
// close when onClose is called, admins can't moderate content.
// If the backdrop doesn't call onClose, modals become unclosable.
// ============================================================

describe('Modal', () => {
  it('does NOT render when isOpen is false', () => {
    render(
      <Modal isOpen={false} onClose={() => {}} title="Test">
        <p>Content</p>
      </Modal>
    );
    expect(screen.queryByText('Test')).not.toBeInTheDocument();
    expect(screen.queryByText('Content')).not.toBeInTheDocument();
  });

  it('renders title and children when isOpen is true', () => {
    render(
      <Modal isOpen={true} onClose={() => {}} title="Preview Component">
        <p>Modal body content</p>
      </Modal>
    );
    expect(screen.getByText('Preview Component')).toBeInTheDocument();
    expect(screen.getByText('Modal body content')).toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', () => {
    const handleClose = vi.fn();
    render(
      <Modal isOpen={true} onClose={handleClose} title="Test">
        <p>Body</p>
      </Modal>
    );
    // The close button renders "×"
    const closeButton = screen.getByText('×');
    fireEvent.click(closeButton);
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when backdrop is clicked', () => {
    const handleClose = vi.fn();
    const { container } = render(
      <Modal isOpen={true} onClose={handleClose} title="Test">
        <p>Body</p>
      </Modal>
    );
    // Click the outermost div (backdrop wrapper)
    const backdrop = container.firstChild;
    fireEvent.click(backdrop);
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('does NOT close when clicking inside the modal content', () => {
    const handleClose = vi.fn();
    render(
      <Modal isOpen={true} onClose={handleClose} title="Test">
        <p>Click me</p>
      </Modal>
    );
    fireEvent.click(screen.getByText('Click me'));
    expect(handleClose).not.toHaveBeenCalled();
  });
});

// ============================================================
// VersionTimeline
// MOTIVE: ComponentDetail page shows version history. If the
// timeline doesn't render versions, users can't see changelogs.
// The "Latest" badge must appear only on the first (newest) entry.
// ============================================================

describe('VersionTimeline', () => {
  const versions = [
    { version: '2.1.0', date: '2026-03-20', changes: 'Added refresh tokens' },
    { version: '2.0.0', date: '2025-12-10', changes: 'RBAC support' },
    { version: '1.0.0', date: '2025-06-15', changes: 'Initial release' },
  ];

  it('renders all version entries', () => {
    render(<VersionTimeline versions={versions} />);
    expect(screen.getByText('v2.1.0')).toBeInTheDocument();
    expect(screen.getByText('v2.0.0')).toBeInTheDocument();
    expect(screen.getByText('v1.0.0')).toBeInTheDocument();
  });

  it('renders change descriptions', () => {
    render(<VersionTimeline versions={versions} />);
    expect(screen.getByText('Added refresh tokens')).toBeInTheDocument();
    expect(screen.getByText('RBAC support')).toBeInTheDocument();
    expect(screen.getByText('Initial release')).toBeInTheDocument();
  });

  it('shows "Latest" badge only on the first entry', () => {
    render(<VersionTimeline versions={versions} />);
    const latestBadges = screen.getAllByText('Latest');
    expect(latestBadges.length).toBe(1);
  });

  it('renders dates for each version', () => {
    render(<VersionTimeline versions={versions} />);
    expect(screen.getByText('2026-03-20')).toBeInTheDocument();
    expect(screen.getByText('2025-12-10')).toBeInTheDocument();
  });
});

// ============================================================
// Pagination
// MOTIVE: Browse and Search pages paginate results. If page
// buttons don't call onPageChange or if Prev/Next don't disable
// at boundaries, users get stuck or navigate to invalid pages.
// ============================================================

describe('Pagination', () => {
  it('renders page buttons for all pages', () => {
    const handleChange = vi.fn();
    render(<Pagination currentPage={1} totalPages={3} onPageChange={handleChange} />);
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('highlights the current page button', () => {
    render(<Pagination currentPage={2} totalPages={3} onPageChange={() => {}} />);
    const page2Button = screen.getByText('2');
    expect(page2Button.className).toContain('bg-primary-600');
  });

  it('calls onPageChange with correct page number on click', () => {
    const handleChange = vi.fn();
    render(<Pagination currentPage={1} totalPages={3} onPageChange={handleChange} />);
    fireEvent.click(screen.getByText('2'));
    expect(handleChange).toHaveBeenCalledWith(2);
  });

  it('Prev button is disabled on first page', () => {
    render(<Pagination currentPage={1} totalPages={3} onPageChange={() => {}} />);
    const prevButton = screen.getByText('← Prev');
    expect(prevButton).toBeDisabled();
  });

  it('Next button is disabled on last page', () => {
    render(<Pagination currentPage={3} totalPages={3} onPageChange={() => {}} />);
    const nextButton = screen.getByText('Next →');
    expect(nextButton).toBeDisabled();
  });

  it('Next button calls onPageChange(currentPage + 1)', () => {
    const handleChange = vi.fn();
    render(<Pagination currentPage={1} totalPages={3} onPageChange={handleChange} />);
    fireEvent.click(screen.getByText('Next →'));
    expect(handleChange).toHaveBeenCalledWith(2);
  });
});

// ============================================================
// CategoryChip
// MOTIVE: Used in Browse page for filtering. Active chip must
// be visually distinct (highlighted) and clickable chips must
// fire their handlers.
// ============================================================

describe('CategoryChip', () => {
  const cat = { name: 'Database', icon: '🗄️' };

  it('renders category name and icon', () => {
    render(<CategoryChip category={cat} isActive={false} onClick={() => {}} />);
    expect(screen.getByText('Database')).toBeInTheDocument();
    expect(screen.getByText('🗄️')).toBeInTheDocument();
  });

  it('applies active styling when isActive is true', () => {
    render(<CategoryChip category={cat} isActive={true} onClick={() => {}} />);
    const chip = screen.getByText('Database').closest('button');
    expect(chip.className).toContain('bg-primary-600');
  });

  it('calls onClick when clicked', () => {
    const handleClick = vi.fn();
    render(<CategoryChip category={cat} isActive={false} onClick={handleClick} />);
    fireEvent.click(screen.getByText('Database'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
