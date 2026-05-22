import { motion } from 'framer-motion';
import { featuredServices } from '../../data/content';
import { fadeUp, stagger, viewport } from '../../utils/motion';
import PageContainer from '../layout/PageContainer';
import SectionHeading from '../ui/SectionHeading';
import ServiceCard from '../ui/ServiceCard';

export default function Services() {
  return (
    <section id="services" className="bg-white py-12 md:py-24" aria-labelledby="services-heading">
      <PageContainer>
        <SectionHeading
          id="services-heading"
          eyebrow="השירותים שלנו"
          title="מה אנחנו מתקנים?"
          className="mb-10 md:mb-12"
        />

        <motion.div
          className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {featuredServices.map((service) => (
            <motion.div key={service.id} variants={fadeUp}>
              <ServiceCard {...service} />
            </motion.div>
          ))}
        </motion.div>
      </PageContainer>
    </section>
  );
}
