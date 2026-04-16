import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Upload, 
  RotateCcw, 
  Grid, 
  Sun, 
  Play, 
  Pause, 
  FastForward, 
  Maximize2, 
  Hand, 
  MousePointer2,
  Info,
  Save,
  CheckCircle2,
  X
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Mark5Engine } from '../lib/Mark5Engine';
import { apiCall } from '../lib/api';

import { useLocation, useNavigate } from 'react-router-dom';

export const DemoPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const guidesRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isTracking, setIsTracking] = useState(false);
  const [currentGesture, setCurrentGesture] = useState<string>('None');
  const [hasModel, setHasModel] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [sessionTitle, setSessionTitle] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [loadedModelUrl, setLoadedModelUrl] = useState('');

  const engineRef = useRef<Mark5Engine | null>(null);

  useEffect(() => {
    // Initialize engine immediately for camera/tracking
    if (canvasRef.current && videoRef.current && guidesRef.current && !engineRef.current) {
        const engine = new Mark5Engine(canvasRef.current, videoRef.current, guidesRef.current);
        engine.onTrackingStatusChange = (tracking, gesture) => {
          setIsTracking(tracking);
          setCurrentGesture(gesture);
        };
        engine.init();
        engineRef.current = engine;
    }

    // If we came from Saved Models page or History, load that model immediately
    const stateModelUrl = location.state?.modelUrl;
    const stateTransform = location.state?.transform;
    const stateTitle = location.state?.sessionTitle;

    if (stateModelUrl) {
      loadModelIntoEngine(stateModelUrl, stateTransform);
      if (stateTitle) setSessionTitle(stateTitle);
    }

    return () => {
      engineRef.current?.destroy();
      engineRef.current = null;
    };
  }, [location.state]);

  const loadModelIntoEngine = (url: string, transform?: any) => {
    if (!engineRef.current) return;
    
    setIsLoading(true);
    
    // Apply transforms if any
    if (transform) {
      if (transform.rotation) {
        engineRef.current.targetRotationX = transform.rotation.x;
        engineRef.current.targetRotationY = transform.rotation.y;
      }
      if (transform.position) {
        engineRef.current.targetPositionX = transform.position.x;
        engineRef.current.targetPositionY = transform.position.y;
      }
      if (transform.scale) {
        engineRef.current.targetScale = transform.scale;
      }
    }

    engineRef.current.loadModel(url);
    setHasModel(true);
    setLoadedModelUrl(url);

    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };



  const setMode = (mode: string) => {
    if (engineRef.current) {
      engineRef.current.mode = mode;
    }
  };

  const handleUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!localStorage.getItem('token')) {
      alert('You must be logged in to upload models.');
      return;
    }

    setIsLoading(true);
    const formData = new FormData();
    formData.append('modelFile', file);
    formData.append('name', file.name);

    try {
      const res = await apiCall('/models', {
        method: 'POST',
        body: formData,
      });
      // The backend saves the model and returns it. We need the full URL to load it in ThreeJS
      // Our backend stores the filename in `serverPath` and is statically hosted at /uploads/
      const modelUrl = `http://localhost:5000/uploads/${res.model.serverPath}`;
      loadModelIntoEngine(modelUrl);
    } catch (err: any) {

      console.error('Failed to upload model:', err);
      alert(`Upload failed: ${err.message || 'Unknown error'}. Ensure you are logged in and the file is a valid 3D format (.glb, .obj).`);
      setIsLoading(false);
    }
  };


  const handleSaveSession = async () => {
    if (!localStorage.getItem('token')) {
      alert('Please log in to save your session!');
      return;
    }

    setIsSaving(true);
    try {
      await apiCall('/sessions', {
        method: 'POST',
        body: JSON.stringify({
          title: sessionTitle || 'New Session',
          modelUrl: loadedModelUrl,
          transform: {
            rotation: { x: engineRef.current?.targetRotationX, y: engineRef.current?.targetRotationY },
            position: { x: engineRef.current?.targetPositionX, y: engineRef.current?.targetPositionY },
            scale: engineRef.current?.targetScale
          }
        })
      });
      setSaveSuccess(true);
      setTimeout(() => {
        setSaveSuccess(false);
        setShowSaveModal(false);
      }, 2000);
    } catch (err) {
      alert('Failed to save session');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="h-screen w-screen bg-black overflow-hidden relative">
      <video ref={videoRef} className="absolute inset-0 w-full h-full object-cover z-0 opacity-100 block" style={{ transform: "scaleX(-1)" }} autoPlay playsInline muted />
      <canvas ref={guidesRef} className="absolute inset-0 w-full h-full z-10 pointer-events-none object-cover" style={{ transform: "scaleX(-1)" }} />
      <canvas ref={canvasRef} className="absolute inset-0 z-20 pointer-events-none" />

      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-30 p-6 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-4 pointer-events-auto">
          <div className="glass-panel px-4 py-2 flex items-center gap-3 bg-white/5 rounded-full border border-white/10 backdrop-blur-md shadow-lg">
             <div className={cn("w-2 h-2 rounded-full", isTracking ? "bg-neon-cyan animate-pulse" : "bg-red-500")} />
             <span className="text-xs font-bold uppercase tracking-widest text-white/70">
               {isTracking ? "Live Tracking" : "Searching for Hand..."}
             </span>
          </div>
        </div>
        
        <div className="glass-panel px-4 py-2 flex items-center gap-6 pointer-events-auto bg-white/5 rounded-full border border-white/10 backdrop-blur-md shadow-lg">
           <div className="flex flex-col items-end">
              <span className="text-[10px] text-white/30 uppercase font-bold tracking-tighter">Current Gesture</span>
              <span className="text-sm font-bold text-neon-cyan">{currentGesture}</span>
           </div>
           <div className="w-px h-8 bg-white/10" />
           <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
              <Maximize2 className="w-5 h-5 text-white/50" />
           </button>
        </div>
      </header>

      {/* Left Toolbar */}
      <aside className="absolute left-6 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-4 pointer-events-auto">
        <div className="glass-panel p-2 flex flex-col gap-2 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md shadow-lg">
          <ToolbarButton icon={<Upload />} label="Upload" onClick={handleUpload} active={isLoading} />
          <ToolbarButton icon={<RotateCcw />} label="Reset" onClick={() => {
            if (engineRef.current) {
              engineRef.current.targetRotationX = 0;
              engineRef.current.targetRotationY = 0;
              engineRef.current.targetPositionX = 0;
              engineRef.current.targetPositionY = 0;
            }
          }} />
          <div className="h-px bg-white/10 mx-2" />
          <ToolbarButton icon={<Grid />} label="Rotate" onClick={() => setMode('rotate')} />
          <ToolbarButton icon={<Sun />} label="Move" onClick={() => setMode('move')} />
          <ToolbarButton icon={<Info />} label="Precision" onClick={() => setMode('precision')} />
          
          {hasModel && (
            <>
              <div className="h-px bg-white/10 mx-2" />
              <ToolbarButton icon={<Save className="text-neon-cyan" />} label="Save Session" onClick={() => setShowSaveModal(true)} />
            </>
          )}
        </div>
      </aside>

      {/* Right Info Panel */}
      <aside className="absolute right-6 top-1/2 -translate-y-1/2 z-30 w-64">
        <AnimatePresence>
          {isTracking && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="glass-panel p-6 space-y-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md shadow-lg"
            >
              <div>
                <h3 className="text-xs font-bold text-white/30 uppercase tracking-widest mb-4">Tracking Status</h3>
                <div className="space-y-3">
                  <StatusItem label="Confidence" value="98%" />
                  <StatusItem label="Latency" value="12ms" />
                  <StatusItem label="FPS" value="60" />
                </div>
              </div>

              <div className="h-px bg-white/10" />

              <div>
                <h3 className="text-xs font-bold text-white/30 uppercase tracking-widest mb-4">Quick Tips</h3>
                <div className="space-y-4">
                  <TipItem icon={<Hand />} text="Pinch to grab and move the model" />
                  <TipItem icon={<MousePointer2 />} text="Use 2 hands to zoom in and out" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </aside>

      {/* Upload State Overlay */}
      <AnimatePresence>
        {!hasModel && !isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-40 flex items-center justify-center bg-black/40 backdrop-blur-sm pointer-events-auto"
          >
            <div className="glass-panel p-12 max-w-lg w-full text-center border border-neon-cyan/20 bg-black/80 rounded-3xl shadow-2xl">
              <div className="w-20 h-20 bg-neon-cyan/10 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-neon-cyan/30">
                <Upload className="w-10 h-10 text-neon-cyan" />
              </div>
              <h2 className="text-3xl font-bold mb-4 text-white">Upload a 3D model to begin</h2>
              <p className="text-white/50 mb-10">Drag and drop your files here to interact with them using gestures.</p>
              
              <div className="space-y-4">
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  accept=".glb,.gltf,.obj" 
                  className="hidden" 
                />
                <button
                  onClick={handleUpload}
                  className="w-full py-4 bg-[#00f2ff] text-black font-bold rounded-2xl hover:scale-105 transition-transform"
                >
                  Select Model File
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Save Session Modal */}
      <AnimatePresence>
        {showSaveModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md pointer-events-auto"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="glass-panel p-8 max-w-sm w-full border-white/10 bg-black/80 relative"
            >
              <button 
                onClick={() => setShowSaveModal(false)}
                className="absolute top-4 right-4 p-2 text-white/30 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-6">
                <div className="w-12 h-12 bg-neon-cyan/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Save className="w-6 h-6 text-neon-cyan" />
                </div>
                <h3 className="text-xl font-bold">Save Workspace</h3>
                <p className="text-sm text-white/50 mt-1">Store this interactive session in your profile.</p>
              </div>

              {saveSuccess ? (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center py-4"
                >
                  <CheckCircle2 className="w-12 h-12 text-green-500 mb-2" />
                  <span className="text-green-500 font-bold tracking-widest uppercase text-xs">Session Saved!</span>
                </motion.div>
              ) : (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest ml-1">Session Title</label>
                    <input 
                      type="text" 
                      value={sessionTitle}
                      onChange={(e) => setSessionTitle(e.target.value)}
                      placeholder="e.g. Robot Head Inspection"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-neon-cyan transition-colors text-sm"
                    />
                  </div>
                  <button
                    onClick={handleSaveSession}
                    disabled={isSaving}
                    className="w-full py-3 bg-neon-cyan text-black font-bold rounded-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                  >
                    {isSaving ? 'Saving...' : 'Confirm Save'}
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ToolbarButton = ({ icon, label, onClick, active }: { icon: React.ReactNode; label: string; onClick: () => void; active?: boolean }) => (
  <button
    onClick={onClick}
    className={cn(
      "p-3 rounded-xl transition-all group relative",
      active ? "bg-neon-cyan text-black" : "text-white/50 hover:text-white hover:bg-white/10"
    )}
  >
    {icon}
    <div className="absolute left-full ml-4 px-2 py-1 bg-white text-black text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity uppercase tracking-widest whitespace-nowrap z-50">
      {label}
    </div>
  </button>
);

const StatusItem = ({ label, value }: { label: string; value: string }) => (
  <div className="flex items-center justify-between">
    <span className="text-xs text-white/40">{label}</span>
    <span className="text-xs font-mono text-neon-cyan">{value}</span>
  </div>
);

const TipItem = ({ icon, text }: { icon: React.ReactNode; text: string }) => (
  <div className="flex gap-3">
    <div className="mt-1 text-neon-cyan">{icon}</div>
    <p className="text-xs text-white/60 leading-relaxed font-medium">{text}</p>
  </div>
);
