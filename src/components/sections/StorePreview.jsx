import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { storeProducts } from '../../data/content';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';

function ProductCard({ name, price, image, index }) {
  return (
    <motion.article
      className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:border-brand-yellow/40 hover:shadow-glow-sm"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      whileHover={{ y: -4 }}
    >
      <div className="aspect-square overflow-hidden bg-neutral-800">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="p-5">
        <h3 className="font-bold text-white">{name}</h3>
        <p className="mt-1 text-lg font-extrabold text-brand-yellow">{price}</p>
      </div>
    </motion.article>
  );
}

export default function StorePreview() {
  return (
    <section id="store" className="bg-brand-charcoal py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <SectionHeading
          eyebrow="החנות שלנו"
          title="אביזרים וציוד לפלפון"
          subtitle="מגני מסך, כיסויים, מטענים ועוד — באיכות פרימיום במחירים הוגנים"
          dark
          className="mb-12"
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {storeProducts.map((product, index) => (
            <ProductCard key={product.id} {...product} index={index} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button href="#contact" variant="outline" icon={ShoppingBag}>
            לצפייה בכל המוצרים / הזמנה
          </Button>
        </div>
      </div>
    </section>
  );
}
