import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search as SearchIcon, SlidersHorizontal, X } from 'lucide-react';
import { searchComponents, categories, languages } from '../data/mockData';
import ComponentCard from '../components/ComponentCard';

export default function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState('views');
  const [langFilter, setLangFilter] = useState('');
  const [catFilter, setCatFilter] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filters = { sort: sortBy };
  if (langFilter) filters.language = langFilter;
  if (catFilter) filters.category = catFilter;

  const results = searchComponents(query, filters);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchParams(query ? { q: query } : {});
  };

  const clearFilters = () => {
    setLangFilter('');
    setCatFilter('');
    setSortBy('views');
  };

  const hasActiveFilters = langFilter || catFilter || sortBy !== 'views';

  return (
    <div className="page-container">
      {/* Search Header */}
      <div className="mb-8">
        <form onSubmit={handleSearch} className="max-w-2xl">
          <div className="relative">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input
              type="text" value={query} onChange={e => setQuery(e.target.value)}
              placeholder="Search components by name, description, tags..."
              className="w-full pl-12 pr-4 py-3.5 bg-dark border border-slate-700 rounded-xl text-slate-200 text-lg placeholder:text-slate-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all"
            />
            {query && (
              <button type="button" onClick={() => { setQuery(''); setSearchParams({}); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <button onClick={() => setShowFilters(!showFilters)}
          className="btn-ghost text-sm flex items-center space-x-1">
          <SlidersHorizontal className="w-4 h-4" /><span>Filters</span>
        </button>
        <select value={sortBy} onChange={e => setSortBy(e.target.value)}
          className="bg-dark border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-slate-300 focus:outline-none focus:border-primary-500/50">
          <option value="views">Most Viewed</option>
          <option value="stars">Most Starred</option>
          <option value="downloads">Most Downloaded</option>
          <option value="recent">Recently Updated</option>
        </select>
        {hasActiveFilters && (
          <button onClick={clearFilters} className="text-xs text-primary-400 hover:text-primary-300">
            Clear filters
          </button>
        )}
        <span className="text-sm text-slate-500 ml-auto">
          {results.length} result{results.length !== 1 ? 's' : ''} {query && `for "${query}"`}
        </span>
      </div>

      {showFilters && (
        <div className="card mb-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1.5">Language</label>
            <select value={langFilter} onChange={e => setLangFilter(e.target.value)} className="input-field">
              <option value="">All Languages</option>
              {languages.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1.5">Category</label>
            <select value={catFilter} onChange={e => setCatFilter(e.target.value)} className="input-field">
              <option value="">All Categories</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
            </select>
          </div>
        </div>
      )}

      {/* Results */}
      {results.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((comp, i) => (
            <ComponentCard key={comp.id} component={comp} index={i} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-5xl mb-4">🔍</p>
          <p className="text-xl font-semibold text-slate-300 mb-2">No results found</p>
          <p className="text-slate-500 mb-6">Try different keywords or adjust your filters</p>
          <button onClick={() => { setQuery(''); clearFilters(); setSearchParams({}); }}
            className="btn-secondary">Clear All</button>
        </div>
      )}
    </div>
  );
}
