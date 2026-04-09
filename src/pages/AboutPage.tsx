import React from 'react';
import { motion } from 'motion/react';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

export const AboutPage = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-24">
          <h1 className="text-5xl font-black mb-6">ABOUT GESTURE3D</h1>
          <p className="text-white/50 text-xl">Redefining the boundary between humans and digital space.</p>
        </header>

        <div className="glass-panel p-12 mb-16">
          <h2 className="text-3xl font-bold mb-6">Our Vision</h2>
          <p className="text-white/60 text-lg leading-relaxed mb-8">
            We believe that the most powerful tools are the ones that feel like an extension of ourselves. 
            Traditional input methods like mice and keyboards are bottlenecks for 3D creativity. 
            Gesture3D was born from a simple question: What if we could interact with digital objects as naturally as we do with physical ones?
          </p>
          <p className="text-white/60 text-lg leading-relaxed">
            By leveraging the latest breakthroughs in computer vision and real-time 3D rendering, 
            we're building a platform that makes spatial computing accessible to everyone, 
            directly in the web browser.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <div className="glass-panel p-8">
             <h3 className="text-xl font-bold mb-4">The Technology</h3>
             <p className="text-white/50 leading-relaxed">
                Built on top of Three.js and MediaPipe, Gesture3D uses advanced neural networks to track 21 hand landmarks in real-time, 
                translating complex finger movements into precise 3D transformations.
             </p>
          </div>
          <div className="glass-panel p-8">
             <h3 className="text-xl font-bold mb-4">The Community</h3>
             <p className="text-white/50 leading-relaxed">
                From industrial designers to digital artists, our community is at the forefront of spatial interaction research, 
                pushing the boundaries of what's possible in the browser.
             </p>
          </div>
        </div>

        <footer className="text-center">
          <h3 className="text-xl font-bold mb-8 text-white/30 uppercase tracking-widest">Connect With Us</h3>
          <div className="flex items-center justify-center gap-6">
            <SocialLink icon={<Github />} href="#" />
            <SocialLink icon={<Twitter />} href="#" />
            <SocialLink icon={<Linkedin />} href="#" />
            <SocialLink icon={<Mail />} href="#" />
          </div>
        </footer>
      </div>
    </div>
  );
};

const SocialLink = ({ icon, href }: { icon: React.ReactNode; href: string }) => (
  <a
    href={href}
    className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white/50 hover:text-neon-cyan hover:bg-white/10 transition-all"
  >
    {React.cloneElement(icon as React.ReactElement, { className: "w-5 h-5" })}
  </a>
);
