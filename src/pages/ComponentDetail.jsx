import { useParams, Link } from 'react-router-dom';
import { Star, Download, Eye, Calendar, User, Tag, ArrowLeft, ExternalLink } from 'lucide-react';
import { getComponentById, getUserById, getCategoryById } from '../data/mockData';
import CodePreview from '../components/CodePreview';
import { VersionTimeline, TagBadge } from '../components/UIComponents';

export default function ComponentDetail() {
  const { id } = useParams();
  const component = getComponentById(id);

  if (!component) {
    return (
      <div className="page-container text-center py-20">
        <p className="text-5xl mb-4">😕</p>
        <h2 className="text-2xl font-bold text-slate-200 mb-2">Component Not Found</h2>
        <p className="text-slate-500 mb-6">The component you&apos;re looking for doesn&apos;t exist.</p>
        <Link to="/browse" className="btn-primary">Browse Components</Link>
      </div>
    );
  }

  const author = getUserById(component.user_id);
  const category = getCategoryById(component.category_id);

  return (
    <div className="page-container">
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2 text-sm text-slate-500 mb-6">
        <Link to="/browse" className="flex items-center space-x-1 hover:text-slate-300 transition-colors">
          <ArrowLeft className="w-4 h-4" /><span>Browse</span>
        </Link>
        <span>/</span>
        {category && <Link to={`/browse?category=${category.id}`} className="hover:text-slate-300 transition-colors">{category.name}</Link>}
        <span>/</span>
        <span className="text-slate-300">{component.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center space-x-3 mb-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-100">{component.name}</h1>
              <span className="badge-secondary">v{component.version}</span>
            </div>
            <p className="text-slate-400 leading-relaxed">{component.description}</p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {component.tags.map(tag => <TagBadge key={tag} tag={tag} />)}
          </div>

          {/* Code Preview */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-slate-200 mb-3">Source Code</h2>
            <CodePreview code={component.code} language={component.language} />
          </div>

          {/* How to Use */}
          <div className="card mb-8">
            <h2 className="text-lg font-semibold text-slate-200 mb-3">Installation</h2>
            <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-sm text-slate-300">
              <p className="text-slate-500"># Copy the component to your project</p>
              <p className="text-green-400">$ sccs install {component.name.toLowerCase().replace(/\s+/g, '-')}</p>
              <p className="mt-2 text-slate-500"># Or download directly from the platform</p>
              <p className="text-green-400">$ curl -O https://sccs.dev/api/components/{component.id}/download</p>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Actions */}
          <div className="card">
            <button className="btn-primary w-full flex items-center justify-center space-x-2 mb-3">
              <Download className="w-4 h-4" /><span>Download</span>
            </button>
            <button className="btn-secondary w-full flex items-center justify-center space-x-2">
              <Star className="w-4 h-4" /><span>Star</span>
            </button>
          </div>

          {/* Stats */}
          <div className="card">
            <h3 className="font-semibold text-slate-200 mb-4">Statistics</h3>
            <div className="space-y-3">
              {[
                { icon: <Star className="w-4 h-4 text-amber-500" />, label: 'Stars', value: component.stars },
                { icon: <Download className="w-4 h-4 text-green-400" />, label: 'Downloads', value: component.downloads.toLocaleString() },
                { icon: <Eye className="w-4 h-4 text-blue-400" />, label: 'Views', value: component.views.toLocaleString() },
                { icon: <Calendar className="w-4 h-4 text-slate-400" />, label: 'Created', value: component.created_at },
                { icon: <Calendar className="w-4 h-4 text-primary-400" />, label: 'Updated', value: component.updated_at },
              ].map((stat, i) => (
                <div key={i} className="flex items-center justify-between py-1">
                  <div className="flex items-center space-x-2 text-sm text-slate-400">
                    {stat.icon}<span>{stat.label}</span>
                  </div>
                  <span className="text-sm font-medium text-slate-200">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Metadata */}
          <div className="card">
            <h3 className="font-semibold text-slate-200 mb-4">Details</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Language</span>
                <span className="badge-primary">{component.language}</span>
              </div>
              {category && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Category</span>
                  <span className="text-sm text-slate-200">{category.icon} {category.name}</span>
                </div>
              )}
              {author && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Author</span>
                  <Link to={`/profile/${author.id}`} className="flex items-center space-x-2 text-sm text-primary-400 hover:text-primary-300">
                    <div className="w-5 h-5 rounded-full bg-primary-600/30 flex items-center justify-center text-[10px] font-bold">{author.avatar}</div>
                    <span>{author.name}</span>
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Version History */}
          <div className="card">
            <h3 className="font-semibold text-slate-200 mb-4">Version History</h3>
            <VersionTimeline versions={component.versions} />
          </div>
        </div>
      </div>
    </div>
  );
}
