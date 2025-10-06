import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';

const packages = [
  {
    name: 'Dream Basic',
    cost: 'Free',
    description: 'A taste of curated dreams, delivered weekly.',
    features: ['1 Dream per Week', 'Serene & Simple Themes', 'Standard Dream Reports'],
    popular: false,
  },
  {
    name: 'Fantasy Plus',
    cost: '10 Echoes / mo',
    description: 'Our most popular plan for nightly adventurers.',
    features: ['1 Dream per Night', 'Fantasy & Adventure Worlds', 'HD Dream Reports', 'Priority Support'],
    popular: true,
  },
  {
    name: 'Memory Weaver',
    cost: '25 Echoes / mo',
    description: 'Relive your happiest moments in stunning clarity.',
    features: ['Unlimited Custom Dreams', 'Relive Personal Memories', 'AI-Enhanced Scenarios', 'Lucid Dream Control'],
    popular: false,
  },
];

const Packages = () => {
  return (
    <div className="bg-slate-800 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-base font-semibold leading-7 text-purple-400">Select Your Tier</h2>
          <p className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            What will your subconscious explore tonight?
          </p>
        </div>

        <div className="isolate mx-auto mt-20 grid max-w-md grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {packages.map((pkg) => (
            <motion.div
              key={pkg.name}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`rounded-3xl p-8 ring-1 xl:p-10 ${pkg.popular ? 'bg-slate-700/80 ring-purple-500' : 'bg-slate-900/50 ring-slate-700'}`}
            >
              <h3 className="text-lg font-semibold leading-8 text-white">{pkg.name}</h3>
              <p className="mt-4 text-sm leading-6 text-gray-300">{pkg.description}</p>
              <p className="mt-6 flex items-baseline gap-x-1">
                <span className="text-4xl font-bold tracking-tight text-white">
                  {pkg.cost}
                </span>
              </p>
              <a href="/register"
                className={`mt-6 block rounded-md py-2 px-3 text-center text-sm font-semibold leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${ pkg.popular ? 'bg-purple-600 text-white shadow-sm hover:bg-purple-500' : 'bg-white/10 text-white hover:bg-white/20' }`}
              >
                {pkg.cost === 'Free' ? 'Begin for free' : 'Select Tier'}
              </a>
              <ul className="mt-8 space-y-3 text-sm leading-6 text-gray-300 xl:mt-10">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex gap-x-3">
                    <FiCheckCircle className="h-6 w-5 flex-none text-purple-400" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Packages;