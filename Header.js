import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FileText, Sparkles, BarChart3 } from 'lucide-react';

function Header() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-indigo-600 p-2 rounded-lg group-hover:bg-indigo-700 transition-colors">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-800">
              Resume<span className="text-indigo-600">Tailor</span>
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-1">
            <Link
              to="/"
              className={`px-4 py-2 rounded-lg transition-all duration-200 flex items-center space-x-2 ${
                isActive('/')
                  ? 'bg-indigo-100 text-indigo-700 font-semibold'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Home</span>
            </Link>

            <Link
              to="/tailor"
              className={`px-4 py-2 rounded-lg transition-all duration-200 flex items-center space-x-2 ${
                isActive('/tailor')
                  ? 'bg-indigo-100 text-indigo-700 font-semibold'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Tailor Resume</span>
            </Link>

            <Link
              to="/analyze"
              className={`px-4 py-2 rounded-lg transition-all duration-200 flex items-center space-x-2 ${
                isActive('/analyze')
                  ? 'bg-indigo-100 text-indigo-700 font-semibold'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Analyze</span>
            </Link>
          </nav>

          {/* CTA Button */}
          <Link
            to="/tailor"
            className="hidden md:block bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
