import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Clock } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Article } from '../types/database';

export const ArticleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticle = async () => {
      if (!id) return;
      setLoading(true);
      const { data, error } = await supabase
        .from('articles')
        .select('*')
        .eq('id', id)
        .single();
        
      if (!error && data) {
        setArticle(data);
      } else {
        console.error("Error fetching article by id:", error);
      }
      setLoading(false);
    };

    fetchArticle();
  }, [id]);

  if (loading) {
     return (
       <div className="flex justify-center items-center h-screen">
         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-red"></div>
       </div>
     );
  }

  if (!article) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">Article Not Found</h2>
        <p className="text-slate-500 mb-8">The article you are looking for does not exist or has been removed.</p>
        <Link to="/" className="bg-brand-blue text-white py-2 px-6 rounded-lg hover:bg-blue-800 transition-colors">
          Return to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow">
      {/* Category Tag */}
      <Link to={`/category/${article.category.toLowerCase()}`} className="inline-block bg-brand-red text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-wider mb-6">
        {article.category}
      </Link>
      
      {/* Headline */}
      <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6 leading-tight">
        {article.title}
      </h1>
      
      {/* Meta Info */}
      <div className="flex flex-wrap items-center gap-6 text-slate-500 text-sm mb-10 pb-6 border-b border-slate-200">
        <span className="flex items-center gap-2">
          <Clock size={16} />
          {new Date(article.published_date).toLocaleDateString()}
        </span>
        <span className="font-medium text-slate-700">By {article.author}</span>
      </div>

      {/* Image */}
      {article.image_url && (
        <div className="aspect-video w-full rounded-2xl overflow-hidden mb-12 shadow-md">
          <img src={article.image_url} alt={article.title} className="w-full h-full object-cover" />
        </div>
      )}

      {/* Content */}
      <div className="prose prose-lg prose-blue max-w-none">
        {/* We can dangerously set inner HTML if content comes as rich text, or just split by newlines for now */}
        {(article.content || article.excerpt).split('\n').map((paragraph, index) => (
          <p key={index} className="text-slate-800 leading-relaxed mb-6 font-serif">
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
};
