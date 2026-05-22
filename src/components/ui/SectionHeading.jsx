import { motion } from 'framer-motion';
import { fadeUp, stagger } from '../../utils/motion';

export default function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  dark = false,
  align = 'center',
  className = '',
}) {
  const alignClass = align === 'start' ? 'text-start' : 'text-center';

  return (
    <motion.div
      className={`${alignClass} ${className}`}
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
    >
      {eyebrow && (
        <motion.p
          variants={fadeUp}
          className="mb-2 text-sm font-semibold tracking-wide text-brand-yellow md:text-base"
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        variants={fadeUp}
        id={id}
        className={`text-2xl font-extrabold sm:text-3xl md:text-4xl lg:text-5xl ${
          dark ? 'text-white' : 'text-brand-black'
        }`}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={fadeUp}
          className={`mx-auto mt-3 max-w-2xl text-sm leading-relaxed sm:mt-4 sm:text-base md:text-lg ${
            dark ? 'text-white/70' : 'text-brand-gray'
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
