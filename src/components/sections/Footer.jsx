import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { footerLinks, heroContent, contactContent } from '../../data/content';
import { fadeUp, stagger, viewport } from '../../utils/motion';
import PageContainer from '../layout/PageContainer';
import AccessibilityStatement from './AccessibilityStatement';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t border-white/10 bg-brand-black pt-12 pb-safe md:pt-16 md:pb-8"
      role="contentinfo"
      aria-label="כותרת תחתית האתר"
    >
      <PageContainer>
        <motion.div
          className="grid gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4 lg:gap-12"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.div variants={fadeUp}>
            <a
              href="#home"
              aria-label="B-Mobile — חזרה לדף הבית"
              className="text-link text-2xl font-extrabold text-brand-yellow decoration-brand-yellow/50"
            >
              B-Mobile
            </a>
            <p className="mt-2 text-sm text-white/60">{heroContent.logoSub}</p>
            <a
              href={`tel:${contactContent.phone.replace(/-/g, '')}`}
              aria-label={`התקשרו אלינו: ${contactContent.phone}`}
              className="text-link mt-4 inline-flex items-center gap-2 text-brand-yellow decoration-brand-yellow/50 transition hover:text-brand-yellow-dark"
            >
              <Phone size={18} aria-hidden="true" />
              {contactContent.phone}
            </a>
          </motion.div>

          <motion.div variants={fadeUp}>
            <h3 className="mb-4 text-base font-bold text-white">שירותים</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-link focus-ring rounded text-sm text-white/80 transition hover:text-brand-yellow"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeUp}>
            <h3 className="mb-4 text-base font-bold text-white">החברה</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-link focus-ring rounded text-sm text-white/80 transition hover:text-brand-yellow"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeUp}>
            <h3 className="mb-4 text-base font-bold text-white">מיקום</h3>
            <a
              href={contactContent.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link focus-ring rounded text-sm text-white/80 transition hover:text-brand-yellow"
              aria-label={`כתובת: ${contactContent.address} — פתיחה ב-Google Maps`}
            >
              {contactContent.address}
            </a>
            <p className="mt-2 text-sm text-white/60">{contactContent.hours}</p>
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-white/50"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewport}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p>© {year} B-Mobile. כל הזכויות שמורות.</p>
        </motion.div>

        <AccessibilityStatement />
      </PageContainer>
    </footer>
  );
}
