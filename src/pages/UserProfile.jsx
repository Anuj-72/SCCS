import { useParams, Link } from 'react-router-dom';
import { Calendar, Download, Eye, Star, Package, MapPin, LinkIcon } from 'lucide-react';
import { getUserById, components } from '../data/mockData';
import ComponentCard from '../components/ComponentCard';

export default function UserProfile() {
  const { id } = useParams();
  const user = getUserById(id);

  if (!user) {
    return (
      <div className="page-container text-center py-20">
        <p className="text-5xl mb-4">👤</p>
        <h2 className="text-2xl font-bold text-slate-200 mb-2">User Not Found</h2>
        <Link to="/browse" className="btn-primary mt-4">Browse Components</Link>
      </div>
    );
  }

  const userComponents = components.filter(c => c.user_id === user.id);
  const totalStars = userComponents.reduce((acc, c) => acc + c.stars, 0);

  return (
    <div className="page-container">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Profile Sidebar */}
        <div className="lg:col-span-1">
          <div className="card text-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-3xl font-bold text-white mx-auto mb-4 ring-4 ring-primary-500/20">
              {user.avatar}
            </div>
            <h1 className="text-xl font-bold text-slate-100">{user.name}</h1>
            <p className="text-sm text-slate-500 mb-1">{user.email}</p>
            <span className={`badge mt-1 ${user.role === 'admin' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'badge-secondary'}`}>
              {user.role}
            </span>

            <div className="grid grid-cols-3 gap-2 mt-6 pt-4 border-t border-slate-800">
              <div className="text-center">
                <p className="text-lg font-bold text-slate-100">{user.components_count}</p>
                <p className="text-xs text-slate-500">Components</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-slate-100">{user.downloads.toLocaleString()}</p>
                <p className="text-xs text-slate-500">Downloads</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-slate-100">{totalStars}</p>
                <p className="text-xs text-slate-500">Stars</p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-800 space-y-2 text-sm text-slate-400">
              <div className="flex items-center justify-center space-x-2">
                <Calendar className="w-4 h-4" /><span>Joined {user.created_at}</span>
              </div>
            </div>
          </div>
        </div>

        {/* User Components */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-slate-100">
              Components <span className="text-slate-500 text-base">({userComponents.length})</span>
            </h2>
          </div>

          {userComponents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {userComponents.map((comp, i) => (
                <ComponentCard key={comp.id} component={comp} index={i} />
              ))}
            </div>
          ) : (
            <div className="card text-center py-12">
              <Package className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <p className="text-slate-400">No components uploaded yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
