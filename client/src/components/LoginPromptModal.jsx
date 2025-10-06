import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiAlertTriangle, FiX } from 'react-icons/fi';

const LoginPromptModal = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            className="bg-slate-800 rounded-2xl border border-slate-700 p-8 w-full max-w-md relative text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white"><FiX size={24} /></button>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-purple-500/10 border-2 border-purple-500">
              <FiAlertTriangle className="h-8 w-8 text-purple-400" aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-2xl font-semibold leading-6 text-white">Authentication Required</h3>
            <div className="mt-2">
              <p className="text-slate-400">You need to be logged in to select a dream. Please log in or create an account to continue.</p>
            </div>
            <div className="mt-8 flex justify-center gap-4">
              <Link to="/login" className="flex-1 rounded-md bg-slate-700 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-600">Log In</Link>
              <Link to="/register" className="flex-1 rounded-md bg-gradient-to-r from-purple-600 to-pink-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:opacity-90">Create Account</Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoginPromptModal;