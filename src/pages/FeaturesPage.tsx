import React from 'react';
import { motion } from 'motion/react';
import { Zap, Shield, Layers, Cpu, Globe, Smartphone } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const FeaturesPage = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-24">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black mb-6"
          >
            POWERING THE <br />
            <span className="text-gradient-cyan-blue">NEXT DIMENSION</span>
          </motion.h1>
          <p className="text-white/50 text-xl max-w-2xl mx-auto">
            Gesture3D combines advanced computer vision with modern web technologies to create a seamless interaction layer.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureItem
            icon={<Zap />}
            title="Ultra-Low Latency"
            description="Our custom tracking engine ensures that your movements are mirrored in 3D space with sub-15ms latency."
            color="neon-cyan"
          />
          <FeatureItem
            icon={<Shield />}
            title="Privacy First"
            description="All hand tracking is processed locally on your device. Your camera feed never leaves your browser."
            color="neon-blue"
          />
          <FeatureItem
            icon={<Layers />}
            title="Multi-Format Support"
            description="Native support for GLB, GLTF, and OBJ formats with automatic texture and material optimization."
            color="neon-purple"
          />
          <FeatureItem
            icon={<Cpu />}
            title="Hardware Accelerated"
            description="Utilizes WebGL 2.0 and GPU acceleration for smooth rendering of complex high-poly models."
            color="neon-cyan"
          />
          <FeatureItem
            icon={<Globe />}
            title="Browser Native"
            description="No plugins or software to install. Works on any modern browser with a standard webcam."
            color="neon-blue"
          />
          <FeatureItem
            icon={<Smartphone />}
            title="Mobile Ready"
            description="Optimized for mobile browsers, allowing you to interact with 3D models on the go."
            color="neon-purple"
          />
        </div>
      </div>
    </div>
  );
};

const FeatureItem = ({ icon, title, description, color }: { icon: React.ReactNode; title: string; description: string; color: string }) => (
  <div className="glass-panel p-10 group hover:border-white/20 transition-all">
    <div className={cn("w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform", `text-${color}`)}>
      {React.cloneElement(icon as React.ReactElement, { className: "w-8 h-8" })}
    </div>
    <h3 className="text-2xl font-bold mb-4">{title}</h3>
    <p className="text-white/50 leading-relaxed">{description}</p>
  </div>
);
