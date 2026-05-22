import { motion } from 'framer-motion';
import { Check, Phone } from 'lucide-react';
import { diagnosisPricing, pricingItems, pricingContent } from '../../data/content';
import { fadeUp, stagger, viewport } from '../../utils/motion';
import PageContainer from '../layout/PageContainer';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';

function PriceCard({ service, price, note, popular, index }) {
  return (
    <motion.article
      className={`relative flex flex-col rounded-2xl border p-5 transition-shadow sm:p-6 md:p-7 ${
        popular
          ? 'border-brand-yellow bg-brand-yellow/5 shadow-glow-sm'
          : 'border-white/10 bg-white/5 hover:border-white/20 hover:shadow-card'
      }`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      {popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-yellow px-3 py-0.5 text-xs font-bold text-brand-black">
          פופולרי
        </span>
      )}
      <h3 className="text-lg font-bold text-white md:text-xl">{service}</h3>
      <p className="mt-3 text-3xl font-black text-brand-yellow md:text-4xl">{price}</p>
      {note && <p className="mt-2 text-sm text-white/55">{note}</p>}
      <ul className="mt-5 flex-1 space-y-2 border-t border-white/10 pt-5">
        <li className="flex items-center gap-2 text-sm text-white/75">
          <Check className="shrink-0 text-brand-yellow" size={16} strokeWidth={3} aria-hidden="true" />
          {pricingContent.diagnosisBullet}
        </li>
        <li className="flex items-center gap-2 text-sm text-white/75">
          <Check className="shrink-0 text-brand-yellow" size={16} strokeWidth={3} aria-hidden="true" />
          אחריות מלאה בכתב
        </li>
      </ul>
      <Button
        href="#contact"
        variant={popular ? 'primary' : 'outline'}
        size="sm"
        className="mt-6 w-full"
      >
        לקבלת הצעת מחיר
      </Button>
    </motion.article>
  );
}

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="bg-brand-black py-12 md:py-24"
      aria-labelledby="pricing-heading"
    >
      <PageContainer>
        <SectionHeading
          id="pricing-heading"
          eyebrow={pricingContent.eyebrow}
          title={pricingContent.title}
          subtitle={pricingContent.subtitle}
          dark
          className="mb-10 md:mb-14"
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {pricingItems.map((item, index) => (
            <PriceCard key={item.id} {...item} index={index} />
          ))}
        </div>

        <motion.div
          className="mt-10 rounded-2xl border border-brand-yellow/35 bg-brand-yellow/10 p-6 md:p-8"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          role="region"
          aria-labelledby="diagnosis-pricing-title"
        >
          <h3
            id="diagnosis-pricing-title"
            className="text-center text-lg font-bold text-brand-yellow md:text-xl"
          >
            {diagnosisPricing.title}
          </h3>
          <motion.ul
            className="mx-auto mt-6 max-w-lg divide-y divide-white/10 rounded-xl border border-white/10 bg-brand-black/40"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            {diagnosisPricing.items.map((item) => (
              <motion.li
                key={item.label}
                variants={fadeUp}
                className="flex items-center justify-between gap-4 px-5 py-4 text-sm md:text-base"
              >
                <span className="font-medium text-white">{item.label}</span>
                <span className="shrink-0 font-bold text-brand-yellow">{item.price}</span>
              </motion.li>
            ))}
          </motion.ul>
          <p className="mx-auto mt-5 max-w-2xl text-center text-sm leading-relaxed text-white/85 md:text-base">
            {diagnosisPricing.creditNote}
          </p>
        </motion.div>

        <motion.div
          className="mt-6 rounded-2xl border border-white/10 bg-white/5 px-6 py-5 text-center md:px-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-sm text-white/70 md:text-base">{pricingContent.disclaimer}</p>
          <div className="mt-6 flex justify-center">
            <Button href="#contact" icon={Phone}>
              לקביעת בדיקה / הצעת מחיר
            </Button>
          </div>
        </motion.div>
      </PageContainer>
    </section>
  );
}
