import Image from 'next/image';

/**
 * כרטיס מומחה — תמונת פרצוף בולטת של אלירן דנינו + פרטי אמון.
 * נותן למנועי החיפוש (במיוחד Bing/מובייל) תמונת פרצוף בולטת בתוכן לתפוס כ-thumbnail,
 * ומחזק E-E-A-T ואמון מול הגולש.
 */
export default function ExpertBadge({ className = '' }: { className?: string }) {
  return (
    <div
      className={`flex items-center gap-4 md:gap-5 bg-white rounded-2xl shadow-xl border border-blue-100 p-4 md:p-5 max-w-xl mx-auto ${className}`}
      dir="rtl"
    >
      <Image
        src="/images/eliran-danino.jpg"
        alt="אלירן דנינו - מומחה איתור נזילות ואינסטלציה, אשף האינסטלציה"
        width={600}
        height={600}
        className="rounded-full object-cover w-20 h-20 md:w-28 md:h-28 flex-shrink-0 border-4 border-blue-100 shadow-md"
      />
      <div className="text-right">
        <div className="text-lg md:text-2xl font-bold text-gray-900">אלירן דנינו</div>
        <div className="text-sm md:text-base text-blue-700 font-medium">
          מומחה איתור נזילות ואינסטלציה · 15+ שנות ניסיון
        </div>
        <div className="flex items-center gap-1.5 mt-1.5 text-sm md:text-base text-gray-700">
          <span className="text-yellow-400 text-lg leading-none">★</span>
          <span className="font-bold text-gray-900">4.87</span>
          <span className="text-gray-500">·</span>
          <span>780 ביקורות</span>
          <span className="text-gray-400 text-xs md:text-sm">(המקצוענים)</span>
        </div>
      </div>
    </div>
  );
}
