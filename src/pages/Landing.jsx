import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Search, BarChart3, Shield, Layers, Zap, Star, Download, Users, Package } from 'lucide-react';
import { categories, stats, components } from '../data/mockData';
import ComponentCard from '../components/ComponentCard';

export default function Landing() {
  const topComponents = [...components].sort((a, b) => b.stars - a.stars).slice(0, 6);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 mesh-gradient" />
        <div className="absolute inset-0 dot-pattern opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 badge-primary px-4 py-1.5 mb-6 text-sm">
              <Zap className="w-4 h-4" />
              <span>Reuse. Don&apos;t Rebuild.</span>
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
              <span className="text-slate-100">The Component Hub</span>
              <br />
              <span className="gradient-text">for Modern Developers</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Store, discover, and reuse production-ready code components. Stop building from scratch —
              leverage a centralized library of battle-tested modules.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/browse" className="btn-primary text-base px-8 py-3 flex items-center space-x-2">
                <span>Browse Components</span><ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/signup" className="btn-secondary text-base px-8 py-3">
                Get Started Free
              </Link>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 max-w-3xl mx-auto">
            {[
              { icon: <Package className="w-5 h-5" />, value: stats.totalComponents, label: 'Components' },
              { icon: <Users className="w-5 h-5" />, value: stats.totalUsers, label: 'Contributors' },
              { icon: <Download className="w-5 h-5" />, value: '14.9K', label: 'Downloads' },
              { icon: <Star className="w-5 h-5" />, value: '99.5%', label: 'Uptime' },
            ].map((stat, i) => (
              <div key={i} className="text-center p-4 glass rounded-xl">
                <div className="text-primary-400 flex justify-center mb-2">{stat.icon}</div>
                <p className="text-2xl font-bold text-slate-100">{stat.value}</p>
                <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Core Capabilities</h2>
            <p className="section-subtitle mt-2">Everything you need to manage reusable code at scale</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Code2 className="w-6 h-6" />, title: 'Store Components', desc: 'Save reusable code with rich metadata: name, description, version, language.' },
              { icon: <Layers className="w-6 h-6" />, title: 'Organize', desc: 'Auto-classify into categories like Authentication, UI, Database, and more.' },
              { icon: <Search className="w-6 h-6" />, title: 'Search Smartly', desc: 'Powerful keyword + filter + category-based search engine for instant discovery.' },
              { icon: <BarChart3 className="w-6 h-6" />, title: 'Track Usage', desc: 'Analytics dashboard shows most used and popular components at a glance.' },
            ].map((feat, i) => (
              <div key={i} className="card group hover:border-primary-600/30 text-center">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-600/20 to-secondary-500/20 flex items-center justify-center text-primary-400 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feat.icon}
                </div>
                <h3 className="font-semibold text-slate-100 mb-2">{feat.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Browse by Category</h2>
            <p className="section-subtitle mt-2">Find the right component for your project</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map(cat => (
              <Link key={cat.id} to={`/browse?category=${cat.id}`}
                className="card-interactive flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-xl flex-shrink-0`}>
                  {cat.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-slate-100">{cat.name}</h3>
                  <p className="text-sm text-slate-400">{cat.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Top Components */}
      <section className="py-20 border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="section-title">Trending Components</h2>
              <p className="section-subtitle mt-1">Most starred this month</p>
            </div>
            <Link to="/browse" className="btn-ghost flex items-center space-x-1 text-sm">
              <span>View All</span><ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topComponents.map((comp, i) => (
              <ComponentCard key={comp.id} component={comp} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl glass p-12 text-center">
            <div className="absolute inset-0 mesh-gradient opacity-50" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-4">
                Ready to <span className="gradient-text">Stop Rebuilding?</span>
              </h2>
              <p className="text-slate-400 max-w-xl mx-auto mb-8">
                Join the community of developers who ship faster by reusing battle-tested components.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/signup" className="btn-primary text-base px-8 py-3">Create Free Account</Link>
                <Link to="/browse" className="btn-secondary text-base px-8 py-3">Explore Components</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
