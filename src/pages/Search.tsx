import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { ArticleCard } from '../components/ArticleCard';
import { Article } from '../types/database';

export const Search: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);
  const [inputValue, setInputValue] = useState(query);

  const performSearch = async (searchQuery: string) => {
    if (!searchQuery) {
      setArticles([]);
      return;
    }
    
    setLoading(true);
    // Basic ilike search on title or excerpt
    const { data, error } = await supabase
      .from('articles')
      .select('*')
      .or(`title.ilike.%${searchQuery}%,excerpt.ilike.%${searchQuery}%,content.ilike.%${searchQuery}%`)
      .order('published_date', { ascending: false });

    if (!error && data) {
      setArticles(data);
    } else {
      console.error("Search error:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    performSearch(query);
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams({ q: inputValue });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow">
      
      <div className="max-w-2xl mx-auto text-center mb-12">
         <h1 className="text-3xl font-bold text-slate-900 mb-6 font-serif">Search News</h1>
         <form onSubmit={handleSearch} className="relative shadow-sm rounded-full overflow-hidden border border-slate-300">
           <input
             type="text"
             value={inputValue}
             onChange={(e) => setInputValue(e.target.value)}
             placeholder="Search somaliTimes..."
             className="w-full py-4 pl-6 pr-14 outline-none focus:ring-2 focus:ring-brand-blue"
           />
           <button type="submit" className="absolute right-0 top-0 h-full px-5 bg-brand-blue text-white hover:bg-blue-800 transition-colors">
              <SearchIcon size={20} />
           </button>
         </form>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-32">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-brand-red"></div>
        </div>
      ) : query && articles.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 rounded-2xl">
          <h2 className="text-2xl font-semibold text-slate-400">No results found for "{query}"</h2>
        </div>
      ) : articles.length > 0 ? (
        <div>
           <div className="mb-6 border-b pb-2 flex justify-between items-end">
             <h2 className="font-medium text-slate-600">Showing results for <strong>"{query}"</strong></h2>
             <span className="text-slate-500 text-sm">{articles.length} result(s)</span>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {articles.map((article) => (
               <ArticleCard key={article.id} article={article} />
             ))}
           </div>
        </div>
      ) : null}
    </div>
  );
};
