import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { heroContent } from '../../data/content';
import { fadeUp, stagger } from '../../utils/motion';
import PageContainer from '../layout/PageContainer';
import Button from '../ui/Button';
import HeroElectricBg from '../ui/HeroElectricBg';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[min(88vh,760px)] flex-col items-center justify-center overflow-hidden pb-16 pt-20 md:min-h-screen md:pb-20 md:pt-28"
      aria-label="אזור ראשי"
    >
      <div className="absolute inset-0 overflow-hidden">
        <HeroElectricBg />
      </div>

      <PageContainer className="relative z-10 py-4 md:py-12">
        <motion.div
          className="mx-auto flex w-full max-w-3xl flex-col items-center text-center"
          variants={stagger}
          initial="hidden"
          animate="show"
        >
          <motion.h1
            variants={fadeUp}
            className="text-glow text-4xl font-black text-brand-yellow sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {heroContent.brand}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-3 max-w-2xl text-xl font-bold leading-snug text-white sm:text-2xl md:mt-4 md:text-4xl lg:text-5xl"
            role="doc-subtitle"
          >
            {heroContent.tagline}
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base md:mt-6 md:text-lg"
          >
            <span className="text-brand-yellow">● </span>
            {heroContent.bullets}
          </motion.p>
          <motion.div variants={fadeUp} className="mt-6 flex w-full justify-center md:mt-10">
            <Button href="#contact" size="lg" icon={Phone} className="w-full max-w-md shadow-glow sm:w-auto">
              {heroContent.cta}
            </Button>
          </motion.div>
        </motion.div>
      </PageContainer>
    </section>
  );
}
