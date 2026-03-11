import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { ArticleCard } from '../components/ArticleCard';
import { Article } from '../types/database';

export const Category: React.FC = () => {
  const { name } = useParams<{ name: string }>();
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  // Capitalize properly: tech -> Tech, culture%20&%20lifestyle -> Culture & Lifestyle
  const categoryName = name ? decodeURIComponent(name).replace(/\b\w/g, c => c.toUpperCase()) : 'Category';

  useEffect(() => {
    const fetchArticles = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('articles')
        .select('*')
        .ilike('category', `%${categoryName}%`)
        .order('published_date', { ascending: false });

      if (!error && data) {
        setArticles(data);
      } else {
        console.error("Error fetching category:", error);
      }
      setLoading(false);
    };
    
    fetchArticles();
  }, [categoryName]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow">
      <div className="flex items-center justify-between mb-8 border-b pb-4">
        <h1 className="text-3xl font-bold text-slate-900 font-serif flex items-center gap-3">
          <span className="w-3 h-8 bg-brand-red rounded-sm"></span>
          {categoryName} News
        </h1>
      </div>

      {loading ? (
         <div className="flex justify-center items-center h-64">
           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-red"></div>
         </div>
      ) : articles.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 rounded-2xl">
          <h2 className="text-2xl font-semibold text-slate-400">No articles found in this category.</h2>
          <Link to="/" className="text-brand-blue mt-4 inline-block hover:underline">Back to Home</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  );
};
