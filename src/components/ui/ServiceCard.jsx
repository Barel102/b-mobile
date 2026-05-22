import OptimizedImage from './OptimizedImage';

export default function ServiceCard({ title, image, alt }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-float">
      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-200">
        <OptimizedImage
          src={image}
          alt={alt}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>
      <div className="p-3 sm:p-4 md:p-5">
        <h3 className="text-xs font-bold leading-snug text-brand-black sm:text-sm md:text-base">{title}</h3>
      </div>
    </article>
  );
}
