import React from 'react';
import { Link } from 'react-router-dom';
import { Satellite } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-12 pb-6">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="p-2 bg-purple-50 text-purple-600 rounded-xl group-hover:bg-purple-100 group-hover:scale-105 transition-all duration-300">
                <Satellite className="w-5.5 h-5.5" />
              </div>
              <span className="text-xl font-bold text-slate-900 tracking-tight">
                Antariksh <span className="text-purple-600">Drishti</span>
              </span>
            </Link>
            <p className="text-slate-500 text-sm max-w-xs">
              Space Vision for a cleaner tomorrow.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-slate-900 font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-slate-500 hover:text-purple-600 text-sm transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-slate-500 hover:text-cyan-500 text-sm transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/hcho" className="text-slate-500 hover:text-purple-600 text-sm transition-colors">
                  HCHO Analysis
                </Link>
              </li>
            </ul>
          </div>

          {/* Data Sources */}
          <div>
            <h3 className="text-slate-900 font-semibold mb-4">Data Sources</h3>
            <ul className="space-y-2">
              <li className="text-slate-500 text-sm">INSAT-3D</li>
              <li className="text-slate-500 text-sm">Sentinel-5P</li>
              <li className="text-slate-500 text-sm">CPCB</li>
              <li className="text-slate-500 text-sm">NASA FIRMS</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-6 border-t border-slate-200">
          <p className="text-center text-slate-400 text-sm">
            © 2026 Antariksh Drishti
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
