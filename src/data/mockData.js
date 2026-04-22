export const categories = [
  { id: 1, name: 'Authentication', description: 'Login, signup, OAuth, JWT components', icon: '🔐', color: 'from-violet-500 to-purple-600' },
  { id: 2, name: 'UI Components', description: 'Navbars, modals, cards, buttons', icon: '🎨', color: 'from-cyan-500 to-blue-600' },
  { id: 3, name: 'Database', description: 'Pooling, ORM configs, migrations', icon: '🗄️', color: 'from-emerald-500 to-green-600' },
  { id: 4, name: 'API', description: 'REST endpoints, middleware, handlers', icon: '🔌', color: 'from-orange-500 to-red-500' },
  { id: 5, name: 'Utilities', description: 'Helpers, formatters, validators', icon: '🛠️', color: 'from-amber-500 to-yellow-600' },
  { id: 6, name: 'DevOps', description: 'Docker, CI/CD, deployment configs', icon: '⚙️', color: 'from-pink-500 to-rose-600' },
];

export const tags = [
  { id: 1, name: 'react' }, { id: 2, name: 'node' }, { id: 3, name: 'express' },
  { id: 4, name: 'jwt' }, { id: 5, name: 'tailwind' }, { id: 6, name: 'postgres' },
  { id: 7, name: 'mongodb' }, { id: 8, name: 'docker' }, { id: 9, name: 'typescript' },
  { id: 10, name: 'python' }, { id: 11, name: 'middleware' }, { id: 12, name: 'hooks' },
  { id: 13, name: 'rest-api' }, { id: 14, name: 'auth' }, { id: 15, name: 'css' },
  { id: 16, name: 'responsive' }, { id: 17, name: 'animation' }, { id: 18, name: 'form' },
];

export const users = [
  { id: 1, name: 'Anuj Kumar', email: 'anuj@sccs.dev', role: 'admin', avatar: 'AK', created_at: '2025-01-15', components_count: 12, downloads: 4520 },
  { id: 2, name: 'Priya Sharma', email: 'priya@sccs.dev', role: 'user', avatar: 'PS', created_at: '2025-02-20', components_count: 8, downloads: 2310 },
  { id: 3, name: 'Rahul Singh', email: 'rahul@sccs.dev', role: 'user', avatar: 'RS', created_at: '2025-03-10', components_count: 5, downloads: 1890 },
  { id: 4, name: 'Sneha Patel', email: 'sneha@sccs.dev', role: 'user', avatar: 'SP', created_at: '2025-04-05', components_count: 15, downloads: 6200 },
  { id: 5, name: 'Dev Moderator', email: 'mod@sccs.dev', role: 'admin', avatar: 'DM', created_at: '2025-01-01', components_count: 3, downloads: 890 },
];

