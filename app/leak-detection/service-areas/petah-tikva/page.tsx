import LocalLeakDetectionAreaPage from '../LocalLeakDetectionAreaPage';

export default function PetahTikvaLeakDetectionPage() {
  return (
    <LocalLeakDetectionAreaPage
      city={{
        id: 'petah-tikva',
        name: 'פתח תקווה',
        nameInEnglish: 'Petah Tikva',
        region: 'מרכז',
        description: 'פתח תקווה היא עיר גדולה במרכז הארץ עם בנייה רוויה, שכונות ותיקות ומגדלים חדשים, ולכן נדרשת בדיקה מותאמת לסוג המבנה.',
        latitude: 32.084,
        longitude: 34.887,
        heroImage: '/images/leak-detection.jpg',
        expertImage: '/images/expert-leak-detection.jpg',
        neighborhoods: ['אם המושבות', 'כפר גנים', 'מרכז העיר', 'נווה גן', 'הדר גנים', 'קריית מטלון'],
        localIssues: ['נזילות בצנרת בניינים רבי קומות', 'רטיבות סביב חדרים רטובים ומרפסות', 'בדיקות לאחר שיפוץ דירה', 'חשבון מים חריג ללא סימן גלוי'],
        nearby: 'גוש דן והשרון',
      }}
    />
  );
}
