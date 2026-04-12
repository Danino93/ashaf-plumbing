import LocalLeakDetectionAreaPage from '../LocalLeakDetectionAreaPage';

export default function NesherLeakDetectionPage() {
  return (
    <LocalLeakDetectionAreaPage
      city={{
        id: 'nesher',
        name: 'נשר',
        nameInEnglish: 'Nesher',
        region: 'חיפה',
        description: 'נשר ממוקמת על רכס הכרמל בסמוך לחיפה, עם שילוב של בנייה ותיקה, בנייה מדורגת ושכונות חדשות.',
        latitude: 32.765,
        longitude: 35.049,
        heroImage: '/images/plumber-nesher-hero.jpg',
        expertImage: '/images/plumber-nesher-team.jpg',
        neighborhoods: ['רמות יצחק', 'גבעת נשר', 'מרכז נשר', 'תל חנן', 'בן דור', 'אזור הטכניון'],
        localIssues: ['רטיבות בקירות חיצוניים במדרונות הכרמל', 'נזילות בצנרת ישנה בבניינים ותיקים', 'רטיבות מתחת לריצוף בדירות גן', 'חדירת מים סביב מרפסות וחדרים רטובים'],
        nearby: 'חיפה והקריות',
      }}
    />
  );
}
