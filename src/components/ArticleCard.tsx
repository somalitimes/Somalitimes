import React from 'react';
import { Clock, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';

interface ArticleCardProps {
  article: any; // Using any for rough prototyping before extracting types
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  const publishedDate = article.published_date 
    ? formatDistanceToNow(new Date(article.published_date), { addSuffix: true })
    : 'Unknown date';

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-slate-100 flex flex-col h-full"
    >
      <Link to={`/article/${article.id}`} className="block aspect-video overflow-hidden">
        {article.image_url ? (
           <img
           src={article.image_url}
           alt={article.title}
           className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
           referrerPolicy="no-referrer"
         />
        ) : (
          <div className="w-full h-full bg-slate-200 flex items-center justify-center">
            <span className="text-slate-400">No image</span>
          </div>
        )}
      </Link>
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center justify-between mb-3">
          <Link to={`/category/${article.category.toLowerCase()}`} className="text-brand-red text-xs font-bold uppercase tracking-wider hover:underline z-10">
            {article.category}
          </Link>
          <span className="text-slate-400 text-xs flex items-center gap-1">
            <Clock size={12} />
            {publishedDate}
          </span>
        </div>
        <Link to={`/article/${article.id}`}>
          <h3 className="text-xl font-bold text-slate-900 mb-2 leading-snug hover:text-brand-blue transition-colors">
            {article.title}
          </h3>
          <p className="text-slate-600 text-sm line-clamp-3 mb-4">
            {article.excerpt}
          </p>
        </Link>
        <div className="mt-auto">
          <Link to={`/article/${article.id}`} className="text-brand-blue font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all w-max">
            Read More <ChevronRight size={16} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
