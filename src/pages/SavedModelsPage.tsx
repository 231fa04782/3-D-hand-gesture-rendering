import React from 'react';
import { Sidebar } from '@/src/components/Navigation';
import { Box, Star, MoreVertical, Search, Grid, List } from 'lucide-react';

export const SavedModelsPage = () => {
  const models = [
    { id: 1, name: 'Cyberpunk Helmet', type: 'GLB', size: '12.4 MB', favorite: true },
    { id: 2, name: 'Futuristic Drone', type: 'OBJ', size: '8.1 MB', favorite: false },
    { id: 3, name: 'Neon Core', type: 'GLTF', size: '4.2 MB', favorite: true },
    { id: 4, name: 'Mecha Hand', type: 'GLB', size: '15.7 MB', favorite: false },
    { id: 5, name: 'Orbital Station', type: 'GLB', size: '24.1 MB', favorite: false },
    { id: 6, name: 'Plasma Rifle', type: 'OBJ', size: '6.8 MB', favorite: true },
  ];

  return (
    <div className="min-h-screen bg-black">
      <Sidebar />
      <main className="pl-64 pt-24 min-h-screen">
        <div className="max-w-6xl mx-auto px-8 py-12">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <h1 className="text-4xl font-bold mb-2">Saved Models</h1>
              <p className="text-white/50">Manage and organize your 3D asset library.</p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type="text"
                  placeholder="Search models..."
                  className="bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-neon-cyan transition-all w-64"
                />
              </div>
              <div className="flex items-center bg-white/5 border border-white/10 rounded-lg p-1">
                <button className="p-1.5 bg-white/10 rounded-md text-white">
                  <Grid className="w-4 h-4" />
                </button>
                <button className="p-1.5 text-white/30 hover:text-white transition-colors">
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {models.map((model) => (
              <div key={model.id} className="glass-panel group overflow-hidden border-white/5 hover:border-neon-cyan/30 transition-all">
                <div className="aspect-square bg-white/[0.02] flex items-center justify-center relative">
                   <Box className="w-24 h-24 text-white/5 group-hover:text-neon-cyan/20 transition-all group-hover:scale-110" />
                   <div className="absolute top-4 right-4">
                      <button className={model.favorite ? "text-neon-cyan" : "text-white/20 hover:text-white transition-colors"}>
                         <Star className="w-5 h-5" fill={model.favorite ? "currentColor" : "none"} />
                      </button>
                   </div>
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                      <button className="w-full py-3 bg-neon-cyan text-black font-bold rounded-xl text-sm">
                         Open in Demo
                      </button>
                   </div>
                </div>
                <div className="p-6 flex items-center justify-between">
                   <div>
                      <h4 className="font-bold mb-1">{model.name}</h4>
                      <div className="flex items-center gap-2 text-[10px] font-bold text-white/30 uppercase tracking-widest">
                         <span>{model.type}</span>
                         <div className="w-1 h-1 rounded-full bg-white/10" />
                         <span>{model.size}</span>
                      </div>
                   </div>
                   <button className="p-2 text-white/30 hover:text-white transition-colors">
                      <MoreVertical className="w-5 h-5" />
                   </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};
