import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { User, Mail, Shield, Award, Edit3, Save, CheckCircle, TrendingUp, Calendar, BookOpen } from 'lucide-react';

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    email: '',
    skills: ''
  });
  const [stats, setStats] = useState({
    appointments: 0,
    paths: 0
  });

  const loggedInUser = JSON.parse(localStorage.getItem('user') || '{}');
  const username = loggedInUser.username;

  useEffect(() => {
    fetchProfile();
    fetchStats();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await axios.get(`http://localhost:8086/api/auth/profile/${username}`);
      setProfile(response.data);
      setEditData({
        email: response.data.email,
        skills: response.data.skills || ''
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      // Fetch appointments count
      const aptRes = await axios.get(`http://localhost:8086/api/appointments/student/${loggedInUser.id || 1}`);
      // Fetch career paths (simulated or real count)
      setStats({
        appointments: aptRes.data.length,
        paths: 8 // Sample static count for paths
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put('http://localhost:8086/api/auth/profile', {
        username: username,
        email: editData.email,
        skills: editData.skills
      });
      setProfile(response.data);
      setIsEditing(false);
      // Update local storage if needed
      localStorage.setItem('user', JSON.stringify(response.data));
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[calc(100vh-64px)] bg-slate-50">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="p-8 bg-slate-50 min-h-[calc(100vh-64px)] overflow-y-auto">
      <div className="max-w-5xl mx-auto">
        <header className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-600 rounded-xl text-white">
              <User size={24} />
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Your Profile</h1>
          </div>
          <p className="text-slate-500 font-medium ml-12">Manage your personal information and career interests.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm sticky top-24">
              <div className="h-32 bg-gradient-to-br from-blue-500 to-indigo-600"></div>
              <div className="px-6 pb-8 -mt-12 text-center text-ellipsis">
                <div className="inline-flex p-1 bg-white rounded-2xl shadow-xl mb-4">
                  <div className="w-20 h-20 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 font-bold text-3xl">
                    {profile.username.charAt(0).toUpperCase()}
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-1">{profile.username}</h2>
                <div className="flex items-center justify-center gap-2 text-slate-500 text-sm font-medium mb-6">
                  <Shield size={14} className="text-blue-500" />
                  <span className="capitalize">{profile.role.toLowerCase()}</span>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-100">
                  <div className="text-center">
                    <p className="text-2xl font-black text-slate-900">{stats.appointments}</p>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Sessions</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-black text-slate-900">{stats.paths}</p>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Paths</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Details Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                  <div className="w-1.5 h-6 bg-blue-600 rounded-full"></div>
                  Account Details
                </h3>
                {!isEditing && (
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="flex items-center gap-2 px-4 py-2 text-blue-600 bg-blue-50 hover:bg-blue-100 font-bold rounded-xl transition-all"
                  >
                    <Edit3 size={18} />
                    Edit Profile
                  </button>
                )}
              </div>

              {isEditing ? (
                <form onSubmit={handleUpdate} className="space-y-6 animate-in fade-in duration-500">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-600 ml-1 flex items-center gap-2">
                      <Mail size={14} /> Email Address
                    </label>
                    <input 
                      type="email" 
                      value={editData.email}
                      onChange={(e) => setEditData({...editData, email: e.target.value})}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-600 ml-1 flex items-center gap-2">
                      <Award size={14} /> Skills & Interests
                    </label>
                    <textarea 
                      value={editData.skills}
                      onChange={(e) => setEditData({...editData, skills: e.target.value})}
                      placeholder="e.g. React, Java, UI Design..."
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium min-h-[120px]"
                    />
                    <p className="text-[10px] text-slate-400 font-medium ml-1">Separate skills with commas.</p>
                  </div>

                  <div className="flex justify-end gap-4 pt-4">
                    <button 
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-6 py-3 font-bold text-slate-500 hover:bg-slate-100 rounded-xl transition-all"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      className="flex items-center gap-2 px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg"
                    >
                      <Save size={18} />
                      Save Changes
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-8 animate-in fade-in duration-500">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Registration Email</span>
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <Mail size={20} className="text-blue-500" />
                      <span className="font-bold text-slate-700">{profile.email}</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Current Expertise</span>
                    <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                      {profile.skills ? (
                        <div className="flex flex-wrap gap-2">
                          {profile.skills.split(',').map((skill, index) => (
                            <span key={index} className="px-3 py-1.5 bg-white text-blue-600 border border-blue-100 text-sm font-bold rounded-lg shadow-sm">
                              {skill.trim()}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p className="text-slate-400 italic text-sm">No skills added yet.</p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Recent Activity Section */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
              <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <div className="w-1.5 h-6 bg-emerald-500 rounded-full"></div>
                Profile Highlights
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center gap-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-emerald-600 shadow-sm">
                    <TrendingUp size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-emerald-600/70 uppercase">Progress</p>
                    <p className="text-sm font-black text-emerald-900">Advanced Student</p>
                  </div>
                </div>
                <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl flex items-center gap-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-indigo-600 shadow-sm">
                     <CheckCircle size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-indigo-600/70 uppercase">Account Status</p>
                    <p className="text-sm font-black text-indigo-900">Verified Member</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
