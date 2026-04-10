import React, { useState } from 'react';
import axios from 'axios';
import { Check, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';

const SkillWizard = () => {
  const [step, setStep] = useState(1);
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [isFinished, setIsFinished] = useState(false);
  const [loading, setLoading] = useState(false);
  const totalSteps = 3;

  const handleNext = () => {
    if (step === totalSteps) {
      handleFinish();
    } else {
      setStep((s) => Math.min(s + 1, totalSteps));
    }
  };

  const handlePrev = () => setStep((s) => Math.max(s - 1, 1));

  const toggleSkill = (skill) => {
    setSelectedSkills(prev => 
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  const handleFinish = async () => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    
    if (!user.username) {
      alert('Your session has expired. Please log out and log back in to save your profile.');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`http://localhost:8086/api/auth/profile/skills`, { 
        username: user.username,
        skills: selectedSkills.join(', ') 
      });
      // Update local storage with new user data
      localStorage.setItem('user', JSON.stringify(response.data));
      setIsFinished(true);
    } catch (err) {
      console.error('Failed to save profile:', err);
      const errorMsg = err.response?.data || err.message || 'Unknown error';
      alert(`Could not save profile: ${errorMsg}. Please try logging out and back in.`);
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { 
      title: 'Core Interests', 
      description: 'What fields excite you the most?',
      options: ['Software Engineering', 'Data Science', 'Design & UX', 'Marketing'] 
    },
    { 
      title: 'Technical Skills', 
      description: 'What tools and languages do you know?',
      options: ['JavaScript', 'Python', 'React', 'Git', 'Java', 'SQL', 'Node.js', 'Typescript'] 
    },
    { 
      title: 'Soft Skills', 
      description: 'How do you collaborate and lead?',
      options: ['Leadership', 'Communication', 'Problem Solving', 'Public Speaking'] 
    }
  ];

  if (isFinished) {
    return (
      <div className="bg-white rounded-3xl border border-emerald-100 shadow-xl shadow-emerald-500/5 overflow-hidden p-12 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mx-auto mb-6">
          <Check size={40} strokeWidth={3} />
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Profile Completed!</h2>
        <p className="text-slate-500 mb-8 max-w-sm mx-auto font-medium">Your career profile has been updated. We've tailored your resources based on your skills.</p>
        <button 
          onClick={() => window.location.reload()} 
          className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg flex items-center gap-2 mx-auto"
        >
          Explore Personalized Resources
          <ArrowRight size={18} />
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-blue-100 shadow-xl shadow-blue-500/5 overflow-hidden transition-all duration-300">
      <div className="flex bg-slate-50 border-b border-slate-100 px-8 py-4">
        {steps.map((s, i) => (
          <div key={i} className="flex-1 flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
              step > i + 1 ? 'bg-emerald-500 text-white' : 
              step === i + 1 ? 'bg-blue-600 text-white ring-4 ring-blue-500/20' : 
              'bg-slate-200 text-slate-500'
            }`}>
              {step > i + 1 ? <Check size={14} /> : i + 1}
            </div>
            <div className="hidden md:block">
              <p className={`text-xs font-bold uppercase tracking-wider ${step >= i + 1 ? 'text-slate-900' : 'text-slate-400'}`}>
                Step {i + 1}
              </p>
              <p className="text-[10px] text-slate-500 font-medium">{s.title}</p>
            </div>
            {i < totalSteps - 1 && <div className="flex-1 h-px bg-slate-200 mx-4"></div>}
          </div>
        ))}
      </div>

      <div className="p-10 text-center">
        <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mx-auto mb-6">
          <Sparkles size={28} />
        </div>
        
        <h2 className="text-2xl font-bold text-slate-900 mb-2">{steps[step-1].title}</h2>
        <p className="text-slate-500 mb-8 max-w-sm mx-auto">{steps[step-1].description}</p>

        <div className="max-w-xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            {steps[step-1].options.map((item) => (
              <button
                key={item}
                onClick={() => toggleSkill(item)}
                className={`flex items-center justify-between p-4 rounded-xl border transition-all duration-200 group ${
                  selectedSkills.includes(item)
                    ? 'border-blue-500 bg-blue-50/50 ring-1 ring-blue-500'
                    : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'
                }`}
              >
                <span className={`font-semibold transition-colors ${
                  selectedSkills.includes(item) ? 'text-blue-700' : 'text-slate-700'
                }`}>
                  {item}
                </span>
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                  selectedSkills.includes(item)
                    ? 'bg-blue-600 border-blue-600 text-white scale-110'
                    : 'border-slate-300 group-hover:border-blue-400'
                }`}>
                  {selectedSkills.includes(item) && <Check size={12} strokeWidth={3} />}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-slate-50 border-t border-slate-100 p-6 flex justify-between">
        <button 
          onClick={handlePrev}
          disabled={step === 1}
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-slate-500 hover:bg-white hover:text-slate-900 transition-all disabled:opacity-0"
        >
          <ArrowLeft size={18} />
          Back
        </button>
        
        <button 
          onClick={handleNext}
          className="bg-blue-600 text-white px-8 py-2.5 rounded-xl font-bold hover:bg-blue-700 hover:scale-105 transition-all shadow-lg shadow-blue-500/25 flex items-center gap-2"
        >
          {step === totalSteps ? 'Finish Profile' : 'Continue'}
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default SkillWizard;
