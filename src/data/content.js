export const navLinks = [
  { id: 'home', label: 'דף הבית', href: '#home' },
  { id: 'services', label: 'שירותים', href: '#services' },
  { id: 'pricing', label: 'מחירים', href: '#pricing' },
  { id: 'contact', label: 'צור קשר', href: '#contact' },
];

export const heroContent = {
  brand: 'B-Mobile',
  tagline: 'תיקון סלולר | שירות מקצועי',
  bullets: 'מהיר • אמין • אחריות מלאה',
  cta: 'לקביעת תור / בדיקה במעבדה',
  logoSub: 'תיקון סלולר • שירות מקצועי',
};

export const features = [
  { icon: 'ThumbsUp', title: 'שירות מקצועי', description: 'צוות מנוסה ומיומן' },
  { icon: 'Settings', title: 'חלקים איכותיים', description: 'מקוריים ואיכותיים' },
  { icon: 'Clock', title: 'תיקון מהיר', description: 'בזמן קצר' },
  { icon: 'ShieldCheck', title: 'אחריות מלאה', description: 'על כל תיקון' },
];

/** כרטיסים עם תמונה — השירותים המרכזיים */
export const featuredServices = [
  {
    id: 'screen',
    title: 'החלפת מסך',
    image: '/assets/services/screen.png',
    alt: 'החלפת מסך בסלולר',
  },
  {
    id: 'battery',
    title: 'החלפת סוללה',
    image: '/assets/services/battery.png',
    alt: 'החלפת סוללה בסלולר',
  },
  {
    id: 'motherboard',
    title: 'תיקון לוח אם',
    image: '/assets/services/motherboard.png',
    alt: 'תיקון לוח אם',
  },
  {
    id: 'data-recovery',
    title: 'שחזור מידע',
    image: '/assets/services/data-recovery.png',
    alt: 'שחזור מידע ממכשיר סלולר',
  },
];

/** מחירון אבחון ובדיקה */
export const diagnosisPricing = {
  title: 'אבחון ובדיקה במעבדה',
  items: [
    { label: 'בדיקה רגילה', price: 'בחינם' },
    { label: 'בדיקת מעבדה מתקדמת', price: '₪100–150' },
  ],
  creditNote: 'דמי בדיקת המעבדה המתקדמת מתקזזים במלואם ממחיר התיקון בעת אישור הלקוח לביצוע התיקון אצלנו.',
};

export const pricingContent = {
  eyebrow: 'מחירון',
  title: 'מחירים שקופים והוגנים',
  subtitle:
    'מחירים התחלתיים לפי סוג התיקון. המחיר הסופי ייקבע לאחר בדיקה במעבדה, בהתאם לדגם המכשיר ומורכבות התקלה.',
  diagnosisBullet: 'בדיקה רגילה — ללא תשלום',
  disclaimer:
    '* המחירים המוצגים הם מחירי התחלה ועשויים להשתנות לפי יצרן ודגם. כל התיקונים כפופים לאבחון במעבדה. אין התחייבות למחיר לפני בדיקת המכשיר.',
};

export const pricingItems = [
  {
    id: 'screen',
    service: 'החלפת מסך',
    price: 'החל מ-₪299',
    note: 'תלוי בדגם וסוג המסך',
    popular: true,
  },
  {
    id: 'battery',
    service: 'החלפת סוללה',
    price: 'החל מ-₪199',
    note: 'סוללות איכותיות עם אחריות',
  },
  {
    id: 'charging',
    service: 'תיקון שקע טעינה',
    price: 'החל מ-₪149',
    note: 'כולל ניקוי וחיבור מחדש',
  },
  {
    id: 'water',
    service: 'נזקי מים',
    price: 'החל מ-₪249',
    note: 'ייבוש, ניקוי ותיקון לוח',
  },
  {
    id: 'camera',
    service: 'תיקון מצלמה',
    price: 'החל מ-₪179',
    note: 'מצלמה קדמית או אחורית',
  },
  {
    id: 'motherboard',
    service: 'תיקון לוח אם',
    price: 'החל מ-₪349',
    note: 'תיקון ברמת רכיב',
  },
  {
    id: 'data-recovery',
    service: 'שחזור מידע',
    price: 'החל מ-₪299',
    note: 'תלוי בנפח ומצב המכשיר',
  },
  {
    id: 'speaker',
    service: 'תיקון רמקול / מיקרופון',
    price: 'החל מ-₪129',
    note: 'שחזור איכות השמע',
  },
];

export const stats = [
  { icon: 'Star', value: '4.9/5', label: 'בגוגל' },
  { icon: 'Wrench', value: 'מעל 20,000', label: 'תיקונים שבוצעו' },
  { icon: 'Award', value: '5 שנים', label: 'ניסיון בתחום תיקון פלפונים' },
  { icon: 'Users', value: '10,000+', label: 'לקוחות מרוצים' },
];

export const aboutContent = {
  eyebrow: 'מי אנחנו',
  title: 'מומחים לתיקון פלפונים שאפשר לסמוך עליהם',
  paragraphs: [
    'ב-B-Mobile אנחנו מתמחים בתיקון כל דגמי הסמארטפונים — מסך שבור, סוללה חלשה, נזקי מים ועוד. הצוות שלנו עובד עם ציוד מקצועי וחלקים איכותיים כדי להחזיר לכם את המכשיר כמו חדש.',
    'אנחנו מאמינים בשקיפות, במחירים הוגנים ובשירות אישי. כל תיקון מגיע עם אחריות מלאה וליווי לאורך כל הדרך.',
  ],
};

export const contactContent = {
  phone: '054-700-9598',
  whatsapp: '054-700-9598',
  email: 'bmobileisrael@gmail.com',
  address: 'רחוב המולדת 4, קריית גת',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=%D7%94%D7%9E%D7%95%D7%9C%D7%93%D7%AA+4+%D7%A7%D7%A8%D7%99%D7%AA+%D7%92%D7%AA',
  hours: 'א׳–ה׳ 09:00–20:00 | ו׳ 09:00–14:00',
};

export function getWhatsAppUrl(message) {
  const digits = contactContent.whatsapp.replace(/\D/g, '').replace(/^0/, '');
  const base = `https://wa.me/972${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const footerLinks = {
  services: [
    { label: 'שירותי תיקון', href: '#services' },
    { label: 'מחירון', href: '#pricing' },
  ],
  company: [
    { label: 'מחירים', href: '#pricing' },
    { label: 'צור קשר', href: '#contact' },
  ],
};
