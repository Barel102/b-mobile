# אנימציית Spline ל-Hero

## יצירת הסצנה (סלולר + חשמל צהוב)

1. היכנס ל-[spline.design](https://spline.design) וצור פרויקט חדש
2. בנה סלולר + אפקט חשמל/ברקים צהובים (או השתמש בתבנית מהקהילה)
3. **Export** → **Code** → **React**
4. העתק את הקישור (`https://prod.spline.design/.../scene.splinecode`)

## חיבור לאתר

צור קובץ `.env` בשורש הפרויקט:

```env
VITE_SPLINE_HERO_SCENE=https://prod.spline.design/המזהה-שלך/scene.splinecode
```

הפעל מחדש: `npm run dev`

## אירוח מקומי (אופציונלי)

אם יש בעיית CORS, הורד את `scene.splinecode` מ-Spline ושים כאן:

`public/spline/hero.splinecode`

ואז ב-`.env`:

```env
VITE_SPLINE_HERO_SCENE=/spline/hero.splinecode
```

## ללא Spline

אם לא מוגדר `VITE_SPLINE_HERO_SCENE`, האתר משתמש באנימציית SVG הגיבוי (סלולר + ברקים).
