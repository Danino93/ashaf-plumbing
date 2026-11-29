'use client';

/**
 * מוצג כשה-AI (צ'אט דווינצ'י או סריקת DvinChi-AI) לא מצליח לענות.
 * המטרה העסקית היא שיחות ו-WhatsApp, אז במקום שגיאה טכנית: שני כפתורי פנייה ישירה.
 * הקליקים נספרים אוטומטית ב-ConversionTracking (מאזין ל-tel: ו-wa.me), placement = ai_fallback.
 */
const WHATSAPP_TEXT = encodeURIComponent('היי אלירן, הצ׳אט באתר לא ענה, אשמח לעזרה');

export default function AiFallback({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const text = tone === 'dark' ? 'text-blue-100' : 'text-gray-700';
  const box = tone === 'dark' ? 'bg-white/[0.05] border-white/10' : 'bg-blue-50/80 border-blue-100';
  return (
    <div role="alert" data-cta="ai_fallback" dir="rtl" className={`mx-auto my-2 max-w-sm rounded-2xl border p-4 text-center ${box}`}>
      <p className={`text-sm leading-relaxed ${text}`}>
        המענה האוטומטי לא זמין כרגע. אפשר לדבר איתנו ישירות:
      </p>
      <div className="mt-3 flex justify-center gap-2">
        <a href="tel:+972524516082" className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-500">
          חייגו 052-4516082
        </a>
        <a
          href={`https://wa.me/972524516082?text=${WHATSAPP_TEXT}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl bg-green-600 px-4 py-2 text-sm font-bold text-white hover:bg-green-500"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}
