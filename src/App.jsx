import { lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import Header from './components/layout/Header';
import SkipToContent from './components/layout/SkipToContent';
import FloatingWhatsApp from './components/layout/FloatingWhatsApp';
import Hero from './components/sections/Hero';
import FeaturesBar from './components/sections/FeaturesBar';

const Services = lazy(() => import('./components/sections/Services'));
const Pricing = lazy(() => import('./components/sections/Pricing'));
const Contact = lazy(() => import('./components/sections/Contact'));
const Footer = lazy(() => import('./components/sections/Footer'));

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div dir="rtl" className="min-h-screen overflow-x-hidden">
        <SkipToContent />
        <Header />
        <main id="main-content" tabIndex={-1} className="pb-4 md:pb-0">
          <Hero />
          <FeaturesBar />
          <Suspense fallback={null}>
            <Services />
            <Pricing />
            <Contact />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
