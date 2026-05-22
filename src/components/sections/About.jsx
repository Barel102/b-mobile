import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { aboutContent } from '../../data/content';
import SectionHeading from '../ui/SectionHeading';

const highlights = [
  'אבחון חינם לפני כל תיקון',
  'חלקים מקוריים ואיכותיים',
  'מעקב סטטוס בזמן אמת',
  'אחריות בכתב על כל עבודה',
];

export default function About() {
  return (
    <section id="about" className="bg-brand-black py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow={aboutContent.eyebrow}
              title={aboutContent.title}
              dark
              align="start"
            />
            <div className="mt-8 space-y-4 text-white/75">
              {aboutContent.paragraphs.map((p) => (
                <p key={p.slice(0, 24)} className="text-base leading-relaxed md:text-lg">
                  {p}
                </p>
              ))}
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-white/90 md:text-base">
                  <CheckCircle2 className="shrink-0 text-brand-yellow" size={20} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <motion.div
            className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 shadow-glow-sm"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <img
              src="/assets/about-workshop.svg"
              alt="סדנת תיקון פלפונים B-Mobile"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-black/60 to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
