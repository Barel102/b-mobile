import { motion } from 'framer-motion';

const variants = {
  primary:
    'bg-brand-yellow text-brand-black shadow-glow-sm hover:shadow-glow hover:bg-brand-yellow-dark',
  secondary:
    'bg-white/10 text-white border border-white/20 hover:bg-white/15 hover:border-white/30',
  outline:
    'border-2 border-brand-yellow text-brand-yellow hover:bg-brand-yellow hover:text-brand-black',
};

const sizes = {
  sm: 'min-h-[44px] px-4 py-2.5 text-sm gap-2',
  md: 'min-h-[48px] px-6 py-3 text-base gap-2.5',
  lg: 'min-h-[52px] px-6 py-3.5 text-base gap-3 sm:px-8 sm:py-4 sm:text-lg',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  icon: Icon,
  href,
  ...props
}) {
  const classes = [
    'focus-ring inline-flex touch-manipulation items-center justify-center font-bold rounded-full transition-all duration-300',
    variants[variant],
    sizes[size],
    className,
  ].join(' ');

  const content = (
    <>
      {Icon && (
        <Icon
          className="shrink-0"
          size={size === 'lg' ? 22 : 18}
          strokeWidth={2.5}
          aria-hidden="true"
        />
      )}
      {children}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        {...props}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      className={classes}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {content}
    </motion.button>
  );
}
