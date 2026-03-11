import React, { useState } from 'react';
import { Menu, X, Search, Globe, Landmark, Briefcase, Cpu, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { user, profile, signOut } = useAuth();

  const categories = [
    { name: 'Politics', icon: <Landmark size={18} /> },
    { name: 'Business', icon: <Briefcase size={18} /> },
    { name: 'Tech', icon: <Cpu size={18} /> },
    { name: 'Sports', icon: <Trophy size={18} /> }
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsOpen(false);
    }
  };

  return (
    <nav className="bg-brand-blue text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2" onClick={() => setIsOpen(false)}>
            <div className="bg-brand-red p-2 rounded-lg">
              <Globe className="text-white" size={24} />
            </div>
            <span className="text-2xl font-bold tracking-tighter font-serif italic">
              somali<span className="text-brand-red">Times</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              {categories.map((cat) => (
                <Link
                  key={cat.name}
                  to={`/category/${cat.name.toLowerCase()}`}
                  className="hover:text-brand-red px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2"
                >
                  {cat.icon}
                  {cat.name}
                </Link>
              ))}
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-blue-900 border-none rounded-full py-1.5 px-4 pr-10 text-sm focus:ring-2 focus:ring-brand-red w-48 transition-all focus:w-64"
                />
                <button type="submit" className="absolute right-2 top-1.5 text-blue-400 hover:text-white">
                  <Search size={18} />
                </button>
              </form>
              
              <div className="flex items-center gap-6 ml-4 pl-6 border-l border-blue-800">
                {profile?.role === 'admin' && (
                  <Link to="/admin" className="text-white hover:text-brand-red text-sm font-medium transition-colors">Admin</Link>
                )}
                {user ? (
                   <button onClick={() => { signOut(); navigate('/'); }} className="text-slate-300 hover:text-white text-sm transition-colors">Sign Out</button>
                ) : (
                   <Link to="/login" className="bg-brand-red hover:bg-red-700 px-4 py-1.5 rounded-full text-white text-sm font-medium transition-colors">Sign In</Link>
                )}
              </div>

            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md hover:bg-blue-800 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-blue-950 border-t border-blue-800 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {categories.map((cat) => (
                <Link
                  key={cat.name}
                  to={`/category/${cat.name.toLowerCase()}`}
                  className="block px-3 py-4 rounded-md text-base font-medium hover:bg-blue-900 flex items-center gap-3"
                  onClick={() => setIsOpen(false)}
                >
                  {cat.icon}
                  {cat.name}
                </Link>
              ))}
              <div className="mt-4 px-3 pb-4">
                <form onSubmit={handleSearch} className="relative">
                  <input
                    type="text"
                    placeholder="Search news..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-blue-900 border-none rounded-lg py-2 px-10 text-sm focus:ring-2 focus:ring-brand-red text-white"
                  />
                  <Search className="absolute left-3 top-2.5 text-blue-400" size={16} />
                </form>

                <div className="mt-6 flex flex-col gap-3">
                  {profile?.role === 'admin' && (
                    <Link to="/admin" onClick={() => setIsOpen(false)} className="bg-slate-800 text-center text-white hover:bg-slate-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">Admin Dashboard</Link>
                  )}
                  {user ? (
                    <button onClick={() => { signOut(); setIsOpen(false); navigate('/'); }} className="w-full text-center border border-blue-800 hover:bg-blue-900 px-4 py-2 rounded-lg text-slate-300 hover:text-white text-sm transition-colors">Sign Out</button>
                  ) : (
                    <Link to="/login" onClick={() => setIsOpen(false)} className="w-full text-center bg-brand-red hover:bg-red-700 px-4 py-2 rounded-lg text-white text-sm font-medium transition-colors">Sign In</Link>
                  )}
                </div>

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
