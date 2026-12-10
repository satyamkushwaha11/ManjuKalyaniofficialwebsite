/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';
import { MotionConfig } from 'motion/react';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DivineDarshan from './components/DivineDarshan';
import About from './components/About';
import KathaSection from './components/KathaSection';
import VideoCarousel from './components/VideoCarousel';
import EventCalendar from './components/EventCalendar';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FlowerShower from './components/FlowerShower';
import { LanguageProvider } from './contexts/LanguageContext';

export default function App() {
  const [inquirySubject, setInquirySubject] = useState('');
  const [flowerBurstKey, setFlowerBurstKey] = useState(0);

  const triggerFlowerShower = useCallback(() => {
    setFlowerBurstKey((prev) => prev + 1);
  }, []);

  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen flex flex-col overflow-x-clip relative">
          <FlowerShower burstKey={flowerBurstKey} ambient />
          <Navbar />
          <main className="flex-grow">
            <Hero onFlowerShower={triggerFlowerShower} />
            <DivineDarshan onFlowerShower={triggerFlowerShower} />
            <About />
            <VideoCarousel />
            <KathaSection />
            <EventCalendar onBookEvent={(title) => setInquirySubject(title)} />
            <Gallery />
            <Contact prefilledSubject={inquirySubject} />
          </main>
          <Footer />
          <Analytics />
        </div>
      </MotionConfig>
    </LanguageProvider>
  );
}
