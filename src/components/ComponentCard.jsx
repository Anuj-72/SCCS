import { Link } from 'react-router-dom';
import { Star, Download, Eye, ArrowRight } from 'lucide-react';
import { getCategoryById } from '../data/mockData';

const langColors = {
  JavaScript: 'bg-yellow-400', React: 'bg-cyan-400', Python: 'bg-blue-400',
  TypeScript: 'bg-blue-600', YAML: 'bg-red-400', Go: 'bg-sky-400',
  Rust: 'bg-orange-500', Java: 'bg-red-600',
};

export default function ComponentCard({ component, index = 0 }) {
  const category = getCategoryById(component.category_id);

  return (
    <Link
      to={`/component/${component.id}`}
      className="card-interactive group block"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-1">
            <span className={`w-3 h-3 rounded-full ${langColors[component.language] || 'bg-slate-400'}`} />
            <span className="text-xs text-slate-500 font-medium">{component.language}</span>
            <span className="text-xs text-slate-600">•</span>
            <span className="text-xs text-slate-500">v{component.version}</span>
          </div>
          <h3 className="font-semibold text-slate-100 group-hover:text-primary-400 transition-colors truncate">
            {component.name}
          </h3>
        </div>
        <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-primary-400 group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
      </div>

      {/* Description */}
      <p className="text-sm text-slate-400 line-clamp-2 mb-4">{component.description}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {component.tags.slice(0, 3).map(tag => (
          <span key={tag} className="badge-primary text-[10px]">{tag}</span>
        ))}
        {component.tags.length > 3 && (
          <span className="badge text-[10px] text-slate-500">+{component.tags.length - 3}</span>
        )}
      </div>

      {/* Footer Stats */}
      <div className="flex items-center justify-between pt-3 border-t border-slate-800">
        <div className="flex items-center space-x-4 text-xs text-slate-500">
          <span className="flex items-center space-x-1">
            <Star className="w-3.5 h-3.5 text-amber-500" />
            <span>{component.stars}</span>
          </span>
          <span className="flex items-center space-x-1">
            <Download className="w-3.5 h-3.5" />
            <span>{component.downloads.toLocaleString()}</span>
          </span>
          <span className="flex items-center space-x-1">
            <Eye className="w-3.5 h-3.5" />
            <span>{component.views.toLocaleString()}</span>
          </span>
        </div>
        {category && (
          <span className="text-[10px] text-slate-600 font-medium">{category.name}</span>
        )}
      </div>
    </Link>
  );
}
