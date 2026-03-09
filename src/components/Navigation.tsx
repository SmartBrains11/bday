import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Heart, Menu, X } from 'lucide-react';

function Navigation() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const handleNavigate = (path: string) => {
    navigate(path);
    setIsOpen(false);
  };

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/journey', label: 'Journey' },
    { path: '/memories', label: 'Memories' },
    { path: '/love-letter', label: 'Letter' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-slate-950/95 to-slate-900/80 backdrop-blur-md border-b border-pink-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
        <button
          onClick={() => handleNavigate('/')}
          className="flex items-center gap-2 group"
        >
          <Heart className="text-pink-400 fill-pink-400 group-hover:scale-110 transition-transform" size={24} />
          <span className="font-bold text-lg sm:text-xl text-white">Our Story</span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => handleNavigate(item.path)}
              className={`px-5 py-2 rounded-full font-semibold text-sm transition-all duration-300 ${
                isActive(item.path)
                  ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-500/50'
                  : 'text-gray-300 hover:text-white hover:bg-pink-500/10'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-gray-300 hover:text-white transition-colors rounded-lg hover:bg-pink-500/10"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 pb-4 pt-1 space-y-1 bg-slate-950/95 backdrop-blur-md border-t border-pink-500/10">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => handleNavigate(item.path)}
              className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                isActive(item.path)
                  ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-500/30'
                  : 'text-gray-300 hover:text-white hover:bg-pink-500/10'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
