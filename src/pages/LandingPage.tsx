import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Box, Zap, Shield, MousePointer2, Layers } from 'lucide-react';

export const LandingPage = () => {
  return (
    <div className="min-h-screen pt-24 overflow-hidden">
      {/* Hero Section */}
      <section className="relative px-6 pt-20 pb-32 flex flex-col items-center text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-neon-blue/20 blur-[120px] rounded-full -z-10 animate-pulse-glow" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-neon-cyan text-xs font-bold tracking-widest uppercase mb-8">
            <Zap className="w-3 h-3" /> Future of Interaction
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9]">
            CONTROL 3D MODELS <br />
            <span className="text-gradient-cyan-blue">WITH YOUR HANDS</span>
          </h1>
          
          <p className="text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed">
            No mouse. No keyboard. Just gestures. Experience the next generation of 3D manipulation directly in your browser.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/demo"
              className="group relative px-8 py-4 bg-neon-cyan text-black font-bold rounded-2xl overflow-hidden transition-all hover:scale-105 active:scale-95"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform" />
              <span className="relative flex items-center gap-2">
                Launch Live Demo <ArrowRight className="w-5 h-5" />
              </span>
            </Link>
            
            <Link
              to="/signup"
              className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-all"
            >
              Get Started Free
            </Link>
          </div>
        </motion.div>

        {/* Floating 3D Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="mt-24 relative w-full max-w-5xl aspect-video glass-panel overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-10" />
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="relative">
                <Box className="w-48 h-48 text-neon-cyan/20 animate-spin-slow" style={{ animationDuration: '20s' }} />
                <div className="absolute inset-0 flex items-center justify-center">
                   <MousePointer2 className="w-12 h-12 text-neon-cyan animate-bounce" />
                </div>
             </div>
          </div>
          <div className="absolute bottom-8 left-8 z-20">
            <div className="flex items-center gap-3">
               <div className="w-3 h-3 rounded-full bg-neon-cyan animate-pulse" />
               <span className="text-sm font-mono text-white/50 tracking-widest uppercase">Real-time Tracking Active</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-32 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-4">Engineered for Precision</h2>
            <p className="text-white/50">Cutting-edge technology meets intuitive design.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Zap className="w-8 h-8 text-neon-cyan" />}
              title="Gesture Control"
              description="Pinch to grab, move to rotate, and spread to scale. Intuitive controls that feel like magic."
            />
            <FeatureCard
              icon={<Shield className="w-8 h-8 text-neon-blue" />}
              title="Real-time Interaction"
              description="Zero-latency hand tracking powered by advanced computer vision algorithms."
            />
            <FeatureCard
              icon={<Layers className="w-8 h-8 text-neon-purple" />}
              title="Model Import"
              description="Support for popular 3D formats. Upload your own creations and bring them to life."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-neon-cyan/5 -z-10" />
        <div className="max-w-4xl mx-auto glass-panel p-12 text-center border-neon-cyan/20">
          <h2 className="text-4xl font-bold mb-6">Ready to touch the future?</h2>
          <p className="text-white/60 mb-10 text-lg">Join thousands of creators using Gesture3D to interact with their designs in a whole new dimension.</p>
          <Link
            to="/signup"
            className="inline-flex items-center gap-2 px-10 py-5 bg-neon-cyan text-black font-black rounded-2xl hover:scale-105 transition-transform"
          >
            Create Your Account <ArrowRight className="w-6 h-6" />
          </Link>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => (
  <div className="glass-panel p-8 hover:border-white/20 transition-all group">
    <div className="mb-6 p-4 rounded-2xl bg-white/5 w-fit group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-4">{title}</h3>
    <p className="text-white/50 leading-relaxed">{description}</p>
  </div>
);
