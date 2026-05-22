/** רקע Hero — PNG מלא (ללא WebP) לחדות מקסימלית */
export default function HeroElectricBg() {
  return (
    <div className="hero-iphone-photo absolute inset-0 overflow-hidden bg-brand-black" aria-hidden="true">
      <div className="hero-iphone-photo__frame">
        <img
          src="/assets/hero-iphone-electric.png"
          alt=""
          className="hero-iphone-photo__img"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          width={1024}
          height={571}
          sizes="100vw"
        />
      </div>

      <div className="pointer-events-none absolute inset-0 bg-hero-gradient-mobile md:bg-hero-gradient" />
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" />
    </div>
  );
}
