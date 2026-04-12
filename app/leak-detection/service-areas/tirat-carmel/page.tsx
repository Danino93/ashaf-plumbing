import LocalLeakDetectionAreaPage from '../LocalLeakDetectionAreaPage';

export default function TiratCarmelLeakDetectionPage() {
  return (
    <LocalLeakDetectionAreaPage
      city={{
        id: 'tirat-carmel',
        name: 'טירת הכרמל',
        nameInEnglish: 'Tirat Carmel',
        region: 'חוף הכרמל',
        description: 'טירת הכרמל משלבת בנייה ותיקה, פרויקטים חדשים וקרבה לים ולכרמל, מה שמצריך אבחון מדויק בין נזילה לחדירת רטיבות.',
        latitude: 32.761,
        longitude: 34.971,
        heroImage: '/images/plumber-tirat-carmel-hero.jpg',
        expertImage: '/images/plumber-tirat-carmel-expert.jpg',
        neighborhoods: ['מרכז טירת הכרמל', 'גלי כרמל', 'שכונת החותרים', 'אזור התעשייה', 'רחוב הרצל', 'סמוך לחוף הכרמל'],
        localIssues: ['חדירת רטיבות בדירות קרובות לים', 'נזילות בצנרת ישנה בבניינים ותיקים', 'רטיבות במקלחות ובמרפסות שירות', 'בדיקת לחות לאחר תיקון צנרת'],
        nearby: 'חיפה, עתלית וחוף הכרמל',
      }}
    />
  );
}
