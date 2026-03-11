import React, { useState, useEffect } from 'react';
import { TrendingUp, Landmark, Briefcase, Trophy, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { ArticleCard } from '../components/ArticleCard';
import { Article } from '../types/database';

const BreakingNewsTicker: React.FC<{ news: Article[] }> = ({ news }) => {
  if (news.length === 0) return null;
  return (
    <div className="bg-white border-b border-slate-200 py-2 overflow-hidden flex items-center">
      <div className="bg-brand-red text-white px-4 py-1 text-xs font-bold uppercase tracking-widest z-10 flex items-center gap-2 whitespace-nowrap">
        <TrendingUp size={14} />
        Breaking
      </div>
      <div className="flex-1 overflow-hidden relative h-6">
        <div className="breaking-news-scroll absolute whitespace-nowrap flex items-center gap-12 text-sm font-medium text-slate-600">
          {news.map((n) => (
            <Link to={`/article/${n.id}`} key={n.id} className="flex items-center gap-2 hover:text-brand-blue">
              <span className="w-2 h-2 bg-brand-red rounded-full"></span>
              {n.title}
            </Link>
          ))}
          {/* Duplicate for seamless loop if needed */}
          {news.map((n) => (
            <Link to={`/article/${n.id}`} key={`dup-${n.id}`} className="flex items-center gap-2 hover:text-brand-blue">
              <span className="w-2 h-2 bg-brand-red rounded-full"></span>
              {n.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export const Home: React.FC = () => {
  const [breakingNews, setBreakingNews] = useState<Article[]>([]);
  const [featuredArticle, setFeaturedArticle] = useState<Article | null>(null);
  const [latestArticles, setLatestArticles] = useState<Article[]>([]);
  const [categoryGroups, setCategoryGroups] = useState<Record<string, Article[]>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      setLoading(true);
      try {
        const [breakingRes, featuredRes, latestRes, allRes] = await Promise.all([
          supabase.from('articles').select('*').eq('is_breaking', true).order('published_date', { ascending: false }).limit(5),
          supabase.from('articles').select('*').eq('is_featured', true).order('published_date', { ascending: false }).limit(1),
          supabase.from('articles').select('*').eq('is_featured', false).eq('is_breaking', false).order('published_date', { ascending: false }).limit(6),
          supabase.from('articles').select('*').order('published_date', { ascending: false })
        ]);

        if (breakingRes.data) setBreakingNews(breakingRes.data);
        if (featuredRes.data && featuredRes.data.length > 0) setFeaturedArticle(featuredRes.data[0]);
        if (latestRes.data) setLatestArticles(latestRes.data);
        
        // Group articles by category for the bottom section
        if (allRes.data) {
          const grouped: Record<string, Article[]> = {};
          allRes.data.forEach(a => {
            if (!grouped[a.category]) grouped[a.category] = [];
            grouped[a.category].push(a);
          });
          setCategoryGroups(grouped);
        }
      } catch (err) {
        console.error("Error fetching home data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-red"></div>
      </div>
    );
  }

  return (
    <div>
      <BreakingNewsTicker news={breakingNews} />

      <main className="flex-grow">
        {/* Hero Section */}
        {featuredArticle && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Link to={`/article/${featuredArticle.id}`} className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-2xl block">
              <div className="aspect-video md:aspect-[21/9] overflow-hidden bg-slate-900">
                {featuredArticle.image_url && (
                   <img
                   src={featuredArticle.image_url}
                   alt={featuredArticle.title}
                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
                   referrerPolicy="no-referrer"
                 />
                )}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 md:p-12 max-w-3xl">
                <span className="inline-block bg-brand-red text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-wider mb-4">
                  {featuredArticle.category}
                </span>
                <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight group-hover:underline">
                  {featuredArticle.title}
                </h1>
                <p className="text-slate-200 text-lg mb-6 line-clamp-2 md:line-clamp-none">
                  {featuredArticle.excerpt}
                </p>
                <div className="flex items-center gap-6 text-slate-300 text-sm">
                  <span className="flex items-center gap-2">
                    <Clock size={16} />
                    {new Date(featuredArticle.published_date).toLocaleDateString()}
                  </span>
                  <span className="font-medium text-white">By {featuredArticle.author}</span>
                </div>
              </div>
            </Link>
          </section>
        )}

        {/* Latest News Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
              <span className="w-2 h-8 bg-brand-red rounded-full"></span>
              Latest News
            </h2>
            <Link to="/search" className="text-brand-blue font-semibold text-sm hover:underline">
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>

        {/* Category Sections */}
        <section className="bg-slate-100 py-16 mt-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              
              {/* Politics */}
              <div>
                <Link to="/category/politics" className="text-xl font-bold mb-6 flex items-center gap-2 text-brand-blue hover:text-brand-red transition-colors w-max">
                  <Landmark size={20} /> Politics
                </Link>
                <div className="space-y-6">
                  {(categoryGroups['Politics'] || []).slice(0, 3).map(a => (
                    <Link to={`/article/${a.id}`} key={a.id} className="flex gap-4 group cursor-pointer bg-white p-3 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                      <div className="w-24 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-slate-200">
                        {a.image_url && <img src={a.image_url} alt={a.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform" /> }
                      </div>
                      <div className="flex flex-col justify-between">
                        <h4 className="font-bold text-sm leading-tight group-hover:text-brand-red transition-colors line-clamp-2">{a.title}</h4>
                        <span className="text-xs text-slate-500">{new Date(a.published_date).toLocaleDateString()}</span>
                      </div>
                    </Link>
                  ))}
                  {(!categoryGroups['Politics'] || categoryGroups['Politics'].length === 0) && (
                     <p className="text-slate-500 text-sm">No recent articles in Politics.</p>
                  )}
                </div>
              </div>

              {/* Business */}
              <div>
                <Link to="/category/business" className="text-xl font-bold mb-6 flex items-center gap-2 text-brand-blue hover:text-brand-red transition-colors w-max">
                  <Briefcase size={20} /> Business
                </Link>
                <div className="space-y-6">
                  {(categoryGroups['Business'] || []).slice(0, 3).map(a => (
                    <Link to={`/article/${a.id}`} key={a.id} className="flex gap-4 group cursor-pointer bg-white p-3 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                      <div className="w-24 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-slate-200">
                        {a.image_url && <img src={a.image_url} alt={a.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform" /> }
                      </div>
                      <div className="flex flex-col justify-between">
                        <h4 className="font-bold text-sm leading-tight group-hover:text-brand-red transition-colors line-clamp-2">{a.title}</h4>
                        <span className="text-xs text-slate-500">{new Date(a.published_date).toLocaleDateString()}</span>
                      </div>
                    </Link>
                  ))}
                  {(!categoryGroups['Business'] || categoryGroups['Business'].length === 0) && (
                     <p className="text-slate-500 text-sm">No recent articles in Business.</p>
                  )}
                </div>
              </div>

              {/* Sports */}
              <div>
                 <Link to="/category/sports" className="text-xl font-bold mb-6 flex items-center gap-2 text-brand-blue hover:text-brand-red transition-colors w-max">
                  <Trophy size={20} /> Sports
                </Link>
                <div className="space-y-6">
                  {(categoryGroups['Sports'] || []).slice(0, 3).map(a => (
                    <Link to={`/article/${a.id}`} key={a.id} className="flex gap-4 group cursor-pointer bg-white p-3 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                       <div className="w-24 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-slate-200">
                        {a.image_url && <img src={a.image_url} alt={a.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform" /> }
                      </div>
                      <div className="flex flex-col justify-between">
                        <h4 className="font-bold text-sm leading-tight group-hover:text-brand-red transition-colors line-clamp-2">{a.title}</h4>
                        <span className="text-xs text-slate-500">{new Date(a.published_date).toLocaleDateString()}</span>
                      </div>
                    </Link>
                  ))}
                  {(!categoryGroups['Sports'] || categoryGroups['Sports'].length === 0) && (
                     <p className="text-slate-500 text-sm">No recent articles in Sports.</p>
                  )}
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
