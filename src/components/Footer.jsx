import { Link } from 'react-router-dom';
import { Globe, MessageCircle, Heart } from 'lucide-react';

export default function Footer() {
  const footerLinks = {
    Product: [
      { label: 'Browse Components', to: '/browse' },
      { label: 'Upload', to: '/upload' },
      { label: 'Analytics', to: '/analytics' },
      { label: 'Pricing', to: '#' },
    ],
    Resources: [
      { label: 'Documentation', to: '#' },
      { label: 'API Reference', to: '#' },
      { label: 'Blog', to: '#' },
      { label: 'Community', to: '#' },
    ],
    Company: [
      { label: 'About', to: '#' },
      { label: 'Careers', to: '#' },
      { label: 'Privacy', to: '#' },
      { label: 'Terms', to: '#' },
    ],
  };

  return (
    <footer className="border-t border-slate-800 bg-dark-card mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center font-bold text-sm text-white">SC</div>
              <span className="font-bold text-lg">SCCS</span>
            </Link>
            <p className="text-sm text-slate-400 mb-4">
              The centralized hub for reusable code components. Build faster, ship smarter.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="text-slate-500 hover:text-slate-300 transition-colors"><Globe className="w-5 h-5" /></a>
              <a href="#" className="text-slate-500 hover:text-slate-300 transition-colors"><MessageCircle className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-semibold text-slate-200 mb-3 text-sm">{title}</h3>
              <ul className="space-y-2">
                {links.map(link => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm text-slate-500 hover:text-slate-300 transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-slate-500">© 2026 SCCS. All rights reserved.</p>
          <p className="text-sm text-slate-500 flex items-center mt-2 sm:mt-0">
            Made with <Heart className="w-3.5 h-3.5 mx-1 text-red-500 fill-red-500" /> by the SCCS Team
          </p>
        </div>
      </div>
    </footer>
  );
}
