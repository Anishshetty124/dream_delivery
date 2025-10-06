import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import HowItWorks from '../components/HowItWorks';
import FeaturedDreams from '../components/FeaturedDreams';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';
import DreamPreviewModal from '../components/DreamPreviewModal';
import AnimatedBackground from '../components/AnimatedBackground';

const HomePage = () => {
  const [previewDream, setPreviewDream] = useState(null);

  return (
    <div className="relative">
      <AnimatedBackground />
      <div className="relative z-10">
        <Navbar />
        <main>
          <HeroSection />
          <HowItWorks />
          <FeaturedDreams onDreamSelect={setPreviewDream} />
          <Testimonials />
        </main>
        <Footer />
        <DreamPreviewModal dream={previewDream} onClose={() => setPreviewDream(null)} />
      </div>
    </div>
  );
};
export default HomePage;