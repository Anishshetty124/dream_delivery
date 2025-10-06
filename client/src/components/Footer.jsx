import React from 'react';
import { Link } from 'react-router-dom';
import { FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-slate-800">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="relative isolate overflow-hidden bg-slate-900 px-6 py-24 text-center shadow-2xl rounded-3xl sm:px-16">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to shape your dreams?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-300">
            Sign up today and receive your first dream on us. The universe of your imagination is waiting.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link
              to="/register"
              className="rounded-md bg-gradient-to-r from-purple-600 to-pink-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Sign Up Now
            </Link>
          </div>
          <svg viewBox="0 0 1024 1024" className="absolute left-1/2 top-1/2 -z-10 h-[64rem] w-[64rem] -translate-x-1/2 [mask-image:radial-gradient(closest-side,white,transparent)]" aria-hidden="true">
            <circle cx="512" cy="512" r="512" fill="url(#8d958450-c69f-4251-94bc-4e091a323369)" fillOpacity="0.7" />
            <defs>
              <radialGradient id="8d958450-c69f-4251-94bc-4e091a323369">
                <stop stopColor="#7775D6" />
                <stop offset="1" stopColor="#E935C1" />
              </radialGradient>
            </defs>
          </svg>
        </div>

        <div className="mt-16 flex justify-center space-x-10">
          <a href="#" className="text-gray-400 hover:text-gray-300"><FaTwitter className="h-6 w-6" /></a>
          <a href="#" className="text-gray-400 hover:text-gray-300"><FaInstagram className="h-6 w-6" /></a>
          <a href="#" className="text-gray-400 hover:text-gray-300"><FaYoutube className="h-6 w-6" /></a>
        </div>
        <p className="mt-10 text-center text-xs leading-5 text-gray-400">
          &copy; 2025 DreamStream, Inc. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;