export const components = [
  {
    id: 1, name: 'JWT Auth Middleware', description: 'Production-ready JWT authentication middleware for Express.js with refresh token rotation, role-based access control, and rate limiting.',
    version: '2.1.0', language: 'JavaScript', user_id: 1, category_id: 1,
    tags: ['jwt', 'express', 'middleware', 'auth'],
    views: 3420, downloads: 1256, stars: 89, created_at: '2025-06-15', updated_at: '2026-03-20',
    versions: [
      { version: '2.1.0', date: '2026-03-20', changes: 'Added refresh token rotation' },
      { version: '2.0.0', date: '2025-12-10', changes: 'RBAC support, breaking changes' },
      { version: '1.0.0', date: '2025-06-15', changes: 'Initial release' },
    ],
    code: `const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');

const authMiddleware = (roles = []) => {
  return async (req, res, next) => {
    try {
      const token = req.headers.authorization?.split(' ')[1];
      if (!token) return res.status(401).json({ error: 'No token provided' });

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;

      if (roles.length && !roles.includes(decoded.role)) {
        return res.status(403).json({ error: 'Insufficient permissions' });
      }
      next();
    } catch (err) {
      return res.status(401).json({ error: 'Invalid token' });
    }
  };
};

module.exports = { authMiddleware };`,
  },
  {
    id: 2, name: 'Responsive Navbar', description: 'Fully responsive navigation bar with mobile hamburger menu, dropdown support, dark mode toggle, and smooth animations. Built with React and Tailwind CSS.',
    version: '1.3.0', language: 'React', user_id: 4, category_id: 2,
    tags: ['react', 'tailwind', 'responsive', 'css'],
    views: 5210, downloads: 2340, stars: 156, created_at: '2025-04-20', updated_at: '2026-02-14',
    versions: [
      { version: '1.3.0', date: '2026-02-14', changes: 'Dark mode toggle added' },
      { version: '1.2.0', date: '2025-10-05', changes: 'Dropdown menu support' },
      { version: '1.0.0', date: '2025-04-20', changes: 'Initial release' },
    ],
    code: `import { useState } from 'react';

export default function Navbar({ links, logo }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-slate-900 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <div className="font-bold text-xl">{logo}</div>
        <div className="hidden md:flex space-x-8">
          {links.map(link => (
            <a key={link.href} href={link.href}
               className="text-slate-300 hover:text-white transition">
              {link.label}
            </a>
          ))}
        </div>
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
          <span className="text-white text-2xl">☰</span>
        </button>
      </div>
    </nav>
  );
}`,
  },
  {
    id: 3, name: 'PostgreSQL Connection Pool', description: 'Optimized PostgreSQL connection pooling with automatic retry, health checks, and graceful shutdown. Uses node-postgres with configurable pool size.',
    version: '1.5.0', language: 'JavaScript', user_id: 2, category_id: 3,
    tags: ['postgres', 'node', 'middleware'],
    views: 2890, downloads: 1123, stars: 67, created_at: '2025-05-10', updated_at: '2026-01-30',
    versions: [
      { version: '1.5.0', date: '2026-01-30', changes: 'Health check endpoint' },
      { version: '1.0.0', date: '2025-05-10', changes: 'Initial release' },
    ],
    code: `const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

pool.on('error', (err) => {
  console.error('Unexpected pool error', err);
  process.exit(-1);
});

module.exports = { pool, query: (text, params) => pool.query(text, params) };`,
  },
  {
    id: 4, name: 'REST API Error Handler', description: 'Centralized error handling middleware for Express REST APIs. Includes custom error classes, validation error formatting, and structured JSON responses.',
    version: '1.2.0', language: 'JavaScript', user_id: 3, category_id: 4,
    tags: ['express', 'rest-api', 'middleware', 'node'],
    views: 1950, downloads: 834, stars: 45, created_at: '2025-07-22', updated_at: '2026-04-01',
    versions: [
      { version: '1.2.0', date: '2026-04-01', changes: 'Validation error formatting' },
      { version: '1.0.0', date: '2025-07-22', changes: 'Initial release' },
    ],
    code: `class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
  }
}

const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    status: 'error',
    message: err.isOperational ? err.message : 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = { AppError, errorHandler };`,
  },
  {
    id: 5, name: 'Login Modal Component', description: 'Beautiful glassmorphism login modal with email/password fields, social login buttons, remember me, and form validation. React + Tailwind.',
    version: '2.0.0', language: 'React', user_id: 4, category_id: 1,
    tags: ['react', 'tailwind', 'auth', 'form', 'css'],
    views: 4100, downloads: 1890, stars: 120, created_at: '2025-03-15', updated_at: '2026-03-05',
    versions: [
      { version: '2.0.0', date: '2026-03-05', changes: 'Social login, glassmorphism redesign' },
      { version: '1.0.0', date: '2025-03-15', changes: 'Initial release' },
    ],
    code: `import { useState } from 'react';

export default function LoginModal({ onClose, onSubmit }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ email, password });
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-700 rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6">Sign In</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="email" placeholder="Email" value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg" />
          <input type="password" placeholder="Password" value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg" />
          <button type="submit" className="w-full py-3 bg-violet-600 rounded-lg font-medium">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}`,
  },
  {
    id: 6, name: 'Date Formatter Utility', description: 'Comprehensive date formatting utility with relative time, locale support, and timezone handling. Zero dependencies.',
    version: '1.1.0', language: 'JavaScript', user_id: 2, category_id: 5,
    tags: ['node', 'typescript'],
    views: 1200, downloads: 560, stars: 28, created_at: '2025-08-10', updated_at: '2025-12-20',
    versions: [
      { version: '1.1.0', date: '2025-12-20', changes: 'Timezone support' },
      { version: '1.0.0', date: '2025-08-10', changes: 'Initial release' },
    ],
    code: `function formatRelativeTime(date) {
  const now = new Date();
  const diff = now - new Date(date);
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 30) return new Date(date).toLocaleDateString();
  if (days > 0) return days + 'd ago';
  if (hours > 0) return hours + 'h ago';
  if (minutes > 0) return minutes + 'm ago';
  return 'just now';
}

module.exports = { formatRelativeTime };`,
  },
  {
    id: 7, name: 'Docker Compose MERN Stack', description: 'Production-ready Docker Compose configuration for MERN stack with Nginx reverse proxy, MongoDB replica set, and Redis caching.',
    version: '1.0.0', language: 'YAML', user_id: 1, category_id: 6,
    tags: ['docker', 'mongodb', 'node', 'react'],
    views: 3200, downloads: 1450, stars: 95, created_at: '2025-09-01', updated_at: '2025-09-01',
    versions: [
      { version: '1.0.0', date: '2025-09-01', changes: 'Initial release' },
    ],
    code: `version: '3.8'
services:
  frontend:
    build: ./client
    ports: ["3000:3000"]
    depends_on: [backend]

  backend:
    build: ./server
    ports: ["5000:5000"]
    environment:
      - MONGO_URI=mongodb://mongo:27017/app
      - REDIS_URL=redis://redis:6379
    depends_on: [mongo, redis]

  mongo:
    image: mongo:7
    volumes: [mongo-data:/data/db]
    ports: ["27017:27017"]

  redis:
    image: redis:alpine
    ports: ["6379:6379"]

volumes:
  mongo-data:`,
  },
  {
    id: 8, name: 'Form Validation Hook', description: 'Custom React hook for form validation with support for required fields, email, min/max length, regex patterns, and real-time error messages.',
    version: '1.4.0', language: 'React', user_id: 3, category_id: 5,
    tags: ['react', 'hooks', 'form', 'typescript'],
    views: 2750, downloads: 1100, stars: 72, created_at: '2025-05-28', updated_at: '2026-02-28',
    versions: [
      { version: '1.4.0', date: '2026-02-28', changes: 'TypeScript types, async validation' },
      { version: '1.0.0', date: '2025-05-28', changes: 'Initial release' },
    ],
    code: `import { useState, useCallback } from 'react';

export function useFormValidation(initialValues, validationRules) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validate = useCallback((name, value) => {
    const rules = validationRules[name];
    if (!rules) return '';
    if (rules.required && !value) return name + ' is required';
    if (rules.minLength && value.length < rules.minLength)
      return 'Min ' + rules.minLength + ' characters';
    if (rules.pattern && !rules.pattern.test(value))
      return rules.message || 'Invalid format';
    return '';
  }, [validationRules]);

  const handleChange = (name) => (e) => {
    const value = e.target.value;
    setValues(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: validate(name, value) }));
  };

  return { values, errors, touched, handleChange, setTouched };
}`,
  },
  {
    id: 9, name: 'MongoDB Aggregation Pipeline', description: 'Reusable MongoDB aggregation pipeline builder for analytics dashboards. Includes grouping, filtering, sorting, and pagination stages.',
    version: '1.0.0', language: 'JavaScript', user_id: 2, category_id: 3,
    tags: ['mongodb', 'node', 'rest-api'],
    views: 1680, downloads: 720, stars: 38, created_at: '2025-11-15', updated_at: '2025-11-15',
    versions: [
      { version: '1.0.0', date: '2025-11-15', changes: 'Initial release' },
    ],
    code: `class AggregationBuilder {
  constructor() { this.pipeline = []; }

  match(filter) { this.pipeline.push({ $match: filter }); return this; }
  group(config) { this.pipeline.push({ $group: config }); return this; }
  sort(config) { this.pipeline.push({ $sort: config }); return this; }
  limit(n) { this.pipeline.push({ $limit: n }); return this; }
  skip(n) { this.pipeline.push({ $skip: n }); return this; }

  paginate(page = 1, perPage = 10) {
    return this.skip((page - 1) * perPage).limit(perPage);
  }

  build() { return this.pipeline; }
}

module.exports = { AggregationBuilder };`,
  },
  {
    id: 10, name: 'Animated Card Grid', description: 'Staggered animation card grid layout with hover effects, skeleton loading states, and responsive breakpoints. Pure CSS + React.',
    version: '1.2.0', language: 'React', user_id: 4, category_id: 2,
    tags: ['react', 'css', 'animation', 'responsive'],
    views: 3900, downloads: 1650, stars: 110, created_at: '2025-06-30', updated_at: '2026-01-15',
    versions: [
      { version: '1.2.0', date: '2026-01-15', changes: 'Skeleton loading states' },
      { version: '1.0.0', date: '2025-06-30', changes: 'Initial release' },
    ],
    code: `import { useState, useEffect } from 'react';

export function AnimatedCardGrid({ items, renderCard }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setVisible(true); }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item, i) => (
        <div key={item.id}
          style={{ animationDelay: i * 100 + 'ms' }}
          className={\`transform transition-all duration-500
            \${visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}\`}>
          {renderCard(item)}
        </div>
      ))}
    </div>
  );
}`,
  },
  {
    id: 11, name: 'OAuth2 Google Login', description: 'Complete Google OAuth2 login flow for Express.js with Passport.js integration, session management, and user profile extraction.',
    version: '1.1.0', language: 'JavaScript', user_id: 1, category_id: 1,
    tags: ['node', 'express', 'auth'],
    views: 2100, downloads: 920, stars: 55, created_at: '2025-10-12', updated_at: '2026-02-01',
    versions: [
      { version: '1.1.0', date: '2026-02-01', changes: 'Session persistence fix' },
      { version: '1.0.0', date: '2025-10-12', changes: 'Initial release' },
    ],
    code: `const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: '/auth/google/callback',
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      let user = await User.findOne({ googleId: profile.id });
      if (!user) {
        user = await User.create({
          googleId: profile.id,
          name: profile.displayName,
          email: profile.emails[0].value,
        });
      }
      return done(null, user);
    } catch (err) {
      return done(err, null);
    }
  }
));`,
  },
  {
    id: 12, name: 'Tailwind Toast Notifications', description: 'Lightweight toast notification system with auto-dismiss, stacking, icons, and 4 severity levels. Zero dependency React component.',
    version: '1.0.0', language: 'React', user_id: 3, category_id: 2,
    tags: ['react', 'tailwind', 'css', 'animation'],
    views: 2600, downloads: 1100, stars: 82, created_at: '2025-08-25', updated_at: '2025-08-25',
    versions: [
      { version: '1.0.0', date: '2025-08-25', changes: 'Initial release' },
    ],
    code: `import { useState, useEffect } from 'react';

const TYPES = {
  success: 'bg-emerald-500/20 border-emerald-500 text-emerald-300',
  error: 'bg-red-500/20 border-red-500 text-red-300',
  warning: 'bg-amber-500/20 border-amber-500 text-amber-300',
  info: 'bg-blue-500/20 border-blue-500 text-blue-300',
};

export function Toast({ message, type = 'info', duration = 3000, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div className={\`px-4 py-3 rounded-lg border \${TYPES[type]}
      animate-slide-in backdrop-blur-sm\`}>
      {message}
    </div>
  );
}`,
  },
];

