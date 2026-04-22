import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Grid3X3, List, SlidersHorizontal } from 'lucide-react';
import { components, categories, languages, searchComponents } from '../data/mockData';
import ComponentCard from '../components/ComponentCard';
import Sidebar from '../components/Sidebar';

export default function Browse() {
  const [searchParams] = useSearchParams();
  const initCat = searchParams.get('category') ? parseInt(searchParams.get('category')) : null;

  const [activeCategory, setActiveCategory] = useState(initCat);
  const [sortBy, setSortBy] = useState('views');
  const [langFilter, setLangFilter] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);

  const filters = { sort: sortBy };
  if (activeCategory) filters.category = activeCategory;
  if (langFilter) filters.language = langFilter;

  const filteredComponents = searchComponents('', filters);

  return (
    <div className="page-container">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar - Desktop */}
        <div className="hidden lg:block">
          <Sidebar activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6">
            <div>
              <h1 className="section-title">
                {activeCategory ? categories.find(c => c.id === activeCategory)?.name : 'All Components'}
              </h1>
              <p className="text-sm text-slate-500 mt-1">{filteredComponents.length} components found</p>
            </div>
            <div className="flex items-center space-x-3 mt-4 sm:mt-0">
              <button onClick={() => setShowFilters(!showFilters)} className="lg:hidden btn-ghost text-sm flex items-center space-x-1">
                <SlidersHorizontal className="w-4 h-4" /><span>Filters</span>
              </button>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)}
                className="bg-dark border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-slate-300 focus:outline-none focus:border-primary-500/50">
                <option value="views">Most Viewed</option>
                <option value="stars">Most Starred</option>
                <option value="downloads">Most Downloaded</option>
                <option value="recent">Recently Updated</option>
              </select>
              <select value={langFilter} onChange={e => setLangFilter(e.target.value)}
                className="bg-dark border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-slate-300 focus:outline-none focus:border-primary-500/50">
                <option value="">All Languages</option>
                {languages.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
              <div className="flex border border-slate-700 rounded-lg overflow-hidden">
                <button onClick={() => setViewMode('grid')}
                  className={`p-1.5 ${viewMode === 'grid' ? 'bg-primary-600/20 text-primary-400' : 'text-slate-500 hover:text-slate-300'}`}>
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button onClick={() => setViewMode('list')}
                  className={`p-1.5 ${viewMode === 'list' ? 'bg-primary-600/20 text-primary-400' : 'text-slate-500 hover:text-slate-300'}`}>
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Sidebar */}
          {showFilters && (
            <div className="lg:hidden mb-6">
              <Sidebar activeCategory={activeCategory} onCategoryChange={(id) => { setActiveCategory(id); setShowFilters(false); }} />
            </div>
          )}

          {/* Components Grid/List */}
          {filteredComponents.length > 0 ? (
            <div className={viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
              : 'space-y-4'
            }>
              {filteredComponents.map((comp, i) => (
                <ComponentCard key={comp.id} component={comp} index={i} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-5xl mb-4">🔍</p>
              <p className="text-xl font-semibold text-slate-300 mb-2">No components found</p>
              <p className="text-slate-500">Try adjusting your filters or search terms</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
