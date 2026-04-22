# 📦 SCCS — Software Component Cataloguing System

> **A centralized platform for storing, organizing, searching, and tracking reusable code components.**  
> Inspired by GitHub/GitLab, but focused on component-level reusability.

---

## 🏗️ Current Development Status

### Overall Progress: **Phase 1 — Frontend Complete, Backend Pseudocode Ready**

| Area | Status | Completion |
|------|--------|------------|
| Frontend UI | ✅ Complete | 100% |
| Mock Data Layer | ✅ Complete | 100% |
| Backend Pseudocode | ✅ Complete | 100% |
| Database Schema (Prisma) | ✅ Designed | 100% |
| API Route Documentation | ✅ Complete | 100% |
| Backend Implementation | ⬜ Not Started | 0% |
| Database Setup | ⬜ Not Started | 0% |
| Authentication (Live) | ⬜ Not Started | 0% |
| Deployment | ⬜ Not Started | 0% |
| Testing | ⬜ Not Started | 0% |

---

## ✅ What's Built (Phase 1)

### Frontend — 11 Pages, Fully Interactive

| Page | Route | Features |
|------|-------|----------|
| Landing | `/` | Hero, features, categories, trending, CTA |
| Login | `/login` | Email/password, social buttons, validation |
| Sign Up | `/signup` | Registration form, terms agreement |
| Dashboard | `/dashboard` | User stats, components, activity feed |
| Browse Catalog | `/browse` | Grid/list view, sidebar filters, sort, language filter |
| Component Detail | `/component/:id` | Code preview (syntax highlighted), stats, version history, download |
| Upload Component | `/upload` | Form with name, description, code editor, tags, category |
| Search Results | `/search` | Keyword search, filters, faceted results |
| Admin Panel | `/admin` | Moderation queue, component table, user management |
| User Profile | `/profile/:id` | Avatar, stats, contributed components |
| Analytics | `/analytics` | Charts (area, pie, bar), trending, top downloads |

### Shared Components
- **Navbar** — Responsive, search bar, user dropdown, mobile menu
- **Footer** — Links, branding, social icons
- **Sidebar** — Category navigation with active state
- **ComponentCard** — Interactive card with stats, tags, hover effects
- **CodePreview** — Syntax highlighted (highlight.js), copy button, language badge
- **UIComponents** — TagBadge, CategoryChip, StatsCard, VersionTimeline, Modal, Pagination

### Design System
- Dark theme with violet/cyan/amber accent palette
- Glassmorphism effects (`.glass`, `.glass-strong`)
- Gradient text effects
- Custom animations (fade-in, slide-up, scale-in, glow, shimmer)
- Responsive at all breakpoints
- Custom scrollbar, selection colors
- Inter font (Google Fonts), JetBrains Mono for code

### Backend Pseudocode — 7 Files

| File | Contents |
|------|----------|
| `server.pseudo.js` | Express app setup, middleware, route mounting, env config |
| `auth.pseudo.js` | Signup, login, logout, JWT tokens, refresh rotation, RBAC middleware |
| `components.pseudo.js` | Full CRUD, version management, download tracking |
| `search.pseudo.js` | Full-text search, filters, facets, autocomplete, performance notes |
| `admin.pseudo.js` | Moderation queue, approve/reject, user management, platform stats |
| `analytics.pseudo.js` | Usage logging, trending algorithm, monthly activity, breakdowns |
| `prisma-schema.pseudo` | Complete Prisma schema matching ER diagram, seed data |
| `api-routes.pseudo.md` | Full REST API documentation with all 25+ endpoints |

---

## 🗺️ Future Roadmap

### Phase 2 — Backend Implementation
- [ ] Set up Node.js + Express project
- [ ] Configure PostgreSQL database
- [ ] Implement Prisma schema and migrations
- [ ] Build auth endpoints (signup, login, JWT)
- [ ] Build component CRUD endpoints
- [ ] Build search API with PostgreSQL full-text search
- [ ] Implement admin moderation endpoints
- [ ] Add analytics tracking

### Phase 3 — Integration
- [ ] Connect frontend to live backend API
- [ ] Replace mock data with API calls
- [ ] Implement real authentication state management
- [ ] Add error handling and loading states
- [ ] Set up axios/fetch service layer

### Phase 4 — Advanced Features
- [ ] File upload for component code (multi-file support)
- [ ] Real-time notifications (WebSocket)
- [ ] Component dependencies/relationships
- [ ] Code diff viewer for version comparison
- [ ] User favorites and collections
- [ ] Comment/review system on components
- [ ] Component forking and pull requests
- [ ] Export components as npm packages

### Phase 5 — DevOps & Production
- [ ] Docker containerization (frontend + backend + DB)
- [ ] CI/CD pipeline (GitHub Actions)
- [ ] Deploy frontend to Vercel
- [ ] Deploy backend to Render/Railway
- [ ] Set up PostgreSQL on managed service (Supabase/Neon)
- [ ] Configure daily automated database backups
- [ ] SSL/HTTPS configuration
- [ ] Monitoring and alerting (uptime, errors)

