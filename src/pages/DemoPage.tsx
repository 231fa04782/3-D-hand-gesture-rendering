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
  Info
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Mark5Engine } from '../lib/Mark5Engine';
import { apiCall } from '../lib/api';

export const DemoPage = () => {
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

  const engineRef = useRef<Mark5Engine | null>(null);

  useEffect(() => {
    return () => {
      engineRef.current?.destroy();
    };
  }, []);

  const startEngineWithModel = (url: string) => {
    setIsLoading(true);
    
    // Destroy previous instance
    if (engineRef.current) {
      engineRef.current.destroy();
    }

    setTimeout(() => {
      if (canvasRef.current && videoRef.current && guidesRef.current) {
        const engine = new Mark5Engine(canvasRef.current, videoRef.current, guidesRef.current, url);
        engine.onTrackingStatusChange = (tracking, gesture) => {
          setIsTracking(tracking);
          setCurrentGesture(gesture);
        };
        engine.init();
        engineRef.current = engine;
        setHasModel(true);
      }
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
      startEngineWithModel(modelUrl);
    } catch (err: any) {
      console.error('Failed to upload model:', err);
      alert('Failed to upload model. Please make sure the backend is running.');
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen w-screen bg-black overflow-hidden relative">
      <video ref={videoRef} className="absolute inset-0 w-full h-full object-cover z-0 opacity-40 block" style={{ transform: "scaleX(-1)" }} autoPlay playsInline />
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
