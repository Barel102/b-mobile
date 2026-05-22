import { motion } from 'framer-motion';
import {
  ThumbsUp,
  Settings,
  Clock,
  ShieldCheck,
  Circle,
} from 'lucide-react';

const icons = { ThumbsUp, Settings, Clock, ShieldCheck };

export default function IconBox({ name, className = '' }) {
  const Icon = icons[name] || Circle;

  return (
    <motion.div
      aria-hidden="true"
      className={`flex h-10 w-10 items-center justify-center rounded-full bg-brand-black text-brand-yellow shadow-md sm:h-12 sm:w-12 ${className}`}
      whileHover={{ scale: 1.08 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      <Icon size={22} strokeWidth={2} aria-hidden="true" />
    </motion.div>
  );
}
