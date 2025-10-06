import React from 'react';
import { motion } from 'framer-motion';
import { FiUploadCloud, FiSettings, FiSmile } from 'react-icons/fi';

const steps = [
  { icon: <FiUploadCloud className="w-12 h-12 text-pink-400" />, title: 'Submit Your Thoughts', description: 'Use our secure portal to upload your current thoughts, emotions, or desires. Think of it as a mood board for your mind.' },
  { icon: <FiSettings className="w-12 h-12 text-purple-400" />, title: 'AI Dream Weaving', description: 'Our advanced Dream Engine analyzes your inputs and weaves them into a unique, personalized dream narrative.' },
  { icon: <FiSmile className="w-12 h-12 text-teal-400" />, title: 'Receive & Enjoy', description: 'Your custom dream is wirelessly streamed to your subconscious while you sleep. Wake up refreshed and inspired.' },
];

const cardVariants = {
  offscreen: { y: 50, opacity: 0 },
  onscreen: { y: 0, opacity: 1, transition: { type: 'spring', bounce: 0.4, duration: 0.8 } },
};

const HowItWorks = () => {
  return (
 <div id="how-it-works" className="bg-slate-900 py-24 sm:py-32">      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-purple-400">How It Works</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Your nightly masterpiece in three simple steps
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            {steps.map((step, index) => (
              <motion.div key={index} initial="offscreen" whileInView="onscreen" viewport={{ once: true, amount: 0.5 }} variants={cardVariants} className="p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 relative overflow-hidden">
                <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-purple-600/40 blur-3xl rounded-full"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-center h-20 w-20 rounded-lg bg-slate-800 border border-white/10 mb-6">
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                  <p className="mt-4 text-gray-400">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default HowItWorks;