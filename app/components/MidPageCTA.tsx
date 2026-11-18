"use client";

import { useDynamicPhone } from "../lib/useDynamicPhone";

interface MidPageCTAProps {
  title?: string;
  subtitle?: string;
  variant?: 'blue' | 'dark' | 'gradient';
}

export default function MidPageCTA({
  title = 'מוצאים נזילה? יש בעיית אינסטלציה?',
  subtitle = 'מגיעים אליכם תוך 30 דקות · שירות 24/7 · מחיר סופי ללא הפתעות',
  variant = 'gradient',
}: MidPageCTAProps) {
  const phone = useDynamicPhone();
  const bgClass =
    variant === 'dark'
      ? 'bg-gray-900'
      : variant === 'blue'
      ? 'bg-blue-600'
      : 'bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500';

  return (
    <section
      className={`${bgClass} rounded-2xl p-8 md:p-10 my-10 shadow-xl text-white text-center`}
      dir="rtl"
    >
      <h2 className="text-2xl md:text-3xl font-bold mb-3">{title}</h2>
      <p className="text-blue-100 text-lg mb-8">{subtitle}</p>

      <div className="flex flex-col sm:flex-row justify-center gap-4">
        {/* Call button */}
        <a
          href={`tel:${phone.tel}`}
          className="flex items-center justify-center gap-3 bg-white text-blue-700 hover:bg-blue-50 font-bold text-lg py-4 px-8 rounded-xl shadow-lg transition-all hover:scale-105 active:scale-95"
          aria-label="התקשר עכשיו"
        >
          <svg className="w-6 h-6 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          התקשרו עכשיו
        </a>

        {/* WhatsApp button */}
        <a
          href="https://wa.me/972524516082?text=%D7%94%D7%99%2C%20%D7%90%D7%A0%D7%99%20%D7%96%D7%A7%D7%95%D7%A7%20%D7%9C%D7%A9%D7%99%D7%A8%D7%95%D7%AA%20%D7%90%D7%99%D7%A0%D7%A1%D7%98%D7%9C%D7%A6%D7%99%D7%94"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 bg-green-500 hover:bg-green-400 text-white font-bold text-lg py-4 px-8 rounded-xl shadow-lg transition-all hover:scale-105 active:scale-95"
          aria-label="שלח הודעת WhatsApp"
        >
          <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          וואטסאפ
        </a>
      </div>

      {/* Trust micro-signals */}
      <div className="flex flex-wrap justify-center gap-6 mt-8 text-blue-100 text-sm">
        <span className="flex items-center gap-1">
          <svg className="w-4 h-4 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          דירוג 4.87 מ-782 ביקורות
        </span>
        <span>✓ אחריות מלאה על כל עבודה</span>
        <span>✓ 15+ שנות ניסיון</span>
        <span>✓ מחיר סופי לפני תחילת עבודה</span>
      </div>
    </section>
  );
}
