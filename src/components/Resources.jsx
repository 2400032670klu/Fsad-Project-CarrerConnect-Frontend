import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BookOpen, Search, ExternalLink, Star } from 'lucide-react';

const Resources = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = async () => {
    try {
      const response = await axios.get('http://localhost:8086/api/career-resources');
      // Filter for general learning resources
      const learningResources = response.data.filter(res => 
        res.category === 'Learning' || res.category === 'Materials'
      );
      setResources(learningResources);
    } catch (error) {
      console.error('Error fetching resources:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredResources = resources.filter(res => 
    res.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    res.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 bg-slate-50 min-h-[calc(100vh-64px)]">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <BookOpen className="text-indigo-600" size={28} />
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Learning Resources</h1>
          </div>
          <p className="text-slate-500 font-medium ml-9">High-quality materials to boost your skills and knowledge.</p>
        </header>

        <div className="mb-8">
          <div className="relative max-w-2xl">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search courses, books, articles..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
            />
          </div>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-32 bg-slate-100 animate-pulse rounded-2xl border border-slate-200"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {filteredResources.map(res => (
              <div key={res.id} className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-lg transition-all flex items-center justify-between group">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-2 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-bold uppercase tracking-wider rounded">
                      {res.category}
                    </span>
                    <div className="flex items-center gap-1 text-amber-400">
                      <Star size={12} fill="currentColor" />
                      <span className="text-xs font-bold text-slate-500">{res.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-indigo-600 transition-colors">
                    {res.title}
                  </h3>
                  <p className="text-slate-500 text-sm">{res.description}</p>
                </div>
                
                <a 
                  href={res.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="ml-6 p-4 bg-slate-50 text-slate-400 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-all flex items-center gap-2"
                >
                  <span className="hidden md:inline text-xs font-bold">Access Now</span>
                  <ExternalLink size={18} />
                </a>
              </div>
            ))}
            {filteredResources.length === 0 && (
              <div className="py-20 text-center bg-white rounded-2xl border border-slate-100 italic text-slate-400">
                No resources found matching "{searchTerm}"
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Resources;
