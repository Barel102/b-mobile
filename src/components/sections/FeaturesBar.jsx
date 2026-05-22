import { motion } from 'framer-motion';
import { features } from '../../data/content';
import PageContainer from '../layout/PageContainer';
import FeatureItem from '../ui/FeatureItem';

export default function FeaturesBar() {
  return (
    <section
      className="relative z-10 -mt-6 sm:-mt-10 md:-mt-20"
      aria-labelledby="features-heading"
    >
      <h2 id="features-heading" className="sr-only">
        יתרונות השירות שלנו
      </h2>
      <PageContainer>
      <motion.div
        className="rounded-2xl bg-white p-5 shadow-float sm:p-6 md:p-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
      >
        <div className="grid grid-cols-2 gap-5 sm:gap-8 lg:grid-cols-4 lg:gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.45 }}
              whileHover={{ scale: 1.02 }}
            >
              <FeatureItem {...feature} />
            </motion.div>
          ))}
        </div>
      </motion.div>
      </PageContainer>
    </section>
  );
}
