// ============================================================
// TEST SCRIPT 1: Mock Data Layer — Unit Tests
// ============================================================
//
// MOTIVE:
// The mock data layer (mockData.js) is the SINGLE SOURCE OF TRUTH
// for the entire frontend. Every page — Browse, Dashboard, Search,
// Component Detail, Analytics — pulls data from these exports.
//
// If the data structure breaks (missing fields, wrong types, broken
// helper functions), the ENTIRE app collapses. These tests act as a
// safety net to guarantee:
//
//   1. Data integrity — every entity has all required fields
//   2. Referential integrity — foreign keys actually point to
//      existing records (e.g. component.category_id → valid category)
//   3. Helper correctness — search, filter, and lookup functions
//      return accurate results
//   4. Edge cases — empty queries, non-existent IDs, boundary values
//
// This is the first test file because if data is broken, nothing works.
// ============================================================

import { describe, it, expect } from 'vitest';
import {
  categories,
  tags,
  users,
  components,
  languages,
  stats,
  getComponentById,
  getComponentsByCategory,
  getUserById,
  getCategoryById,
  searchComponents,
} from '../data/mockData';

// ============================================================
// 1. DATA STRUCTURE INTEGRITY
// ============================================================
// MOTIVE: Verify every entity has the correct shape. If a developer
// adds a new component but forgets a field (e.g. 'tags'), the
// ComponentCard component will crash with "cannot read property
// 'map' of undefined". These tests catch that instantly.
// ============================================================

describe('Data Structure Integrity', () => {
  it('every category has required fields: id, name, description, icon, color', () => {
    categories.forEach((cat) => {
      expect(cat).toHaveProperty('id');
      expect(cat).toHaveProperty('name');
      expect(cat).toHaveProperty('description');
      expect(cat).toHaveProperty('icon');
      expect(cat).toHaveProperty('color');
      expect(typeof cat.id).toBe('number');
      expect(typeof cat.name).toBe('string');
      expect(cat.name.length).toBeGreaterThan(0);
    });
  });

  it('every tag has required fields: id, name', () => {
    tags.forEach((tag) => {
      expect(tag).toHaveProperty('id');
      expect(tag).toHaveProperty('name');
      expect(typeof tag.name).toBe('string');
      expect(tag.name.length).toBeGreaterThan(0);
    });
  });

  it('every user has required fields: id, name, email, role, avatar', () => {
    users.forEach((user) => {
      expect(user).toHaveProperty('id');
      expect(user).toHaveProperty('name');
      expect(user).toHaveProperty('email');
      expect(user).toHaveProperty('role');
      expect(user).toHaveProperty('avatar');
      expect(user).toHaveProperty('created_at');
      expect(user).toHaveProperty('components_count');
      expect(user).toHaveProperty('downloads');
    });
  });

  it('every component has all required fields', () => {
    const requiredFields = [
      'id', 'name', 'description', 'version', 'language',
      'user_id', 'category_id', 'tags', 'views', 'downloads',
      'stars', 'created_at', 'updated_at', 'versions', 'code',
    ];
    components.forEach((comp) => {
      requiredFields.forEach((field) => {
        expect(comp).toHaveProperty(field);
      });
      // Tags must be an array (ComponentCard calls .map on it)
      expect(Array.isArray(comp.tags)).toBe(true);
      // Versions must be an array (VersionTimeline maps over it)
      expect(Array.isArray(comp.versions)).toBe(true);
      // Code must be a non-empty string (CodePreview renders it)
      expect(typeof comp.code).toBe('string');
      expect(comp.code.length).toBeGreaterThan(0);
    });
  });

  it('component versions have required fields: version, date, changes', () => {
    components.forEach((comp) => {
      comp.versions.forEach((v) => {
        expect(v).toHaveProperty('version');
        expect(v).toHaveProperty('date');
        expect(v).toHaveProperty('changes');
      });
    });
  });
});

// ============================================================
// 2. REFERENTIAL INTEGRITY
// ============================================================
// MOTIVE: Components reference users (user_id) and categories
// (category_id). If a component points to a non-existent user,
// the Dashboard or Profile page will show "undefined" or crash.
// These tests enforce that all foreign keys are valid.
// ============================================================

