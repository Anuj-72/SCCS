# SCCS — REST API Route Documentation

## Base URL
```
https://api.sccs.dev/api  (production)
http://localhost:5000/api  (development)
```

## Authentication
All protected routes require: `Authorization: Bearer <access_token>`

---

## Auth Routes

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/signup` | ❌ | Register new user |
| POST | `/auth/login` | ❌ | Login, returns JWT |
| POST | `/auth/logout` | ✅ | Clear refresh token |
| POST | `/auth/refresh` | 🍪 | Refresh access token (uses httpOnly cookie) |
| GET | `/auth/me` | ✅ | Get current user profile |

---

## Component Routes

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/components` | ❌ | List all (approved) components with pagination |
| GET | `/components/:id` | ❌ | Get single component (increments views) |
| POST | `/components` | ✅ | Create new component (status: pending) |
| PUT | `/components/:id` | ✅ | Update component (owner/admin) |
| DELETE | `/components/:id` | ✅ | Delete component (owner/admin) |
| POST | `/components/:id/download` | ❌ | Download component code |
| POST | `/components/:id/star` | ✅ | Toggle star on component |

### Query Parameters for GET /components
| Param | Type | Default | Description |
|-------|------|---------|-------------|
| page | int | 1 | Page number |
| limit | int | 12 | Items per page |
| sort | string | views | Sort: views, stars, downloads, recent |
| language | string | - | Filter by language |
| category | int | - | Filter by category ID |

---

## Search Routes

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/search` | ❌ | Full-text search with filters |
| GET | `/search/autocomplete` | ❌ | Autocomplete suggestions (top 5) |

### Query Parameters for GET /search
| Param | Type | Description |
|-------|------|-------------|
| q | string | Search query (searches name, description, tags) |
| language | string | Filter by language |
| category | int | Filter by category ID |
| tag | string | Filter by tag name |
| sort | string | relevance, stars, downloads, recent, name |
| page | int | Page number |
| limit | int | Items per page |

---

## Category Routes

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/categories` | ❌ | List all categories |
| GET | `/categories/:id` | ❌ | Get category with component count |

---

## Analytics Routes

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/analytics/overview` | ❌ | Platform-wide stats |
| GET | `/analytics/trending` | ❌ | Trending components |
| GET | `/analytics/monthly` | ✅🔒 | Monthly activity (admin) |
| GET | `/analytics/categories` | ❌ | Category breakdown |
| GET | `/analytics/languages` | ❌ | Language distribution |

---

## Admin Routes (Admin Only)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/admin/pending` | ✅🔒 | Get pending components |
| PUT | `/admin/components/:id/approve` | ✅🔒 | Approve component |
| PUT | `/admin/components/:id/reject` | ✅🔒 | Reject component (with reason) |
| GET | `/admin/users` | ✅🔒 | List all users |
| PUT | `/admin/users/:id/role` | ✅🔒 | Update user role |
| GET | `/admin/stats` | ✅🔒 | Platform dashboard stats |

---

## Response Format

### Success
```json
{
  "data": { ... },
  "pagination": { "page": 1, "limit": 12, "total": 42, "totalPages": 4 }
}
```

### Error
```json
{
  "status": "error",
  "message": "Human-readable error message",
  "code": "VALIDATION_ERROR"
}
```

## Status Codes
| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request / Validation Error |
| 401 | Unauthorized (no/invalid token) |
| 403 | Forbidden (insufficient role) |
| 404 | Not Found |
| 409 | Conflict (duplicate) |
| 429 | Rate Limited |
| 500 | Internal Server Error |