### Phase 6 — Scale & Optimize
- [ ] Redis caching for search results and popular components
- [ ] CDN for static assets
- [ ] Elasticsearch/Meilisearch for advanced search
- [ ] Horizontal scaling with load balancing
- [ ] Rate limiting per user tier
- [ ] Performance profiling and optimization
- [ ] Accessibility audit (WCAG 2.1 AA)

---

## 🛠️ Technology Stack

| Layer | Technology | Status |
|-------|-----------|--------|
| Frontend | React.js + Vite | ✅ Implemented |
| Styling | Tailwind CSS v3 | ✅ Implemented |
| Routing | React Router v6 | ✅ Implemented |
| Charts | Recharts | ✅ Implemented |
| Icons | Lucide React | ✅ Implemented |
| Code Highlighting | highlight.js | ✅ Implemented |
| Backend | Node.js + Express | 📝 Pseudocode |
| Database | PostgreSQL + Prisma | 📝 Schema designed |
| Auth | JWT + bcrypt | 📝 Pseudocode |
| Containerization | Docker | ⬜ Planned |
| CI/CD | GitHub Actions | ⬜ Planned |
| Hosting | Vercel + Render | ⬜ Planned |

---

## 🏛️ Architecture

```
┌─────────────────────────────────────────────────────┐
│                   Client (Browser)                   │
│  React + Vite + Tailwind + React Router              │
│  ┌──────┐ ┌───────┐ ┌────────┐ ┌─────────┐         │
│  │Pages │ │Comps  │ │Charts  │ │CodeView │         │
│  └──────┘ └───────┘ └────────┘ └─────────┘         │
└────────────────────┬────────────────────────────────┘
                     │ REST API (JSON)
                     ▼
┌─────────────────────────────────────────────────────┐
│              API Server (Node/Express)               │
│  ┌──────┐ ┌──────┐ ┌────────┐ ┌───────┐ ┌───────┐ │
│  │Auth  │ │CRUD  │ │Search  │ │Admin  │ │Stats  │ │
│  └──────┘ └──────┘ └────────┘ └───────┘ └───────┘ │
│       JWT │  Prisma ORM  │  RBAC Middleware          │
└────────────────────┬────────────────────────────────┘
                     │ SQL
                     ▼
┌─────────────────────────────────────────────────────┐
│              PostgreSQL Database                     │
│  ┌──────┐ ┌─────────┐ ┌────┐ ┌───┐ ┌──────────┐   │
│  │Users │ │Components│ │Tags│ │Cat│ │UsageLogs │   │
│  └──────┘ └─────────┘ └────┘ └───┘ └──────────┘   │
└─────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
Software/
├── index.html                    # Entry HTML with SEO meta
├── package.json                  # Dependencies
├── tailwind.config.js            # Tailwind design system config
├── postcss.config.js             # PostCSS config
├── vite.config.js                # Vite config
├── src/
│   ├── main.jsx                  # React entry point
│   ├── App.jsx                   # Router + layout
│   ├── index.css                 # Global styles + Tailwind
│   ├── components/               # Shared UI components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Sidebar.jsx
│   │   ├── ComponentCard.jsx
│   │   ├── CodePreview.jsx
│   │   └── UIComponents.jsx      # TagBadge, Modal, etc.
│   ├── pages/                    # Route pages
│   │   ├── Landing.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Browse.jsx
│   │   ├── ComponentDetail.jsx
│   │   ├── UploadComponent.jsx
│   │   ├── SearchResults.jsx
│   │   ├── AdminPanel.jsx
│   │   ├── UserProfile.jsx
│   │   └── Analytics.jsx
│   └── data/
│       └── mockData.js           # Mock data + helpers
├── backend-pseudocode/           # Backend design (not runnable)
│   ├── server.pseudo.js
│   ├── auth.pseudo.js
│   ├── components.pseudo.js
│   ├── search.pseudo.js
│   ├── admin.pseudo.js
│   ├── analytics.pseudo.js
│   ├── prisma-schema.pseudo
│   └── api-routes.pseudo.md
└── PROJECT_STATUS.md             # This file
```

---

## 📝 Database Schema (ER Diagram)

```
USER ──1:N──> COMPONENT ──N:1──> CATEGORY
                  │
                  ├──N:M──> TAG (via COMPONENT_TAG)
                  │
                  └──1:N──> USAGE_LOG <──N:1── USER
```

**Tables:** USER, COMPONENT, CATEGORY, TAG, COMPONENT_TAG (junction), USAGE_LOG, VERSION_HISTORY

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open in browser
http://localhost:5173
```

---

*Last Updated: April 22, 2026*  
*Status: Phase 1 Complete — Frontend + Pseudocode*
