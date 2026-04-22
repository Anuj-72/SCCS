import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Menu, X, Upload, LayoutDashboard, BarChart3, Shield, LogOut, User } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const navigate = useNavigate();

  const isLoggedIn = true;

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { to: '/browse', label: 'Browse', icon: LayoutDashboard },
    { to: '/upload', label: 'Upload', icon: Upload },
    { to: '/analytics', label: 'Analytics', icon: BarChart3 },
    { to: '/admin', label: 'Admin', icon: Shield },
  ];

  return (
    <nav className="sticky top-0 z-50 glass-strong">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center font-bold text-sm text-white group-hover:shadow-lg group-hover:shadow-primary-500/30 transition-all duration-300">
              SC
            </div>
            <span className="font-bold text-lg text-slate-100 hidden sm:block">
              SCCS
            </span>
          </Link>

          {/* Search Bar - Desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search components, tags, languages..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-dark/80 border border-slate-700 rounded-lg text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all"
              />
              <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-slate-500 bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700">
                ⌘K
              </kbd>
            </div>
          </form>

          {/* Nav Links - Desktop */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map(link => (
              <Link key={link.to} to={link.to} className="btn-ghost text-sm flex items-center space-x-1.5">
                <link.icon className="w-4 h-4" />
                <span>{link.label}</span>
              </Link>
            ))}

            {isLoggedIn ? (
              <div className="relative ml-2">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-xs font-bold text-white hover:ring-2 hover:ring-primary-400/50 transition-all"
                >
                  AK
                </button>
                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 glass-strong rounded-xl py-2 animate-slide-down shadow-xl">
                    <Link to="/dashboard" className="flex items-center space-x-2 px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-surface/50 transition-colors"
                      onClick={() => setShowUserMenu(false)}>
                      <LayoutDashboard className="w-4 h-4" /><span>Dashboard</span>
                    </Link>
                    <Link to="/profile/1" className="flex items-center space-x-2 px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-surface/50 transition-colors"
                      onClick={() => setShowUserMenu(false)}>
                      <User className="w-4 h-4" /><span>Profile</span>
                    </Link>
                    <hr className="my-1 border-slate-700" />
                    <Link to="/login" className="flex items-center space-x-2 px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-surface/50 transition-colors"
                      onClick={() => setShowUserMenu(false)}>
                      <LogOut className="w-4 h-4" /><span>Sign Out</span>
                    </Link>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-2 ml-2">
                <Link to="/login" className="btn-ghost text-sm">Sign In</Link>
                <Link to="/signup" className="btn-primary text-sm">Sign Up</Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-slate-400 hover:text-white">
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass-strong border-t border-slate-700/50 animate-slide-down">
          <div className="px-4 py-3">
            <form onSubmit={handleSearch}>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input type="text" placeholder="Search..." value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-dark border border-slate-700 rounded-lg text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-primary-500/50" />
              </div>
            </form>
          </div>
          <div className="px-2 pb-3 space-y-1">
            {navLinks.map(link => (
              <Link key={link.to} to={link.to} onClick={() => setIsOpen(false)}
                className="flex items-center space-x-2 px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-surface rounded-lg transition-colors">
                <link.icon className="w-4 h-4" /><span>{link.label}</span>
              </Link>
            ))}
            <hr className="border-slate-700 mx-2" />
            <Link to="/dashboard" onClick={() => setIsOpen(false)}
              className="flex items-center space-x-2 px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-surface rounded-lg">
              <LayoutDashboard className="w-4 h-4" /><span>Dashboard</span>
            </Link>
            <Link to="/profile/1" onClick={() => setIsOpen(false)}
              className="flex items-center space-x-2 px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-surface rounded-lg">
              <User className="w-4 h-4" /><span>Profile</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
