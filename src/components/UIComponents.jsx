export function TagBadge({ tag, variant = 'primary', onClick }) {
  const variants = {
    primary: 'badge-primary', secondary: 'badge-secondary', accent: 'badge-accent',
  };
  return (
    <span onClick={onClick}
      className={`${variants[variant]} ${onClick ? 'cursor-pointer hover:scale-105 transition-transform' : ''}`}>
      {tag}
    </span>
  );
}

export function CategoryChip({ category, isActive, onClick }) {
  return (
    <button onClick={onClick}
      className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
        isActive
          ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/25'
          : 'bg-surface border border-slate-700 text-slate-400 hover:text-slate-200 hover:border-primary-500/50'
      }`}>
      {category.icon && <span>{category.icon}</span>}
      <span>{category.name}</span>
    </button>
  );
}

export function StatsCard({ icon, label, value, trend, trendUp }) {
  return (
    <div className="card flex items-center space-x-4">
      <div className="w-12 h-12 rounded-xl bg-primary-600/20 flex items-center justify-center text-primary-400 flex-shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-2xl font-bold text-slate-100">{typeof value === 'number' ? value.toLocaleString() : value}</p>
        <p className="text-sm text-slate-400">{label}</p>
        {trend && (
          <p className={`text-xs mt-0.5 ${trendUp ? 'text-emerald-400' : 'text-red-400'}`}>
            {trendUp ? '↑' : '↓'} {trend}
          </p>
        )}
      </div>
    </div>
  );
}

export function VersionTimeline({ versions }) {
  return (
    <div className="space-y-0">
      {versions.map((v, i) => (
        <div key={v.version} className="flex space-x-4">
          <div className="flex flex-col items-center">
            <div className={`w-3 h-3 rounded-full ${i === 0 ? 'bg-primary-500 ring-4 ring-primary-500/20' : 'bg-slate-600'}`} />
            {i < versions.length - 1 && <div className="w-0.5 h-full bg-slate-700 min-h-[2rem]" />}
          </div>
          <div className="pb-6">
            <div className="flex items-center space-x-2">
              <span className="font-semibold text-sm text-slate-200">v{v.version}</span>
              {i === 0 && <span className="badge-secondary text-[10px]">Latest</span>}
            </div>
            <p className="text-xs text-slate-500 mt-0.5">{v.date}</p>
            <p className="text-sm text-slate-400 mt-1">{v.changes}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="relative glass-strong rounded-2xl p-6 w-full max-w-lg animate-scale-in shadow-2xl"
        onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-100">{title}</h3>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-300 transition-colors text-xl leading-none">&times;</button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Pagination({ currentPage, totalPages, onPageChange }) {
  const pages = [];
  for (let i = 1; i <= totalPages; i++) pages.push(i);
  
  return (
    <div className="flex items-center justify-center space-x-2 mt-8">
      <button onClick={() => onPageChange(Math.max(1, currentPage - 1))} disabled={currentPage === 1}
        className="btn-ghost text-sm disabled:opacity-30 disabled:cursor-not-allowed">← Prev</button>
      {pages.map(p => (
        <button key={p} onClick={() => onPageChange(p)}
          className={`w-8 h-8 rounded-lg text-sm font-medium transition-all ${
            p === currentPage ? 'bg-primary-600 text-white' : 'text-slate-400 hover:text-white hover:bg-surface'
          }`}>{p}</button>
      ))}
      <button onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))} disabled={currentPage === totalPages}
        className="btn-ghost text-sm disabled:opacity-30 disabled:cursor-not-allowed">Next →</button>
    </div>
  );
}