describe('Referential Integrity', () => {
  it('every component.user_id points to an existing user', () => {
    const userIds = new Set(users.map((u) => u.id));
    components.forEach((comp) => {
      expect(userIds.has(comp.user_id)).toBe(true);
    });
  });

  it('every component.category_id points to an existing category', () => {
    const catIds = new Set(categories.map((c) => c.id));
    components.forEach((comp) => {
      expect(catIds.has(comp.category_id)).toBe(true);
    });
  });

  it('all component tags are lowercase strings (for consistent search)', () => {
    components.forEach((comp) => {
      comp.tags.forEach((tag) => {
        expect(typeof tag).toBe('string');
        expect(tag).toBe(tag.toLowerCase());
      });
    });
  });
});

// ============================================================
// 3. UNIQUENESS CONSTRAINTS
// ============================================================
// MOTIVE: Duplicate IDs would cause React key warnings, wrong
// lookups, and broken links. Duplicate emails would allow
// multiple accounts with the same credential. These tests
// enforce uniqueness just like a real database would.
// ============================================================

describe('Uniqueness Constraints', () => {
  it('all category IDs are unique', () => {
    const ids = categories.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('all tag IDs are unique', () => {
    const ids = tags.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('all user IDs are unique', () => {
    const ids = users.map((u) => u.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('all user emails are unique', () => {
    const emails = users.map((u) => u.email);
    expect(new Set(emails).size).toBe(emails.length);
  });

  it('all component IDs are unique', () => {
    const ids = components.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

// ============================================================
// 4. LOOKUP HELPER FUNCTIONS
// ============================================================
// MOTIVE: Pages like ComponentDetail use getComponentById(id).
// If this returns undefined for a valid ID, the user sees a
// "Not Found" page for a component that exists. If it doesn't
// handle bad input gracefully, the app crashes. These tests
// verify correct lookup AND graceful failure.
// ============================================================

describe('Lookup Helpers', () => {
  it('getComponentById returns correct component for valid ID', () => {
    const comp = getComponentById(1);
    expect(comp).toBeDefined();
    expect(comp.id).toBe(1);
    expect(comp.name).toBe('JWT Auth Middleware');
  });

  it('getComponentById returns undefined for non-existent ID', () => {
    expect(getComponentById(9999)).toBeUndefined();
  });

  it('getComponentById handles string IDs (from URL params)', () => {
    // URL params come as strings: useParams() returns { id: "1" }
    const comp = getComponentById('1');
    expect(comp).toBeDefined();
    expect(comp.id).toBe(1);
  });

  it('getUserById returns correct user for valid ID', () => {
    const user = getUserById(1);
    expect(user).toBeDefined();
    expect(user.name).toBe('Anuj Kumar');
    expect(user.role).toBe('admin');
  });

  it('getUserById returns undefined for non-existent ID', () => {
    expect(getUserById(9999)).toBeUndefined();
  });

  it('getCategoryById returns correct category', () => {
    const cat = getCategoryById(2);
    expect(cat).toBeDefined();
    expect(cat.name).toBe('UI Components');
  });

  it('getCategoryById returns undefined for non-existent ID', () => {
    expect(getCategoryById(100)).toBeUndefined();
  });

  it('getComponentsByCategory returns only components in that category', () => {
    const authComponents = getComponentsByCategory(1); // Authentication
    expect(authComponents.length).toBeGreaterThan(0);
    authComponents.forEach((comp) => {
      expect(comp.category_id).toBe(1);
    });
  });

  it('getComponentsByCategory returns empty array for category with no components', () => {
    const result = getComponentsByCategory(9999);
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBe(0);
  });
});

// ============================================================
// 5. SEARCH FUNCTION
// ============================================================
// MOTIVE: The search function powers the Browse page, Search
// Results page, and the global search bar. It must:
//   - Match by name, description, AND tags (not just one)
//   - Be case-insensitive (user types "jwt" or "JWT")
//   - Apply multiple filters simultaneously
//   - Sort results correctly by different criteria
//   - Return ALL components when query is empty
// If any of these fail, users can't find components — the core
// feature of the platform.
// ============================================================

describe('Search Function', () => {
  it('returns all components when query is empty', () => {
    const results = searchComponents('');
    expect(results.length).toBe(components.length);
  });

  it('finds components by name (case-insensitive)', () => {
    const results = searchComponents('jwt');
    expect(results.length).toBeGreaterThan(0);
    expect(results.some((c) => c.name.toLowerCase().includes('jwt'))).toBe(true);
  });

  it('finds components by description keywords', () => {
    const results = searchComponents('glassmorphism');
    expect(results.length).toBeGreaterThan(0);
    expect(results.some((c) => c.description.toLowerCase().includes('glassmorphism'))).toBe(true);
  });

  it('finds components by tag', () => {
    const results = searchComponents('docker');
    expect(results.length).toBeGreaterThan(0);
    expect(results.some((c) => c.tags.includes('docker'))).toBe(true);
  });

  it('returns empty array for gibberish query', () => {
    const results = searchComponents('xyzzy_nonexistent_query_12345');
    expect(results.length).toBe(0);
  });

  it('filters by language correctly', () => {
    const results = searchComponents('', { language: 'React' });
    expect(results.length).toBeGreaterThan(0);
    results.forEach((c) => {
      expect(c.language).toBe('React');
    });
  });

  it('filters by category correctly', () => {
    const results = searchComponents('', { category: '1' }); // Authentication
    expect(results.length).toBeGreaterThan(0);
    results.forEach((c) => {
      expect(c.category_id).toBe(1);
    });
  });

  it('filters by tag correctly', () => {
    const results = searchComponents('', { tag: 'express' });
    expect(results.length).toBeGreaterThan(0);
    results.forEach((c) => {
      expect(c.tags).toContain('express');
    });
  });

  it('sorts by stars descending', () => {
    const results = searchComponents('', { sort: 'stars' });
    for (let i = 1; i < results.length; i++) {
      expect(results[i - 1].stars).toBeGreaterThanOrEqual(results[i].stars);
    }
  });

  it('sorts by downloads descending', () => {
    const results = searchComponents('', { sort: 'downloads' });
    for (let i = 1; i < results.length; i++) {
      expect(results[i - 1].downloads).toBeGreaterThanOrEqual(results[i].downloads);
    }
  });

  it('sorts by recent (updated_at descending)', () => {
    const results = searchComponents('', { sort: 'recent' });
    for (let i = 1; i < results.length; i++) {
      const dateA = new Date(results[i - 1].updated_at);
      const dateB = new Date(results[i].updated_at);
      expect(dateA.getTime()).toBeGreaterThanOrEqual(dateB.getTime());
    }
  });

  it('combines query + language filter simultaneously', () => {
    const results = searchComponents('auth', { language: 'JavaScript' });
    results.forEach((c) => {
      expect(c.language).toBe('JavaScript');
      const matchesQuery =
        c.name.toLowerCase().includes('auth') ||
        c.description.toLowerCase().includes('auth') ||
        c.tags.some((t) => t.includes('auth'));
      expect(matchesQuery).toBe(true);
    });
  });
});

// ============================================================
// 6. STATS OBJECT
// ============================================================
// MOTIVE: The Analytics page and Dashboard render stats.
// If totalDownloads is missing or monthlyActivity has the wrong
// shape, the recharts components will render empty or crash.
// ============================================================

describe('Stats Object', () => {
  it('has all required top-level properties', () => {
    expect(stats).toHaveProperty('totalComponents');
    expect(stats).toHaveProperty('totalUsers');
    expect(stats).toHaveProperty('totalDownloads');
    expect(stats).toHaveProperty('totalViews');
    expect(stats).toHaveProperty('categoryCounts');
    expect(stats).toHaveProperty('topLanguages');
    expect(stats).toHaveProperty('monthlyActivity');
    expect(stats).toHaveProperty('recentActivity');
  });

  it('monthlyActivity entries have month, uploads, downloads', () => {
    stats.monthlyActivity.forEach((entry) => {
      expect(entry).toHaveProperty('month');
      expect(entry).toHaveProperty('uploads');
      expect(entry).toHaveProperty('downloads');
      expect(typeof entry.uploads).toBe('number');
      expect(typeof entry.downloads).toBe('number');
    });
  });

  it('recentActivity entries have user, action, component, time', () => {
    stats.recentActivity.forEach((entry) => {
      expect(entry).toHaveProperty('user');
      expect(entry).toHaveProperty('action');
      expect(entry).toHaveProperty('component');
      expect(entry).toHaveProperty('time');
    });
  });

  it('languages array is populated', () => {
    expect(languages.length).toBeGreaterThan(0);
    languages.forEach((lang) => {
      expect(typeof lang).toBe('string');
    });
  });
});
