import { motion } from 'framer-motion';
import IconBox from './IconBox';

export default function FeatureItem({ icon, title }) {
  return (
    <motion.div
      className="flex flex-col items-center gap-2 px-2 text-center sm:gap-3 sm:px-4"
      whileHover={{ y: -3 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
    >
      <IconBox name={icon} className="shrink-0" />
      <p className="text-sm font-bold leading-snug text-brand-black sm:text-base md:text-lg">{title}</p>
    </motion.div>
  );
}
