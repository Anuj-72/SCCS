import { useState } from 'react';
import { Shield, Check, X, Edit3, Trash2, Users, Package, AlertTriangle, Eye } from 'lucide-react';
import { components, users } from '../data/mockData';
import { Modal } from '../components/UIComponents';

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState('pending');
  const [showModal, setShowModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const pendingComponents = components.slice(0, 3).map(c => ({ ...c, status: 'pending' }));
  const allComponents = components;

  const tabs = [
    { id: 'pending', label: 'Pending Review', icon: AlertTriangle, count: 3 },
    { id: 'components', label: 'All Components', icon: Package, count: components.length },
    { id: 'users', label: 'Users', icon: Users, count: users.length },
  ];

  return (
    <div className="page-container">
      <div className="mb-8">
        <h1 className="section-title flex items-center space-x-3">
          <Shield className="w-8 h-8 text-primary-400" />
          <span>Admin Panel</span>
        </h1>
        <p className="section-subtitle mt-1">Manage components, users, and moderation queue</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 border-b border-slate-800 mb-6">
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium border-b-2 transition-all ${
              activeTab === tab.id
                ? 'border-primary-500 text-primary-400'
                : 'border-transparent text-slate-500 hover:text-slate-300 hover:border-slate-700'
            }`}>
            <tab.icon className="w-4 h-4" />
            <span>{tab.label}</span>
            <span className={`px-1.5 py-0.5 rounded-full text-xs ${
              activeTab === tab.id ? 'bg-primary-600/20 text-primary-300' : 'bg-surface text-slate-500'
            }`}>{tab.count}</span>
          </button>
        ))}
      </div>

      {/* Pending Review */}
      {activeTab === 'pending' && (
        <div className="space-y-4">
          {pendingComponents.map(comp => (
            <div key={comp.id} className="card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="font-semibold text-slate-200">{comp.name}</h3>
                  <span className="badge bg-amber-500/20 text-amber-400 border border-amber-500/30">Pending</span>
                </div>
                <p className="text-sm text-slate-400 line-clamp-1">{comp.description}</p>
                <p className="text-xs text-slate-600 mt-1">by {users.find(u => u.id === comp.user_id)?.name} • {comp.language} • v{comp.version}</p>
              </div>
              <div className="flex items-center space-x-2">
                <button onClick={() => { setSelectedItem(comp); setShowModal(true); }}
                  className="p-2 text-slate-500 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-all" title="Preview">
                  <Eye className="w-4 h-4" />
                </button>
                <button className="p-2 text-slate-500 hover:text-green-400 hover:bg-green-500/10 rounded-lg transition-all" title="Approve">
                  <Check className="w-4 h-4" />
                </button>
                <button className="p-2 text-slate-500 hover:text-amber-400 hover:bg-amber-500/10 rounded-lg transition-all" title="Edit">
                  <Edit3 className="w-4 h-4" />
                </button>
                <button className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all" title="Reject">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* All Components */}
      {activeTab === 'components' && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-800">
                <th className="text-left py-3 px-4 text-slate-500 font-medium">Name</th>
                <th className="text-left py-3 px-4 text-slate-500 font-medium">Language</th>
                <th className="text-left py-3 px-4 text-slate-500 font-medium">Author</th>
                <th className="text-left py-3 px-4 text-slate-500 font-medium">Downloads</th>
                <th className="text-left py-3 px-4 text-slate-500 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {allComponents.map(comp => (
                <tr key={comp.id} className="border-b border-slate-800/50 hover:bg-surface/50 transition-colors">
                  <td className="py-3 px-4 text-slate-200 font-medium">{comp.name}</td>
                  <td className="py-3 px-4"><span className="badge-primary">{comp.language}</span></td>
                  <td className="py-3 px-4 text-slate-400">{users.find(u => u.id === comp.user_id)?.name}</td>
                  <td className="py-3 px-4 text-slate-400">{comp.downloads.toLocaleString()}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-1">
                      <button className="p-1.5 text-slate-500 hover:text-blue-400 rounded transition-colors"><Edit3 className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 text-slate-500 hover:text-red-400 rounded transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Users */}
      {activeTab === 'users' && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-800">
                <th className="text-left py-3 px-4 text-slate-500 font-medium">User</th>
                <th className="text-left py-3 px-4 text-slate-500 font-medium">Email</th>
                <th className="text-left py-3 px-4 text-slate-500 font-medium">Role</th>
                <th className="text-left py-3 px-4 text-slate-500 font-medium">Components</th>
                <th className="text-left py-3 px-4 text-slate-500 font-medium">Joined</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id} className="border-b border-slate-800/50 hover:bg-surface/50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-7 h-7 rounded-full bg-primary-600/30 flex items-center justify-center text-xs font-bold text-primary-300">{user.avatar}</div>
                      <span className="text-slate-200 font-medium">{user.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-slate-400">{user.email}</td>
                  <td className="py-3 px-4">
                    <span className={`badge ${user.role === 'admin' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'badge-secondary'}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-400">{user.components_count}</td>
                  <td className="py-3 px-4 text-slate-500">{user.created_at}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Preview Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={selectedItem?.name || 'Preview'}>
        {selectedItem && (
          <div>
            <p className="text-sm text-slate-400 mb-3">{selectedItem.description}</p>
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="badge-primary">{selectedItem.language}</span>
              <span className="badge-secondary">v{selectedItem.version}</span>
            </div>
            <pre className="bg-[#0d1117] rounded-lg p-4 text-xs text-slate-300 font-mono overflow-auto max-h-60">
              {selectedItem.code}
            </pre>
            <div className="flex justify-end space-x-2 mt-4">
              <button onClick={() => setShowModal(false)} className="btn-ghost text-sm">Close</button>
              <button className="btn-primary text-sm flex items-center space-x-1"><Check className="w-4 h-4" /><span>Approve</span></button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