export const languages = ['JavaScript', 'React', 'Python', 'TypeScript', 'YAML', 'Go', 'Rust', 'Java'];

export const stats = {
  totalComponents: 12,
  totalUsers: 5,
  totalDownloads: 14943,
  totalViews: 35020,
  categoryCounts: { Authentication: 3, 'UI Components': 3, Database: 2, API: 1, Utilities: 2, DevOps: 1 },
  topLanguages: [
    { name: 'JavaScript', count: 6 }, { name: 'React', count: 4 },
    { name: 'YAML', count: 1 }, { name: 'Python', count: 0 },
  ],
  monthlyActivity: [
    { month: 'Oct', uploads: 3, downloads: 980 },
    { month: 'Nov', uploads: 2, downloads: 1200 },
    { month: 'Dec', uploads: 4, downloads: 1540 },
    { month: 'Jan', uploads: 3, downloads: 1780 },
    { month: 'Feb', uploads: 5, downloads: 2100 },
    { month: 'Mar', uploads: 2, downloads: 2450 },
  ],
  recentActivity: [
    { user: 'Anuj Kumar', action: 'uploaded', component: 'JWT Auth Middleware v2.1.0', time: '2h ago' },
    { user: 'Sneha Patel', action: 'downloaded', component: 'Responsive Navbar', time: '4h ago' },
    { user: 'Priya Sharma', action: 'updated', component: 'PostgreSQL Connection Pool', time: '1d ago' },
    { user: 'Rahul Singh', action: 'uploaded', component: 'Form Validation Hook v1.4', time: '2d ago' },
    { user: 'Anuj Kumar', action: 'approved', component: 'Toast Notifications', time: '3d ago' },
  ],
};

export function getComponentById(id) { return components.find(c => c.id === parseInt(id)); }
export function getComponentsByCategory(catId) { return components.filter(c => c.category_id === catId); }
export function getUserById(id) { return users.find(u => u.id === parseInt(id)); }
export function getCategoryById(id) { return categories.find(c => c.id === parseInt(id)); }
export function searchComponents(query, filters = {}) {
  let results = [...components];
  if (query) {
    const q = query.toLowerCase();
    results = results.filter(c =>
      c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q) ||
      c.tags.some(t => t.toLowerCase().includes(q))
    );
  }
  if (filters.language) results = results.filter(c => c.language === filters.language);
  if (filters.category) results = results.filter(c => c.category_id === parseInt(filters.category));
  if (filters.tag) results = results.filter(c => c.tags.includes(filters.tag));
  if (filters.sort === 'stars') results.sort((a, b) => b.stars - a.stars);
  else if (filters.sort === 'downloads') results.sort((a, b) => b.downloads - a.downloads);
  else if (filters.sort === 'recent') results.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
  else results.sort((a, b) => b.views - a.views);
  return results;
}
