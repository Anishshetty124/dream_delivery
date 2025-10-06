import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const HeroSection = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

 const handleStartDreaming = () => {
    console.log('Checking user on click:', user);
    if (user) {
      navigate('/dashboard');
    } else {
      navigate('/login');
    }
  };

  const blobVariants = {
    initial: { scale: 1, rotate: 0 },

    animate: (i) => ({
      scale: [1, 1.2, 1],
      rotate: [0, i % 2 === 0 ? 180 : -180, 0],
      transition: { duration: 15 + i * 5, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' },
    }),
  };

  return (
    <div className="relative h-screen flex items-center justify-center text-center overflow-hidden bg-transparent">
      <div className="absolute inset-0 z-0">
        <motion.div custom={1} variants={blobVariants} initial="initial" animate="animate" className="absolute top-1/4 left-1/4 w-72 h-72 md:w-96 md:h-96 bg-purple-600/30 rounded-full blur-3xl"/>
        <motion.div custom={2} variants={blobVariants} initial="initial" animate="animate" className="absolute bottom-1/4 right-1/4 w-72 h-72 md:w-96 md:h-96 bg-pink-600/30 rounded-full blur-3xl"/>
        <motion.div custom={3} variants={blobVariants} initial="initial" animate="animate" className="absolute bottom-1/2 right-1/3 w-64 h-64 md:w-80 md:h-80 bg-teal-500/30 rounded-full blur-3xl"/>
      </div>
      <div className="relative z-10 px-4">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-4">
          Your Dreams, Delivered <span className="block">Every Night.</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }} className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-8">
          From serene landscapes to epic adventures, choose your nightly journey. We turn your imagination into reality while you sleep.
        </motion.p>
        <motion.button
          onClick={handleStartDreaming}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.6 }}
          className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-lg py-4 px-10 rounded-full hover:opacity-90 transition-opacity transform hover:scale-105"
        >
          Start Dreaming
        </motion.button>
      </div>
    </div>
  );
};
export default HeroSection;