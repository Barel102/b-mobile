import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { stats } from '../../data/content';

function StatItem({ icon, value, label, index }) {
  const Icon = LucideIcons[icon] || LucideIcons.Star;

  return (
    <motion.div
      className="flex flex-1 flex-col items-center gap-2 px-4 py-6 text-center md:px-6 md:py-8"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <Icon className="shrink-0 text-brand-yellow" size={28} strokeWidth={2} />
      <div>
        <p className="text-lg font-bold text-white md:text-xl">{value}</p>
        <p className="text-sm text-white/70 md:text-base">{label}</p>
      </div>
    </motion.div>
  );
}

export default function Stats() {
  return (
    <section className="bg-brand-charcoal border-y border-white/5">
      <div className="mx-auto flex max-w-7xl flex-col divide-y divide-white/10 sm:flex-row sm:divide-x sm:divide-y-0 sm:divide-x-reverse">
        {stats.map((stat, index) => (
          <StatItem key={stat.label} {...stat} index={index} />
        ))}
      </div>
    </section>
  );
}
