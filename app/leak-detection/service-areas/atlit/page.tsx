import LocalLeakDetectionAreaPage from '../LocalLeakDetectionAreaPage';

export default function AtlitLeakDetectionPage() {
  return (
    <LocalLeakDetectionAreaPage
      city={{
        id: 'atlit',
        name: 'עתלית',
        nameInEnglish: 'Atlit',
        region: 'חוף הכרמל',
        description: 'עתלית היא יישוב חופי בחוף הכרמל, עם בתים פרטיים, הרחבות ובנייה קרובה לים שמצריכה אבחון רטיבות זהיר.',
        latitude: 32.688,
        longitude: 34.940,
        heroImage: '/images/plumber-atlit-hero.jpg',
        expertImage: '/images/plumber-atlit-expert.jpg',
        neighborhoods: ['מרכז עתלית', 'הרחבות עתלית', 'סמוך לחוף', 'נווה ים', 'עין כרמל', 'מגדים'],
        localIssues: ['הבדלה בין חדירת מי גשם לנזילת צנרת', 'רטיבות בקירות חיצוניים בבתים פרטיים', 'נזילות מתחת לריצוף לאחר שיפוץ', 'בדיקת מערכות מים בגינות ובחצרות'],
        nearby: 'חוף הכרמל',
      }}
    />
  );
}
