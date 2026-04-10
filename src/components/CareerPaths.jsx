import React, { useEffect, useState } from 'react';
import axios from 'axios';
import CareerCard from './CareerCard';
import { Compass, Filter, Search } from 'lucide-react';

const CareerPaths = () => {
  const [paths, setPaths] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchPaths();
  }, []);

  const fetchPaths = async () => {
    try {
      const response = await axios.get('http://localhost:8086/api/career-resources');
      // Filter for career paths (Tech, Design, Business etc.)
      const careerPaths = response.data.filter(res => 
        ['Tech', 'Design', 'Business'].includes(res.category)
      );
      setPaths(careerPaths);
    } catch (error) {
      console.error('Error fetching career paths:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPaths = paths.filter(path => 
    path.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    path.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 bg-slate-50 min-h-[calc(100vh-64px)]">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <Compass className="text-blue-600" size={28} />
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Explore Career Paths</h1>
          </div>
          <p className="text-slate-500 font-medium ml-9">Discover the right path for your professional growth.</p>
        </header>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search career paths..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm"
            />
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
            <Filter size={18} />
            Filter by Industry
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-64 bg-slate-100 animate-pulse rounded-2xl border border-slate-200"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPaths.map(path => (
              <CareerCard 
                key={path.id}
                title={path.title}
                category={path.category}
                description={path.description}
                rating={path.rating}
              />
            ))}
            {filteredPaths.length === 0 && (
              <div className="col-span-full py-20 text-center">
                <p className="text-slate-400 text-lg">No career paths found matching your search.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CareerPaths;
