import React from 'react';
import { motion } from 'motion/react';
import { Camera, Hand, MousePointer2, Box, CheckCircle2 } from 'lucide-react';

export const HowItWorksPage = () => {
  const steps = [
    {
      icon: <Camera />,
      title: "Enable Camera",
      description: "Grant camera permissions so Gesture3D can track your hand movements in real-time."
    },
    {
      icon: <Box />,
      title: "Upload Model",
      description: "Drag and drop your 3D file into the workspace. We support GLB, GLTF, and OBJ."
    },
    {
      icon: <Hand />,
      title: "Calibrate",
      description: "Hold your hand in front of the camera. Our AI will automatically detect your hand structure."
    },
    {
      icon: <MousePointer2 />,
      title: "Interact",
      description: "Use intuitive gestures like pinching to grab, moving to rotate, and spreading to scale."
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <header className="text-center mb-24">
          <h1 className="text-5xl font-black mb-6">HOW IT WORKS</h1>
          <p className="text-white/50 text-xl">Master the art of gesture control in four simple steps.</p>
        </header>

        <div className="space-y-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row items-center gap-12 glass-panel p-10"
            >
              <div className="w-24 h-24 rounded-3xl bg-neon-cyan/10 flex items-center justify-center text-neon-cyan flex-shrink-0">
                {React.cloneElement(step.icon as React.ReactElement, { className: "w-10 h-10" })}
              </div>
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                   <span className="text-neon-cyan font-mono font-bold">STEP 0{index + 1}</span>
                   <CheckCircle2 className="w-4 h-4 text-white/20" />
                </div>
                <h3 className="text-3xl font-bold mb-4">{step.title}</h3>
                <p className="text-white/50 text-lg leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 glass-panel p-12 text-center border-neon-purple/20">
           <h2 className="text-3xl font-bold mb-6">Ready to try it yourself?</h2>
           <button className="px-10 py-5 bg-neon-purple text-white font-black rounded-2xl hover:scale-105 transition-transform neon-glow-purple">
              Launch Interactive Tutorial
           </button>
        </div>
      </div>
    </div>
  );
};
