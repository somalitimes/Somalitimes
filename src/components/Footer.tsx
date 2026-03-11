import React, { useState } from 'react';
import { Globe, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    try {
      const { error } = await supabase.from('subscribers').insert([{ email }]);
      if (error) {
        if (error.code === '23505') {
          // Unique constraint violation
          setStatus('success'); // Already subscribed
        } else {
          throw error;
        }
      } else {
        setStatus('success');
      }
      setEmail('');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <footer className="bg-brand-blue text-white pt-16 pb-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="bg-brand-red p-2 rounded-lg">
                <Globe className="text-white" size={20} />
              </div>
              <span className="text-xl font-bold tracking-tighter font-serif italic">
                somali<span className="text-brand-red">Times</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Your trusted source for independent news, analysis, and storytelling from Somalia and the Horn of Africa.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-blue-800 pb-2">Categories</h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li><Link to="/category/politics" className="hover:text-white transition-colors">Politics</Link></li>
              <li><Link to="/category/business" className="hover:text-white transition-colors">Business & Economy</Link></li>
              <li><Link to="/category/tech" className="hover:text-white transition-colors">Tech & Innovation</Link></li>
              <li><Link to="/category/sports" className="hover:text-white transition-colors">Sports</Link></li>
              <li><Link to="/category/culture%20&%20lifestyle" className="hover:text-white transition-colors">Culture & Lifestyle</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-blue-800 pb-2">Company</h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-blue-800 pb-2">Newsletter</h4>
            <p className="text-slate-400 text-sm mb-4">Get the latest headlines delivered to your inbox.</p>
            <form onSubmit={handleSubscribe} className="flex">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="bg-blue-900 border-none rounded-l-lg py-2 px-4 text-sm w-full focus:ring-1 focus:ring-brand-red text-white"
              />
              <button 
                type="submit" 
                disabled={status === 'loading'}
                className="bg-brand-red hover:bg-red-700 disabled:bg-red-900 px-4 py-2 rounded-r-lg transition-colors"
              >
                {status === 'loading' ? '...' : 'Join'}
              </button>
            </form>
            {status === 'success' && <p className="text-green-400 text-xs mt-2">Thanks for subscribing!</p>}
            {status === 'error' && <p className="text-red-400 text-xs mt-2">Error subscribing. Try again.</p>}
            
            <div className="flex gap-4 mt-6">
              <Facebook className="text-slate-400 hover:text-white cursor-pointer" size={20} />
              <Twitter className="text-slate-400 hover:text-white cursor-pointer" size={20} />
              <Instagram className="text-slate-400 hover:text-white cursor-pointer" size={20} />
              <Youtube className="text-slate-400 hover:text-white cursor-pointer" size={20} />
            </div>
          </div>
        </div>

        <div className="border-t border-blue-800 pt-8 text-center text-slate-500 text-xs">
          <p>© {new Date().getFullYear()} somaliTimes. All rights reserved. Designed for the Somali community.</p>
        </div>
      </div>
    </footer>
  );
};
