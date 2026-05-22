import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { contactContent, getWhatsAppUrl, heroContent, pricingItems } from '../../data/content';
import { fadeUp, stagger, viewport } from '../../utils/motion';
import PageContainer from '../layout/PageContainer';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';

const contactItems = [
  { icon: Phone, label: 'טלפון', value: contactContent.phone, href: `tel:${contactContent.phone.replace(/-/g, '')}` },
  {
    icon: MessageCircle,
    label: 'וואטסאפ',
    value: contactContent.whatsapp,
    href: getWhatsAppUrl(),
  },
  { icon: Mail, label: 'אימייל', value: contactContent.email, href: `mailto:${contactContent.email}` },
  {
    icon: MapPin,
    label: 'כתובת',
    value: contactContent.address,
    href: contactContent.mapsUrl,
    external: true,
  },
  { icon: Clock, label: 'שעות פעילות', value: contactContent.hours },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-white py-14 md:py-28"
      aria-labelledby="contact-heading"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,215,0,0.08),_transparent_60%)]" />

      <PageContainer className="relative">
        <SectionHeading
          id="contact-heading"
          eyebrow="יצירת קשר"
          title="מוכנים לתקן את הסלולר שלכם?"
          subtitle="השאירו פרטים או צרו קשר ישירות — נחזור אליכם בהקדם לתיאום בדיקה והצעת מחיר"
          className="mb-8 md:mb-12"
        />

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <motion.form
            className="rounded-2xl bg-white p-5 shadow-card sm:p-6 md:p-8"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            onSubmit={(e) => e.preventDefault()}
            aria-label="טופס יצירת קשר"
          >
            <div className="grid gap-5">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold text-brand-black">
                  שם מלא
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  aria-required="true"
                  placeholder="הזינו את שמכם"
                  className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3.5 text-base text-brand-black transition focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/30"
                />
              </div>
              <div>
                <label htmlFor="contact-phone" className="mb-1.5 block text-sm font-semibold text-brand-black">
                  טלפון
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  aria-required="true"
                  placeholder={contactContent.phone}
                  className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3.5 text-base text-brand-black transition focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/30"
                />
              </div>
              <div>
                <label htmlFor="contact-issue" className="mb-1.5 block text-sm font-semibold text-brand-black">
                  סוג התקלה
                </label>
                <select
                  id="contact-issue"
                  name="issue"
                  className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3.5 text-base text-brand-black transition focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/30"
                >
                  {pricingItems.map((s) => (
                    <option key={s.id}>{s.service}</option>
                  ))}
                  <option>אחר</option>
                </select>
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold text-brand-black">
                  הודעה (אופציונלי)
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="ספרו לנו בקצרה על הבעיה..."
                  className="w-full resize-none rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3.5 text-base text-brand-black transition focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/30"
                />
              </div>
              <Button type="submit" size="lg" className="w-full">
                {heroContent.cta}
              </Button>
            </div>
          </motion.form>

          <motion.div
            className="flex flex-col justify-center gap-6"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            {contactItems.map(({ icon: Icon, label, value, href, external }) => (
              <motion.div
                key={label}
                variants={fadeUp}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="flex items-start gap-3 rounded-xl border border-brand-black/10 bg-white p-4 shadow-sm transition-shadow hover:shadow-card sm:gap-4 sm:p-5"
              >
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-black text-brand-yellow"
                  aria-hidden="true"
                >
                  <Icon size={22} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-brand-gray">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      {...(external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="text-link focus-ring mt-0.5 rounded text-lg font-bold text-brand-black decoration-brand-black/30 transition hover:text-brand-yellow"
                      aria-label={
                        external ? `${label}: ${value} — פתיחה ב-Google Maps` : `${label}: ${value}`
                      }
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="mt-0.5 text-lg font-bold text-brand-black">{value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </PageContainer>
    </section>
  );
}
