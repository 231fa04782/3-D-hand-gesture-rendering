import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/src/components/Navigation';
import { Box, Star, MoreVertical, Search, Grid, List, Loader2 } from 'lucide-react';
import { apiCall } from '../lib/api';

export const SavedModelsPage = () => {
  const [models, setModels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const navigate = useNavigate();

  const fetchModels = async () => {
    try {
      setLoading(true);
      const res = await apiCall('/models');
      if (res.success) {
        setModels(res.models);
      }
    } catch (err) {
      console.error('Failed to fetch models', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchModels();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this model?')) return;
    try {
      await apiCall(`/models/${id}`, { method: 'DELETE' });
      setModels(models.filter(m => m._id !== id));
      setActiveMenuId(null);
    } catch (err) {
      alert('Failed to delete model');
    }
  };

  const handleOpenDemo = (url: string) => {
    navigate('/demo', { state: { modelUrl: url } });
  };

  const filteredModels = models.filter(m => 
    m.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-black" onClick={() => setActiveMenuId(null)}>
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
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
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

          {loading ? (
             <div className="flex flex-col items-center py-20 gap-4">
                <Loader2 className="w-10 h-10 text-neon-cyan animate-spin" />
                <p className="text-white/30 text-sm font-medium animate-pulse">Accessing asset library...</p>
             </div>
          ) : filteredModels.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-white/30 italic">
                {searchQuery ? 'No models match your search.' : 'No models uploaded yet. Start by adding a model in the Demo page.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredModels.map((model) => (
                <div key={model._id} className="glass-panel group overflow-hidden border-white/5 hover:border-neon-cyan/30 transition-all">
                  <div className="aspect-square bg-white/[0.02] flex items-center justify-center relative">
                    <Box className="w-24 h-24 text-white/5 group-hover:text-neon-cyan/20 transition-all group-hover:scale-110" />
                    <div className="absolute top-4 right-4 z-10">
                        <button className={model.isFavorite ? "text-neon-cyan" : "text-white/20 hover:text-white transition-colors"}>
                          <Star className="w-5 h-5" fill={model.isFavorite ? "currentColor" : "none"} />
                        </button>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                        <button 
                          onClick={() => handleOpenDemo(model.url)}
                          className="w-full py-3 bg-neon-cyan text-black font-bold rounded-xl text-sm transform transition-transform active:scale-95 hover:scale-[1.02]"
                        >
                          Open in Demo
                        </button>
                    </div>
                  </div>
                  <div className="p-6 flex items-center justify-between relative">
                    <div className="min-w-0">
                        <h4 className="font-bold mb-1 truncate">{model.name}</h4>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-white/30 uppercase tracking-widest">
                          <span>{(model.name.split('.').pop() || 'Unknown').toUpperCase()}</span>
                          <div className="w-1 h-1 rounded-full bg-white/10" />
                          <span>{(model.sizeBytes / (1024 * 1024)).toFixed(1)} MB</span>
                        </div>
                    </div>
                    <div className="relative">
                      <button 
                        onClick={(e) => { e.stopPropagation(); setActiveMenuId(activeMenuId === model._id ? null : model._id) }}
                        className="p-2 text-white/30 hover:text-white transition-colors"
                      >
                          <MoreVertical className="w-5 h-5" />
                      </button>
                      
                      {activeMenuId === model._id && (
                        <div className="absolute right-0 bottom-full mb-2 w-32 bg-[#111] border border-white/10 rounded-xl overflow-hidden shadow-2xl z-20">
                           <button 
                              onClick={() => handleDelete(model._id)}
                              className="w-full px-4 py-2.5 text-xs text-red-500 font-bold hover:bg-red-500/10 text-left transition-colors"
                            >
                             Delete Model
                           </button>
                           <button className="w-full px-4 py-2.5 text-xs text-white/50 hover:bg-white/5 text-left transition-colors">
                             Rename
                           </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

