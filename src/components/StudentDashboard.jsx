import React, { useEffect, useState } from 'react';
import axios from 'axios';
import CareerCard from './CareerCard';
import SkillWizard from './SkillWizard';
import { Sparkles, TrendingUp, Filter } from 'lucide-react';

const StudentDashboard = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const response = await axios.get('http://localhost:8086/api/career-resources');
        // Filter for Recommended Career Paths
        const careerPaths = response.data.filter(res => 
          ['Tech', 'Design', 'Business'].includes(res.category)
        );
        setResources(careerPaths.slice(0, 4)); // Only show top 4 on dashboard
      } catch (error) {
        console.error('Error fetching resources:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchResources();
  }, []);

  return (
    <main className="flex-1 p-8 bg-slate-50 min-h-[calc(100vh-64px)]">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="text-blue-600" size={24} />
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Student Dashboard</h1>
          </div>
          <p className="text-slate-500 font-medium ml-9">Welcome back, Harit! Here's what we found for your skills.</p>
        </header>

        {/* Skill Wizard Section */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <div className="w-1.5 h-6 bg-blue-600 rounded-full"></div>
              Career Profile Wizard
            </h2>
            <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-widest">Action Required</span>
          </div>
          <SkillWizard />
        </section>

        {/* Recommended Career Paths */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <div className="w-1.5 h-6 bg-emerald-500 rounded-full"></div>
              Recommended Career Paths
            </h2>
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-white transition-all">
                <Filter size={16} />
                Filter
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-lg">
                <TrendingUp size={16} />
                View Reports
              </button>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-64 bg-slate-100 animate-pulse rounded-2xl border border-slate-200"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resources.map(path => (
                <CareerCard 
                  key={path.id}
                  title={path.title}
                  category={path.category}
                  description={path.description}
                  rating={path.rating}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default StudentDashboard;
