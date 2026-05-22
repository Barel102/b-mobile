/**
 * קישור לסצנת Spline — יוצא מ-Spline Editor:
 * Export → Code → React → העתק את ה-URL
 *
 * אפשר גם להוריד .splinecode ולשים ב-public/spline/hero.splinecode
 * ואז: VITE_SPLINE_HERO_SCENE=/spline/hero.splinecode
 */
export const SPLINE_HERO_SCENE = import.meta.env.VITE_SPLINE_HERO_SCENE?.trim() || '';
