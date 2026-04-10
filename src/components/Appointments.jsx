import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Calendar, Clock, User, Plus, CheckCircle, AlertCircle } from 'lucide-react';

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    counselorName: '',
    topic: '',
    date: '',
    time: ''
  });

  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const studentId = user.id || 1;

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const response = await axios.get(`http://localhost:8086/api/appointments/student/${studentId}`);
      setAppointments(response.data);
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8086/api/appointments', {
        ...formData,
        studentId
      });
      setAppointments([...appointments, response.data]);
      setShowForm(false);
      setFormData({ counselorName: '', topic: '', date: '', time: '' });
    } catch (error) {
      console.error('Error booking appointment:', error);
    }
  };

  return (
    <div className="p-8 bg-slate-50 min-h-[calc(100vh-64px)]">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10 flex justify-between items-center">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Calendar className="text-blue-600" size={28} />
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Your Appointments</h1>
            </div>
            <p className="text-slate-500 font-medium ml-9">Manage your counseling sessions and career guidance.</p>
          </div>
          <button 
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg"
          >
            <Plus size={20} />
            Book New Session
          </button>
        </header>

        {showForm && (
          <div className="mb-10 bg-white p-8 rounded-2xl border border-blue-100 shadow-xl animate-in fade-in slide-in-from-top-4 duration-300">
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <div className="w-1.5 h-6 bg-blue-600 rounded-full"></div>
              Book Career Counseling
            </h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Counselor Name</label>
                <input 
                  type="text" 
                  name="counselorName" 
                  value={formData.counselorName}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., Dr. Sarah Wilson"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Discussion Topic</label>
                <input 
                  type="text" 
                  name="topic" 
                  value={formData.topic}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., Resume Review"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Date</label>
                <input 
                  type="date" 
                  name="date" 
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Time</label>
                <input 
                  type="time" 
                  name="time" 
                  value={formData.time}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>
              <div className="md:col-span-2 flex justify-end gap-4 mt-2">
                <button 
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-6 py-3 font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg"
                >
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-24 bg-slate-100 animate-pulse rounded-2xl border border-slate-200"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {appointments.length > 0 ? (
              appointments.map(apt => (
                <div key={apt.id} className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/5 transition-all group flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                      <User size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {apt.topic}
                      </h3>
                      <p className="text-slate-500 text-sm font-medium">Counselor: <span className="text-slate-700">{apt.counselorName}</span></p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-10">
                    <div className="flex flex-col items-end">
                      <div className="flex items-center gap-2 text-slate-700 font-bold">
                        <Calendar size={16} className="text-slate-400" />
                        {apt.date}
                      </div>
                      <div className="flex items-center gap-2 text-slate-500 text-sm font-medium mt-1">
                        <Clock size={14} className="text-slate-400" />
                        {apt.time}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                       {apt.status === 'SCHEDULED' ? (
                         <span className="px-4 py-2 bg-emerald-50 text-emerald-600 text-xs font-bold rounded-full flex items-center gap-2 border border-emerald-100">
                           <CheckCircle size={14} />
                           Upcoming
                         </span>
                       ) : (
                         <span className="px-4 py-2 bg-slate-100 text-slate-500 text-xs font-bold rounded-full flex items-center gap-2">
                           <AlertCircle size={14} />
                           {apt.status}
                         </span>
                       )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-20 text-center bg-white rounded-3xl border border-slate-100 italic text-slate-400 shadow-inner">
                <Calendar size={48} className="mx-auto mb-4 opacity-10" />
                No appointments scheduled yet.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Appointments;
