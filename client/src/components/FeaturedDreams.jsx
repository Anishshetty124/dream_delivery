import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const dreams = [
  {
    title: 'City of Lights',
    description: 'Drift through a metropolis that never sleeps.',
    imageUrl: 'https://picsum.photos/seed/city/800/600',
  },
  {
    title: 'Stardust Symphony',
    description: 'Conduct an orchestra of shooting stars and nebulae.',
    imageUrl: 'https://picsum.photos/seed/stars/800/600',
  },
  {
    title: 'The Secret Garden',
    description: 'Discover a hidden, glowing forest untouched by time.',
    imageUrl: 'https://picsum.photos/seed/forest/800/600',
  },
  {
    title: 'Weightless Ocean',
    description: 'Float alongside gentle giants in a calm, endless sea.',
    imageUrl: 'https://picsum.photos/seed/ocean/800/600',
  },
  {
    title: 'The Sundown Cafe',
    description: 'Share a quiet moment in a cozy cafe as the world sleeps.',
    imageUrl: 'https://picsum.photos/seed/cafe/800/600',
  }
];

const cardVariants = {
  enter: (direction) => ({ x: direction > 0 ? 1000 : -1000, opacity: 0 }),
  center: { zIndex: 1, x: 0, opacity: 1 },
  exit: (direction) => ({ zIndex: 0, x: direction < 0 ? 1000 : -1000, opacity: 0 })
};

const FeaturedDreams = ({ onDreamSelect }) => {
  const [[page, direction], setPage] = useState([0, 0]);
  const imageIndex = page % dreams.length;

  const paginate = (newDirection) => { setPage([page + newDirection, newDirection]); };

  return (
    <section className="bg-transparent py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Enter the Dreamverse</h2>
        <p className="mt-4 text-lg leading-8 text-gray-400">Select your next journey from our gallery of handcrafted experiences.</p>
      </div>
      <div className="relative h-[500px] flex items-center justify-center mt-12">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={page} custom={direction} variants={cardVariants} initial="enter" animate="center" exit="exit"
            transition={{ x: { type: "spring", stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
            className="absolute h-96 w-4/5 md:w-3/5 lg:w-2/5 cursor-pointer"
            onClick={() => onDreamSelect(dreams[Math.abs(imageIndex)])}
          >
            <div className="relative w-full h-full rounded-2xl bg-gray-900 overflow-hidden shadow-2xl shadow-black/50">
              <img src={dreams[Math.abs(imageIndex)].imageUrl} alt={dreams[Math.abs(imageIndex)].title} className="absolute inset-0 w-full h-full object-cover"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <h3 className="text-2xl font-bold">{dreams[Math.abs(imageIndex)].title}</h3>
                <p className="text-sm text-gray-300 mt-1">{dreams[Math.abs(imageIndex)].description}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between px-4 z-20">
            <button onClick={() => paginate(-1)} className="bg-white/10 text-white p-3 rounded-full hover:bg-white/20 transition-colors"><FiChevronLeft className="h-6 w-6" /></button>
            <button onClick={() => paginate(1)} className="bg-white/10 text-white p-3 rounded-full hover:bg-white/20 transition-colors"><FiChevronRight className="h-6 w-6" /></button>
        </div>
      </div>
    </section>
  );
};
export default FeaturedDreams;