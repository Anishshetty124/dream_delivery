import React from 'react';
import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';

const testimonials = [
  { name: 'Alex R.', quote: "I haven't slept this well in years. The 'Oceanic Serenity' dream is my go-to for stressful weeks. Absolutely magical.", rating: 5 },
  { name: 'Jenna K.', quote: "The 'Neo-Kyoto' flight was more vivid than any movie I've ever seen. My own personal blockbuster, every single night.", rating: 5 },
  { name: 'Sam B.', quote: "Being able to relive a cherished memory of my grandfather was an experience I can't put a price on. Thank you, DreamStream.", rating: 5 },
];

const Testimonials = () => {
  return (
    <div className="bg-slate-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">What Our Dreamers Are Saying</h2>
          <p className="mt-4 text-lg leading-8 text-gray-400">
            Real stories from a universe of satisfied minds.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="flex flex-col rounded-2xl bg-white/5 p-8 border border-white/10"
            >
              <div className="flex items-center gap-x-1 text-yellow-400">
                {[...Array(testimonial.rating)].map((_, i) => <FiStar key={i} className="h-5 w-5 fill-current" />)}
              </div>
              <blockquote className="mt-6 text-lg font-semibold leading-7 tracking-tight text-white">
                <p>“{testimonial.quote}”</p>
              </blockquote>
              <footer className="mt-6">
                <p className="text-base font-semibold text-gray-300">{testimonial.name}</p>
              </footer>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;