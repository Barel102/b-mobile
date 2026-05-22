import { lazy, Suspense, useEffect, useState } from 'react';
import { SPLINE_HERO_SCENE } from '../../config/spline';
import HeroElectricBg from './HeroElectricBg';

const Spline = lazy(() => import('@splinetool/react-spline'));

function HeroSplineLoading() {
  return (
    <div className="hero-spline__loading absolute inset-0 flex items-center justify-center bg-brand-black">
      <div className="flex flex-col items-center gap-3">
        <div
          className="h-10 w-10 animate-spin rounded-full border-2 border-brand-yellow/30 border-t-brand-yellow"
          aria-hidden="true"
        />
        <p className="text-sm text-white/60">טוען אנימציה…</p>
      </div>
    </div>
  );
}

function HeroSplineScene({ onFail }) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!loaded) onFail();
    }, 20000);
    return () => clearTimeout(timeout);
  }, [loaded, onFail]);

  return (
    <>
      {!loaded && <HeroSplineLoading />}
      <Spline
        scene={SPLINE_HERO_SCENE}
        className={`hero-spline__canvas h-full w-full transition-opacity duration-700 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
        onLoad={() => setLoaded(true)}
      />
    </>
  );
}

export default function HeroSplineBg() {
  const [useFallback, setUseFallback] = useState(!SPLINE_HERO_SCENE);

  if (useFallback) {
    return <HeroElectricBg showSplineHint={!SPLINE_HERO_SCENE} />;
  }

  return (
    <div className="hero-spline absolute inset-0 bg-brand-black" aria-hidden="true">
      <Suspense fallback={<HeroSplineLoading />}>
        <HeroSplineScene onFail={() => setUseFallback(true)} />
      </Suspense>
      <div className="pointer-events-none absolute inset-0 bg-hero-gradient" />
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" />
    </div>
  );
}
