import { Link } from 'react-router-dom';
import { Package, Download, Eye, Star, Upload, Clock, ArrowRight, TrendingUp } from 'lucide-react';
import { components, stats, users } from '../data/mockData';
import ComponentCard from '../components/ComponentCard';
import { StatsCard } from '../components/UIComponents';

export default function Dashboard() {
  const currentUser = users[0];
  const userComponents = components.filter(c => c.user_id === currentUser.id);

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8">
        <div>
          <h1 className="section-title">Dashboard</h1>
          <p className="section-subtitle">Welcome back, {currentUser.name} 👋</p>
        </div>
        <Link to="/upload" className="btn-primary mt-4 sm:mt-0 flex items-center space-x-2">
          <Upload className="w-4 h-4" /><span>Upload Component</span>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatsCard icon={<Package className="w-5 h-5" />} label="Your Components" value={userComponents.length} trend="+2 this month" trendUp />
        <StatsCard icon={<Download className="w-5 h-5" />} label="Total Downloads" value={currentUser.downloads} trend="+12%" trendUp />
        <StatsCard icon={<Eye className="w-5 h-5" />} label="Total Views" value="8,720" trend="+8%" trendUp />
        <StatsCard icon={<Star className="w-5 h-5" />} label="Total Stars" value="239" trend="+15 new" trendUp />
      </div>

      {/* Your Components */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-slate-100">Your Components</h2>
          <Link to="/browse" className="btn-ghost text-sm flex items-center space-x-1">
            <span>View All</span><ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {userComponents.map((comp, i) => (
            <ComponentCard key={comp.id} component={comp} index={i} />
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex items-center space-x-2 mb-4">
            <Clock className="w-5 h-5 text-primary-400" />
            <h3 className="font-semibold text-slate-100">Recent Activity</h3>
          </div>
          <div className="space-y-3">
            {stats.recentActivity.map((activity, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-slate-800 last:border-0">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-primary-600/20 flex items-center justify-center text-xs font-bold text-primary-400">
                    {activity.user.split(' ').map(w => w[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm text-slate-300">
                      <span className="font-medium">{activity.user}</span>{' '}
                      <span className="text-slate-500">{activity.action}</span>{' '}
                      <span className="text-primary-400">{activity.component}</span>
                    </p>
                  </div>
                </div>
                <span className="text-xs text-slate-600 flex-shrink-0">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-2 mb-4">
            <TrendingUp className="w-5 h-5 text-secondary-400" />
            <h3 className="font-semibold text-slate-100">Quick Actions</h3>
          </div>
          <div className="space-y-3">
            {[
              { label: 'Upload a new component', desc: 'Share your reusable code', to: '/upload', icon: '📤' },
              { label: 'Browse components', desc: 'Discover what others built', to: '/browse', icon: '🔍' },
              { label: 'View analytics', desc: 'Track your component usage', to: '/analytics', icon: '📊' },
              { label: 'Admin panel', desc: 'Manage components & users', to: '/admin', icon: '🛡️' },
            ].map(action => (
              <Link key={action.to} to={action.to}
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-surface transition-colors group">
                <span className="text-xl">{action.icon}</span>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-200 group-hover:text-primary-400 transition-colors">{action.label}</p>
                  <p className="text-xs text-slate-500">{action.desc}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-primary-400 group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
