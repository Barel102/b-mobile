import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { contactContent, getWhatsAppUrl } from '../../data/content';

function AccessibilityContent() {
  return (
    <div className="space-y-6 text-base leading-relaxed text-white/85">
      <p>
        B-Mobile מחויבת להנגיש את אתר האינטרנט שלה לאנשים עם מוגבלות, על מנת לאפשר לכל אדם
        גלישה נוחה, שוויונית ועצמאית.
      </p>

      <div>
        <h3 className="mb-2 text-lg font-semibold text-white">רמת הנגישות</h3>
        <p>
          האתר נבנה בהתאם להנחיות WCAG 2.1 ברמה AA, ובהתאם לתקן הישראלי ת&quot;י 5568 ככל
          הניתן. בוצעו התאמות הכוללות: ניווט מקלדת, טקסט חלופי לתמונות, מבנה כותרות, תוויות
          לטפסים, ניגודיות משופרת ותמיכה בהפחתת אנימציות.
        </p>
      </div>

      <div>
        <h3 className="mb-2 text-lg font-semibold text-white">אמצעי נגישות באתר</h3>
        <ul className="list-inside list-disc space-y-1 marker:text-brand-yellow">
          <li>תמיכה בניווט באמצעות מקלדת</li>
          <li>קישור &quot;דלג לתוכן&quot; בתחילת הדף</li>
          <li>התאמה להעדפת הפחתת תנועה במערכת ההפעלה</li>
          <li>תוויות ברורות לשדות טופס</li>
          <li>שפה וכיוון עברית (RTL)</li>
        </ul>
      </div>

      <div>
        <h3 className="mb-2 text-lg font-semibold text-white">דפדפנים נתמכים</h3>
        <p>Chrome, Firefox, Safari ו-Edge בגרסאות עדכניות.</p>
      </div>

      <div>
        <h3 className="mb-2 text-lg font-semibold text-white">פניות בנושא נגישות</h3>
        <p>אם נתקלתם בבעיית נגישות באתר, נשמח לסייע. ניתן לפנות אלינו:</p>
        <ul className="mt-3 space-y-2">
          <li>
            <span className="text-white/60">טלפון: </span>
            <a
              href={`tel:${contactContent.phone.replace(/-/g, '')}`}
              className="text-link font-medium text-brand-yellow decoration-brand-yellow/50"
            >
              {contactContent.phone}
            </a>
          </li>
          <li>
            <span className="text-white/60">וואטסאפ: </span>
            <a
              href={getWhatsAppUrl()}
              className="text-link font-medium text-brand-yellow decoration-brand-yellow/50"
            >
              {contactContent.whatsapp}
            </a>
          </li>
          <li>
            <span className="text-white/60">אימייל: </span>
            <a
              href={`mailto:${contactContent.email}?subject=נגישות%20אתר`}
              className="text-link font-medium text-brand-yellow decoration-brand-yellow/50"
            >
              {contactContent.email}
            </a>
          </li>
        </ul>
        <p className="mt-3 text-sm text-white/60">
          נשתדל לטפל בפנייה ולחזור אליכם בתוך 5 ימי עסקים.
        </p>
      </div>
    </div>
  );
}

export default function AccessibilityStatement() {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const triggerRef = useRef(null);
  const closeRef = useRef(null);
  const dialogRef = useRef(null);

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        close();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, close]);

  return (
    <>
      <div className="mt-6 flex justify-center border-t border-white/10 pt-6">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          className="focus-ring rounded-lg border border-brand-yellow/40 bg-brand-yellow/10 px-6 py-3 text-sm font-semibold text-brand-yellow transition hover:border-brand-yellow hover:bg-brand-yellow/20"
          aria-haspopup="dialog"
        >
          הצהרת נגישות
        </button>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center p-4 sm:items-center"
          role="presentation"
          onClick={close}
        >
          <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" aria-hidden="true" />

          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative z-10 flex max-h-[min(90vh,720px)] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-brand-charcoal shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-white/10 px-5 py-4 md:px-6">
              <div>
                <h2 id={titleId} className="text-xl font-bold text-brand-yellow md:text-2xl">
                  הצהרת נגישות
                </h2>
                <p className="mt-1 text-sm text-white/60">עודכן לאחרונה: מאי 2026</p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                className="focus-ring shrink-0 rounded-lg p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
                aria-label="סגור את הצהרת הנגישות"
              >
                <X size={22} aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto px-5 py-5 md:px-6 md:py-6">
              <AccessibilityContent />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
