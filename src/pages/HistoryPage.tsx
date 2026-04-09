import React from 'react';
import { Sidebar } from '@/src/components/Navigation';
import { Clock, Calendar, Box, ChevronRight, Filter } from 'lucide-react';

export const HistoryPage = () => {
  const history = [
    { id: 1, model: 'Cyberpunk Helmet', date: 'Oct 24, 2023', time: '14:30', duration: '24m', gestures: 452 },
    { id: 2, model: 'Futuristic Drone', date: 'Oct 23, 2023', time: '09:15', duration: '15m', gestures: 210 },
    { id: 3, model: 'Neon Core', date: 'Oct 21, 2023', time: '18:45', duration: '45m', gestures: 890 },
    { id: 4, model: 'Mecha Hand', date: 'Oct 19, 2023', time: '11:20', duration: '12m', gestures: 156 },
  ];

  return (
    <div className="min-h-screen bg-black">
      <Sidebar />
      <main className="pl-64 pt-24 min-h-screen">
        <div className="max-w-6xl mx-auto px-8 py-12">
          <header className="flex items-center justify-between mb-12">
            <div>
              <h1 className="text-4xl font-bold mb-2">Session History</h1>
              <p className="text-white/50">Review your past interactions and performance.</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-bold hover:bg-white/10 transition-all">
              <Filter className="w-4 h-4" /> Filter
            </button>
          </header>

          <div className="glass-panel overflow-hidden border-white/5">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5 bg-white/[0.02]">
                  <th className="px-6 py-4 text-xs font-bold text-white/30 uppercase tracking-widest">Model</th>
                  <th className="px-6 py-4 text-xs font-bold text-white/30 uppercase tracking-widest">Date & Time</th>
                  <th className="px-6 py-4 text-xs font-bold text-white/30 uppercase tracking-widest">Duration</th>
                  <th className="px-6 py-4 text-xs font-bold text-white/30 uppercase tracking-widest">Gestures</th>
                  <th className="px-6 py-4 text-xs font-bold text-white/30 uppercase tracking-widest"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {history.map((item) => (
                  <tr key={item.id} className="group hover:bg-white/[0.01] transition-colors cursor-pointer">
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                          <Box className="w-5 h-5 text-white/30 group-hover:text-neon-cyan transition-colors" />
                        </div>
                        <span className="font-bold">{item.model}</span>
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex flex-col">
                        <span className="text-sm text-white/70">{item.date}</span>
                        <span className="text-xs text-white/30">{item.time}</span>
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-2 text-sm text-white/70">
                        <Clock className="w-4 h-4 text-white/30" />
                        {item.duration}
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <span className="text-sm font-mono text-neon-cyan">{item.gestures}</span>
                    </td>
                    <td className="px-6 py-6 text-right">
                      <button className="px-4 py-2 rounded-lg bg-white/5 text-xs font-bold hover:bg-neon-cyan hover:text-black transition-all">
                        Open Again
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};
