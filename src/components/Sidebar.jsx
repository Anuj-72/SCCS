import { Link } from 'react-router-dom';
import { categories } from '../data/mockData';

export default function Sidebar({ activeCategory, onCategoryChange }) {
  return (
    <aside className="w-full lg:w-64 flex-shrink-0">
      <div className="sticky top-24">
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-3">Categories</h3>
        <nav className="space-y-1">
          <button
            onClick={() => onCategoryChange && onCategoryChange(null)}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-all ${
              !activeCategory ? 'bg-primary-600/20 text-primary-300 border border-primary-500/30' : 'text-slate-400 hover:text-slate-200 hover:bg-surface'
            }`}
          >
            <span className="text-base">📦</span>
            <span>All Components</span>
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange && onCategoryChange(cat.id)}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-all ${
                activeCategory === cat.id ? 'bg-primary-600/20 text-primary-300 border border-primary-500/30' : 'text-slate-400 hover:text-slate-200 hover:bg-surface'
              }`}
            >
              <span className="text-base">{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
}
