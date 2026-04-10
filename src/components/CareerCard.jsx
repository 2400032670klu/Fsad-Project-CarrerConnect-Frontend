import React from 'react';
import { ChevronRight, Star } from 'lucide-react';

const CareerCard = ({ title, category, description, rating }) => {
  return (
    <div className="group bg-white p-6 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 cursor-pointer flex flex-col h-full">
      <div className="flex items-start justify-between mb-4">
        <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase ${
          category === 'Tech' ? 'bg-blue-50 text-blue-600' : 
          category === 'Business' ? 'bg-emerald-50 text-emerald-600' :
          'bg-purple-50 text-purple-600'
        }`}>
          {category}
        </span>
        <div className="flex items-center gap-1 text-amber-400">
          <Star size={14} fill="currentColor" />
          <span className="text-xs font-bold text-slate-600">{rating}</span>
        </div>
      </div>

      <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-2">
        {title}
      </h3>
      
      <p className="text-slate-500 text-sm leading-relaxed flex-1">
        {description}
      </p>

      <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-100">
        <span className="text-xs font-semibold text-slate-400">12+ Resources</span>
        <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
          <ChevronRight size={18} />
        </div>
      </div>
    </div>
  );
};

export default CareerCard;
