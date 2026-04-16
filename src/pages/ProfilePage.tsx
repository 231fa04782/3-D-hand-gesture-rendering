import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/src/components/Navigation';
import { motion } from 'motion/react';
import { User, Mail, Shield, Calendar, Box, LogOut, Camera, Edit3 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { clearAuthToken } from '../lib/api';

export const ProfilePage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<{name: string, email: string} | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    clearAuthToken();
    localStorage.removeItem('user');
    window.location.href = '/';
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-black">
      <Sidebar />
      <main className="pl-64 pt-24 min-h-screen">
        <div className="max-w-4xl mx-auto px-8 py-12">
          
          <header className="mb-12">
            <h1 className="text-4xl font-bold mb-2">Profile Settings</h1>
            <p className="text-white/50 text-lg">Manage your account and preferences.</p>
          </header>

          <div className="grid grid-cols-1 gap-8">
            {/* Main Profile Card */}
            <section className="glass-panel p-8 border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-neon-cyan/5 blur-[80px] rounded-full -mr-32 -mt-32 transition-colors group-hover:bg-neon-cyan/10" />
              
              <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                <div className="relative">
                  <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-neon-cyan/20 to-neon-blue/20 flex items-center justify-center border border-white/10 overflow-hidden">
                    <User className="w-16 h-16 text-neon-cyan" />
                  </div>
                  <button className="absolute -bottom-2 -right-2 p-2 bg-neon-cyan text-black rounded-xl hover:scale-110 transition-transform shadow-lg shadow-neon-cyan/20">
                    <Camera className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex-1 text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                    <h2 className="text-3xl font-bold">{user.name}</h2>
                    <span className="px-2 py-0.5 rounded-md bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan text-[10px] font-bold uppercase tracking-widest">Pro Account</span>
                  </div>
                  <p className="text-white/50 flex items-center justify-center md:justify-start gap-2 mb-6">
                    <Mail className="w-4 h-4" />
                    {user.email}
                  </p>
                  
                  <div className="flex items-center justify-center md:justify-start gap-4">
                    <button className="px-6 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-bold hover:bg-white/10 transition-all flex items-center gap-2">
                      <Edit3 className="w-4 h-4" /> Edit Profile
                    </button>
                    <button 
                      onClick={handleLogout}
                      className="px-6 py-2 bg-red-500/10 border border-red-500-20 rounded-xl text-sm font-bold text-red-500 hover:bg-red-500 hover:text-white transition-all flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Account Security */}
              <section className="space-y-6">
                <h3 className="text-xl font-bold px-1">Security & Access</h3>
                <div className="glass-panel p-6 border-white/5 space-y-4">
                   <SecurityItem 
                     icon={<Shield className="text-neon-cyan" />} 
                     title="Two-Factor Auth" 
                     description="Secure your account"
                     status="Disabled" 
                   />
                   <div className="h-px bg-white/5" />
                   <SecurityItem 
                     icon={<Calendar className="text-neon-purple" />} 
                     title="Last Login" 
                     description="Today at 3:42 PM"
                     status="Security Check" 
                   />
                </div>
              </section>

              {/* Usage Stats */}
              <section className="space-y-6">
                <h3 className="text-xl font-bold px-1">Workspace Stats</h3>
                <div className="glass-panel p-6 border-white/5 space-y-4">
                   <StatRow icon={<Box className="text-neon-blue" />} label="Stored Models" value="24 Assets" />
                   <div className="h-px bg-white/5" />
                   <StatRow icon={<User className="text-neon-cyan" />} label="Total Sessions" value="156" />
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const SecurityItem = ({ icon, title, description, status }: { icon: React.ReactNode; title: string, description: string, status: string }) => (
  <div className="flex items-center justify-between group cursor-pointer">
    <div className="flex items-center gap-4">
      <div className="p-2.5 rounded-xl bg-white/5 group-hover:bg-white/10 transition-colors">
        {icon}
      </div>
      <div>
        <p className="text-sm font-bold">{title}</p>
        <p className="text-xs text-white/40">{description}</p>
      </div>
    </div>
    <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">{status}</span>
  </div>
);

const StatRow = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-4">
       <div className="p-2.5 rounded-xl bg-white/5">
         {icon}
       </div>
       <p className="text-sm font-medium text-white/70">{label}</p>
    </div>
    <p className="text-sm font-bold text-neon-cyan">{value}</p>
  </div>
);
