import { useState } from 'react';
import { Upload as UploadIcon, Code2, Tag, FolderOpen } from 'lucide-react';
import { categories, languages, tags as allTags } from '../data/mockData';

export default function UploadComponent() {
  const [form, setForm] = useState({
    name: '', description: '', language: '', category: '', version: '1.0.0', code: '', tags: [],
  });
  const [loading, setLoading] = useState(false);

  const update = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  const toggleTag = (tag) => {
    setForm(prev => ({
      ...prev,
      tags: prev.tags.includes(tag) ? prev.tags.filter(t => t !== tag) : [...prev.tags, tag],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert('Component upload will be connected to the backend API. Demo: component submitted for review!');
    }, 1500);
  };

  return (
    <div className="page-container max-w-3xl">
      <div className="mb-8">
        <h1 className="section-title flex items-center space-x-3">
          <UploadIcon className="w-8 h-8 text-primary-400" />
          <span>Upload Component</span>
        </h1>
        <p className="section-subtitle mt-1">Share your reusable code with the community</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="card">
          <h2 className="text-lg font-semibold text-slate-200 mb-4 flex items-center space-x-2">
            <Code2 className="w-5 h-5 text-primary-400" /><span>Basic Information</span>
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Component Name *</label>
              <input type="text" value={form.name} onChange={update('name')} required
                placeholder="e.g. JWT Auth Middleware" className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Description *</label>
              <textarea value={form.description} onChange={update('description')} required rows={3}
                placeholder="Describe what this component does, how to use it, and its key features..."
                className="input-field resize-none" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Language *</label>
                <select value={form.language} onChange={update('language')} required
                  className="input-field">
                  <option value="">Select...</option>
                  {languages.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Category *</label>
                <select value={form.category} onChange={update('category')} required
                  className="input-field">
                  <option value="">Select...</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Version</label>
                <input type="text" value={form.version} onChange={update('version')}
                  placeholder="1.0.0" className="input-field" />
              </div>
            </div>
          </div>
        </div>

        {/* Code */}
        <div className="card">
          <h2 className="text-lg font-semibold text-slate-200 mb-4 flex items-center space-x-2">
            <Code2 className="w-5 h-5 text-secondary-400" /><span>Source Code</span>
          </h2>
          <textarea value={form.code} onChange={update('code')} required rows={14}
            placeholder="Paste your component code here..."
            className="input-field font-mono text-sm resize-none bg-[#0d1117]" />
        </div>

        {/* Tags */}
        <div className="card">
          <h2 className="text-lg font-semibold text-slate-200 mb-4 flex items-center space-x-2">
            <Tag className="w-5 h-5 text-accent-400" /><span>Tags</span>
          </h2>
          <p className="text-sm text-slate-500 mb-3">Select relevant tags to help others discover your component</p>
          <div className="flex flex-wrap gap-2">
            {allTags.map(tag => (
              <button key={tag.id} type="button" onClick={() => toggleTag(tag.name)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  form.tags.includes(tag.name)
                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/25'
                    : 'bg-surface border border-slate-700 text-slate-400 hover:text-slate-200 hover:border-primary-500/50'
                }`}>
                {tag.name}
              </button>
            ))}
          </div>
          {form.tags.length > 0 && (
            <p className="text-xs text-slate-500 mt-3">Selected: {form.tags.join(', ')}</p>
          )}
        </div>

        {/* Submit */}
        <div className="flex items-center justify-end space-x-4">
          <button type="button" className="btn-ghost">Cancel</button>
          <button type="submit" disabled={loading}
            className="btn-primary flex items-center space-x-2 disabled:opacity-60">
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <><UploadIcon className="w-4 h-4" /><span>Submit for Review</span></>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
