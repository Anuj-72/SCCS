import { BarChart3, TrendingUp, Download, Eye, Star, Package, Users } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend, Area, AreaChart } from 'recharts';
import { stats, components, categories } from '../data/mockData';
import { StatsCard } from '../components/UIComponents';

const COLORS = ['#7c3aed', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899'];

export default function Analytics() {
  const categoryData = Object.entries(stats.categoryCounts).map(([name, count]) => ({ name, count }));
  const langData = stats.topLanguages;
  const monthlyData = stats.monthlyActivity;
  const topComponents = [...components].sort((a, b) => b.downloads - a.downloads).slice(0, 5);

  const customTooltipStyle = {
    backgroundColor: '#1e293b',
    border: '1px solid #334155',
    borderRadius: '8px',
    padding: '8px 12px',
    color: '#f1f5f9',
    fontSize: '12px',
  };

  return (
    <div className="page-container">
      <div className="mb-8">
        <h1 className="section-title flex items-center space-x-3">
          <BarChart3 className="w-8 h-8 text-primary-400" />
          <span>Analytics</span>
        </h1>
        <p className="section-subtitle mt-1">Platform usage insights and trends</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatsCard icon={<Package className="w-5 h-5" />} label="Total Components" value={stats.totalComponents} trend="+4 this month" trendUp />
        <StatsCard icon={<Users className="w-5 h-5" />} label="Total Users" value={stats.totalUsers} trend="+2 this month" trendUp />
        <StatsCard icon={<Download className="w-5 h-5" />} label="Total Downloads" value={stats.totalDownloads} trend="+23%" trendUp />
        <StatsCard icon={<Eye className="w-5 h-5" />} label="Total Views" value={stats.totalViews} trend="+18%" trendUp />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Monthly Activity */}
        <div className="card">
          <h3 className="font-semibold text-slate-200 mb-4">Monthly Activity</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="colorUploads" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorDownloads" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="month" stroke="#64748b" tick={{ fontSize: 12 }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={customTooltipStyle} />
              <Legend />
              <Area type="monotone" dataKey="uploads" stroke="#7c3aed" fill="url(#colorUploads)" strokeWidth={2} />
              <Area type="monotone" dataKey="downloads" stroke="#06b6d4" fill="url(#colorDownloads)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Category Breakdown */}
        <div className="card">
          <h3 className="font-semibold text-slate-200 mb-4">Components by Category</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={categoryData} dataKey="count" nameKey="name" cx="50%" cy="50%"
                outerRadius={100} innerRadius={50} paddingAngle={3} label={({ name, count }) => `${name} (${count})`}
                labelLine={{ stroke: '#64748b' }}>
                {categoryData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={customTooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Language Distribution */}
        <div className="card">
          <h3 className="font-semibold text-slate-200 mb-4">Language Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={langData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis type="number" stroke="#64748b" tick={{ fontSize: 12 }} />
              <YAxis type="category" dataKey="name" stroke="#64748b" tick={{ fontSize: 12 }} width={80} />
              <Tooltip contentStyle={customTooltipStyle} />
              <Bar dataKey="count" fill="#7c3aed" radius={[0, 4, 4, 0]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top Downloaded */}
        <div className="card">
          <h3 className="font-semibold text-slate-200 mb-4">Top Downloaded Components</h3>
          <div className="space-y-3">
            {topComponents.map((comp, i) => (
              <div key={comp.id} className="flex items-center space-x-3">
                <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${
                  i === 0 ? 'bg-amber-500/20 text-amber-400' :
                  i === 1 ? 'bg-slate-400/20 text-slate-300' :
                  i === 2 ? 'bg-orange-500/20 text-orange-400' :
                  'bg-surface text-slate-500'
                }`}>#{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-200 truncate">{comp.name}</p>
                  <p className="text-xs text-slate-500">{comp.language}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-slate-200">{comp.downloads.toLocaleString()}</p>
                  <p className="text-xs text-slate-500">downloads</p>
                </div>
                <div className="w-24 h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"
                    style={{ width: `${(comp.downloads / topComponents[0].downloads) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
