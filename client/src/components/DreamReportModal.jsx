import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiZap, FiHeart, FiAperture } from 'react-icons/fi';

const DreamReportModal = ({ dream, onClose }) => {
  if (!dream || !dream.dreamReport) return null;

  const { summary, dominantEmotion, colorPalette, clarityScore } = dream.dreamReport;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-2xl bg-slate-900 rounded-2xl border border-white/10 overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="absolute inset-0 z-0 opacity-20">
            <motion.div 
              animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="h-full w-full" 
              style={{ background: `linear-gradient(90deg, ${colorPalette[0]}, ${colorPalette[1]}, ${colorPalette[2]})`, backgroundSize: '200% 200%' }}
            />
          </div>

          <div className="relative z-10 p-8">
            <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white"><FiX size={24} /></button>
            <h2 className="text-sm font-bold uppercase tracking-widest text-purple-400">Dream Report: Delivered</h2>
            <h3 className="text-3xl font-bold text-white mt-1">{dream.theme}</h3>
            
            <p className="mt-6 text-slate-300 leading-relaxed">{summary}</p>
            
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="bg-white/5 p-4 rounded-lg">
                <FiZap className="mx-auto h-8 w-8 text-yellow-400" />
                <p className="mt-2 text-2xl font-bold">{clarityScore}%</p>
                <p className="text-xs text-slate-400">Clarity Score</p>
              </div>
              <div className="bg-white/5 p-4 rounded-lg">
                <FiHeart className="mx-auto h-8 w-8 text-pink-400" />
                <p className="mt-2 text-2xl font-bold">{dominantEmotion}</p>
                <p className="text-xs text-slate-400">Dominant Emotion</p>
              </div>
              <div className="bg-white/5 p-4 rounded-lg">
                <FiAperture className="mx-auto h-8 w-8 text-teal-400" />
                <div className="flex justify-center mt-3 gap-2">
                  {colorPalette.map((color, i) => <div key={i} className="h-8 w-8 rounded-full border-2 border-slate-700" style={{ backgroundColor: color }} />)}
                </div>
                <p className="text-xs text-slate-400 mt-1">Color Palette</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default DreamReportModal;