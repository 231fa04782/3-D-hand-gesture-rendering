import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/src/components/Navigation';
import { Clock, Box, Filter, Loader2, Trash2 } from 'lucide-react';
import { apiCall } from '../lib/api';

import { useNavigate } from 'react-router-dom';

export const HistoryPage = () => {
  const [sessions, setSessions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const res = await apiCall('/sessions');
        if (res.success) {
          setSessions(res.sessions);
        }
      } catch (err) {
        console.error('Failed to fetch sessions', err);
      } finally {
        setLoading(false);
      }
    };
    fetchSessions();
  }, []);

  const handleOpenSession = (item: any) => {
    navigate('/demo', { state: { 
      modelUrl: item.modelUrl, 
      transform: item.transform,
      sessionTitle: item.title 
    } });
  };

  const handleDeleteSession = async (id: string) => {
    if (!confirm('Permanently delete this session?')) return;
    try {
      await apiCall(`/sessions/${id}`, { method: 'DELETE' });
      setSessions(sessions.filter(s => s._id !== id));
    } catch (err) {
      alert('Failed to delete session');
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <Sidebar />
      <main className="pl-64 pt-24 min-h-screen">
        <div className="max-w-6xl mx-auto px-8 py-12">
          <header className="flex items-center justify-between mb-12">
            <div>
              <h1 className="text-4xl font-bold mb-2">Session History</h1>
              <p className="text-white/50">Review your past interactions and saved models.</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-bold hover:bg-white/10 transition-all">
              <Filter className="w-4 h-4" /> Filter
            </button>
          </header>

          <div className="glass-panel overflow-hidden border-white/5">
            {loading ? (
              <div className="flex flex-col items-center py-20 gap-4">
                <Loader2 className="w-10 h-10 text-neon-cyan animate-spin" />
                <p className="text-white/30 text-sm font-medium animate-pulse">Retrieving your workspace history...</p>
              </div>
            ) : sessions.length === 0 ? (
              <div className="py-20 text-center">
                <p className="text-white/30 italic">No saved sessions found. Upload a model in the Demo to start tracking.</p>
              </div>
            ) : (
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/5 bg-white/[0.02]">
                    <th className="px-6 py-4 text-xs font-bold text-white/30 uppercase tracking-widest">Session Title</th>
                    <th className="px-6 py-4 text-xs font-bold text-white/30 uppercase tracking-widest">Date & Time</th>
                    <th className="px-6 py-4 text-xs font-bold text-white/30 uppercase tracking-widest">Status</th>
                    <th className="px-6 py-4 text-xs font-bold text-white/30 uppercase tracking-widest"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {sessions.map((item) => (
                    <tr 
                      key={item._id} 
                      className="group hover:bg-white/[0.01] transition-colors cursor-pointer"
                      onClick={() => handleOpenSession(item)}
                    >
                      <td className="px-6 py-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                            <Box className="w-5 h-5 text-white/30 group-hover:text-neon-cyan transition-colors" />
                          </div>
                          <span className="font-bold">{item.title}</span>
                        </div>
                      </td>
                      <td className="px-6 py-6">
                        <div className="flex flex-col">
                          <span className="text-sm text-white/70">{new Date(item.createdAt).toLocaleDateString()}</span>
                          <span className="text-xs text-white/30">{new Date(item.createdAt).toLocaleTimeString()}</span>
                        </div>
                      </td>
                      <td className="px-6 py-6">
                        <div className="flex items-center gap-2 text-sm text-white/70">
                          <Clock className="w-4 h-4 text-white/30" />
                          Saved
                        </div>
                      </td>
                      <td className="px-6 py-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button 
                            onClick={(e) => { e.stopPropagation(); handleOpenSession(item); }}
                            className="px-4 py-2 rounded-lg bg-white/5 text-xs font-bold hover:bg-neon-cyan hover:text-black transition-all"
                          >
                            Open Session
                          </button>
                          <button 
                            onClick={(e) => { e.stopPropagation(); handleDeleteSession(item._id); }}
                            className="p-2 rounded-lg bg-white/5 text-red-500/50 hover:bg-red-500 hover:text-white transition-all group"
                            title="Delete Session"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

            )}
          </div>
        </div>
      </main>
    </div>
  );
};

