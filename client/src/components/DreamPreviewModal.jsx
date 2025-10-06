import React, { useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiSend, FiCheckCircle } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const DreamPreviewModal = ({ dream, onClose }) => {
  const { user } = useAuth();
  const [status, setStatus] = useState('idle');

  const handleSchedule = async () => {
    setStatus('loading');
    try {
      await axios.post('/api/dream-requests', 
        { theme: dream.title, details: dream.description },
        { headers: { 'x-auth-token': localStorage.getItem('token') } }
      );
      setStatus('success');
    } catch (err) {
      setStatus('error');
    }
  };

  if (!dream) return null;

  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={onClose}>
        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="w-full max-w-4xl flex flex-col md:flex-row bg-slate-900 rounded-2xl border border-white/10 overflow-hidden" onClick={(e) => e.stopPropagation()}>
          <div className="w-full md:w-1/2 h-64 md:h-auto">
            <img src={dream.imageUrl} alt={dream.title} className="w-full h-full object-cover" />
          </div>
          <div className="w-full md:w-1/2 p-8 flex flex-col">
            <button onClick={onClose} className="absolute top-4 right-4 text-white/50 hover:text-white"><FiX size={24} /></button>
            <h2 className="text-3xl font-bold text-white">{dream.title}</h2>
            <p className="mt-2 text-slate-400 flex-grow">{dream.description}</p>
            <div className="mt-8">
              {user ? (
                <>
                  {status === 'idle' && <button onClick={handleSchedule} className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 rounded-md"> <FiSend /> Schedule This Dream</button>}
                  {status === 'loading' && <button disabled className="w-full text-white font-bold py-3 rounded-md bg-slate-700 animate-pulse">Scheduling...</button>}
                  {status === 'success' && <div className="text-center py-3 bg-green-500/20 text-green-300 rounded-md"><p>Scheduled! View in your Dashboard.</p></div>}
                  {status === 'error' && <div className="text-center py-3 bg-red-500/20 text-red-400 rounded-md"><p>Failed to schedule. Please try again.</p></div>}
                </>
              ) : (
                <div className="text-center p-4 bg-yellow-500/10 text-yellow-300 rounded-md">
                  <p>You must be logged in to schedule a dream.</p>
                  <Link to="/login" className="font-bold text-white underline mt-2 inline-block">Login or Register</Link>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
export default DreamPreviewModal;