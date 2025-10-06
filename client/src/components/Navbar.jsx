import React, { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Link as ScrollLink } from 'react-scroll';
import { FiMenu, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();

  const handleLogoutAndClose = () => {
    logout();
    setIsOpen(false);
  };

  const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-md">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <RouterLink to="/" className="text-2xl font-bold text-white tracking-wider">
            Dream<span className="text-purple-400">Stream</span>
          </RouterLink>
          
          <div className="hidden md:flex items-center space-x-6">
            {user ? (
              <>
                <span className="text-gray-300">Welcome, {user.dreamerName}</span>
                <RouterLink to="/dashboard" className="text-gray-300 hover:text-white">Dashboard</RouterLink>
                <button onClick={logout} className="bg-slate-700 text-white py-2 px-5 rounded-full hover:bg-slate-600">Logout</button>
              </>
            ) : (
              <>
                <ScrollLink to="how-it-works" smooth={true} duration={500} offset={-60} className="cursor-pointer text-gray-300 hover:text-white">How It Works</ScrollLink>
                <RouterLink to="/login" className="bg-slate-700 text-white py-2 px-5 rounded-full hover:bg-slate-600">Login</RouterLink>
                <RouterLink to="/register" className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-2 px-5 rounded-full hover:opacity-90">Sign Up</RouterLink>
              </>
            )}
          </div>
          
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white text-2xl">{isOpen ? <FiX /> : <FiMenu />}</button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div variants={menuVariants} initial="hidden" animate="visible" exit="hidden" className="md:hidden fixed top-[68px] left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-sm p-6">
            <motion.div variants={itemVariants} className="flex flex-col space-y-4">
              {user ? (
                <>
                  <RouterLink to="/dashboard" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white text-lg">Dashboard</RouterLink>
                  <button onClick={handleLogoutAndClose} className="bg-red-600 text-white font-bold py-3 px-5 rounded-full text-center">Logout</button>
                </>
              ) : (
                <>
                  <ScrollLink to="how-it-works" smooth={true} duration={500} offset={-60} onClick={() => setIsOpen(false)} className="cursor-pointer text-gray-300 hover:text-white text-lg">How It Works</ScrollLink>
                  <RouterLink to="/login" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white text-lg">Login</RouterLink>
                  <RouterLink to="/register" onClick={() => setIsOpen(false)} className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 px-5 rounded-full text-center">Sign Up</RouterLink>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
export default Navbar;