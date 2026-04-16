import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/src/components/Navigation';
import { Box, Clock, Zap, Plus, ArrowUpRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { apiCall } from '../lib/api';

export const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<{name: string, email: string} | null>(null);
  const [models, setModels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }

        const res = await apiCall('/models');
        if (res.success) {
          setModels(res.models);
        }
      } catch (err) {
        console.error('Failed to grab dashboard data', err);
        // if token is invalid or missing, user gets booted
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, [navigate]);

  const handleOpenDemo = (url: string) => {
    navigate('/demo', { state: { modelUrl: url } });
  };


  return (
    <div className="min-h-screen bg-black">
      <Sidebar />
      <main className="pl-64 pt-24 min-h-screen">
        <div className="max-w-6xl mx-auto px-8 py-12">
          <header className="flex items-center justify-between mb-12">
            <div>
              <h1 className="text-4xl font-bold mb-2">Welcome back, {user?.name || 'Explorer'}</h1>
              <p className="text-white/50 text-lg">Your workspace is ready for interaction.</p>
            </div>
            <Link
              to="/demo"
              className="flex items-center gap-2 px-6 py-3 bg-neon-cyan text-black font-bold rounded-xl hover:scale-105 transition-transform"
            >
              <Plus className="w-5 h-5" /> New Session
            </Link>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <StatCard icon={<Box className="text-neon-cyan" />} label="Total Models" value={models.length.toString()} />
            <StatCard icon={<Clock className="text-neon-purple" />} label="Session Time" value="1.2h" />
            <StatCard icon={<Zap className="text-neon-blue" />} label="Gestures Used" value="340" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Recent Models</h2>
                <Link to="/saved-models" className="text-sm text-neon-cyan font-bold hover:underline">View All</Link>
              </div>
              <div className="space-y-4">
                {models.length === 0 && !loading && (
                  <p className="text-white/40 text-sm">No models uploaded yet.</p>
                )}
                {models.slice(0, 5).map(m => (
                  <ModelItem 
                    key={String(m._id)} 
                    name={String(m.name)} 
                    date={new Date(m.createdAt).toLocaleDateString()} 
                    type={String((m.name.split('.').pop() || 'Unknown').toUpperCase())} 
                    onClick={() => handleOpenDemo(m.url)}
                  />
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Quick Actions</h2>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Link to="/demo">
                  <ActionCard title="Upload Model" description="Import new 3D assets" />
                </Link>
                <ActionCard title="Tutorials" description="Master gesture controls" />
                <ActionCard title="Settings" description="Configure tracking" />
                <ActionCard title="Community" description="Share your sessions" />
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => (
  <div className="glass-panel p-6 border-white/5">
    <div className="flex items-center gap-4">
      <div className="p-3 rounded-xl bg-white/5">
        {icon}
      </div>
      <div>
        <p className="text-xs font-bold text-white/30 uppercase tracking-widest">{label}</p>
        <p className="text-2xl font-bold mt-1">{value}</p>
      </div>
    </div>
  </div>
);

const ModelItem: React.FC<{ name: string; date: string; type: string; onClick: () => void }> = ({ name, date, type, onClick }) => (
  <div 
    onClick={onClick}
    className="glass-panel p-4 flex items-center justify-between group hover:border-white/20 transition-all cursor-pointer"
  >
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center">
        <Box className="w-6 h-6 text-white/30 group-hover:text-neon-cyan transition-colors" />
      </div>
      <div>
        <h4 className="font-bold truncate max-w-[200px]">{name}</h4>
        <p className="text-xs text-white/40">{date} • {type}</p>
      </div>
    </div>
    <button className="p-2 rounded-lg hover:bg-white/5 text-white/30 hover:text-white transition-all">
      <ArrowUpRight className="w-5 h-5" />
    </button>
  </div>
);


const ActionCard: React.FC<{ title: string; description: string }> = ({ title, description }) => (
  <div className="glass-panel p-6 hover:bg-white/5 transition-all cursor-pointer border-white/5 group">
    <h4 className="font-bold mb-1 group-hover:text-neon-cyan transition-colors">{title}</h4>
    <p className="text-xs text-white/40">{description}</p>
  </div>
);
