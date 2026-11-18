import { MetadataRoute } from 'next';

const BASE_URL = 'https://ashaf-d.com';

const leakDetectionCities = [
  'afula', 'akko', 'atlit', 'bat-yam', 'binyamina', 'bnei-brak', 'caesarea',
  'givatayim', 'hadera', 'haifa', 'herzliya', 'hod-hasharon', 'holon',
  'karmiel', 'kfar-saba', 'kfar-vradim', 'kiryat-ata', 'krayot', 'maalot', 'migdal-haemek',
  'nahariya', 'nesher', 'netanya', 'nof-hagalil', 'or-akiva', 'petah-tikva', 'raanana', 'ramat-gan',
  'ramat-yishai', 'shlomi', 'tel-aviv', 'tiberias', 'tirat-carmel', 'tivon', 'yokneam',
];

const plumbingCities = [
  'akko', 'atlit', 'haifa', 'karmiel', 'krayot', 'maalot', 'nahariya',
  'nesher', 'nof-hagalil', 'ramat-yishai', 'shlomi', 'tirat-carmel', 'tivon', 'yokneam',
];

export default function sitemap(): MetadataRoute.Sitemap {
  // lastModified רק לעמודים שיש להם תאריך עדכון תוכן מאומת (מ-git). לשאר — לא מצהירים.
  // 18.11.2026: כל עמודי איתור הנזילות (LeakDetectionLayout + FAQ מקומי + תוכן מקומי בערים),
  // ומאמרי הבלוג (גוף המאמר עבר לרינדור בצד השרת).
  const LEAK_UPDATED = new Date('2026-11-18');
  const BLOG_UPDATED = new Date('2026-11-18');
  // 18.11.2026 (PR #9, #10): תוכן/קישורים חדשים בעמודים הכלליים האלה
  const SITE_UPDATED = new Date('2026-11-18');

  // עמודים ראשיים
  const mainPages: MetadataRoute.Sitemap = [
    { url: BASE_URL,                          changeFrequency: 'weekly',  priority: 1.0, lastModified: SITE_UPDATED },
    { url: `${BASE_URL}/contact`,             changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/pricing`,             changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/dvinchi-ai`,            changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/hotdeals`,            changeFrequency: 'weekly',  priority: 0.6 },
    { url: `${BASE_URL}/gallery`,             changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/sitemap`,             changeFrequency: 'monthly', priority: 0.3 },
    { url: `${BASE_URL}/privacy`,             changeFrequency: 'yearly',  priority: 0.2 },
    { url: `${BASE_URL}/terms`,               changeFrequency: 'yearly',  priority: 0.2 },
    { url: `${BASE_URL}/accessibility`,       changeFrequency: 'yearly',  priority: 0.2 },
  ];

  // עמודי אודות
  const aboutPages: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/about`,                         changeFrequency: 'monthly', priority: 0.7, lastModified: SITE_UPDATED },
    { url: `${BASE_URL}/about/24hours`,                 changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/about/emergency`,               changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/about/expert`,                  changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/about/trusted`,                 changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/about/certified`,               changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/about/professionals`,           changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/about/recommended`,             changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/about/plumbing-consultant`,     changeFrequency: 'monthly', priority: 0.5 },
  ];

  // ==========================================
  // איתור נזילות — עדיפות HIGHEST (תחום הליבה)
  // ==========================================

  // עמוד ראשי + שירותים
  const leakDetectionPages: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/leak-detection/service-areas`, changeFrequency: 'monthly', priority: 0.8, lastModified: new Date('2026-08-21') },
    { url: `${BASE_URL}/leak-detection`,                    changeFrequency: 'weekly',  priority: 1.0, lastModified: LEAK_UPDATED },
    { url: `${BASE_URL}/leak-detection/hidden-leak`,        changeFrequency: 'monthly', priority: 0.9, lastModified: LEAK_UPDATED },
    { url: `${BASE_URL}/leak-detection/wall-leak`,          changeFrequency: 'monthly', priority: 0.9, lastModified: LEAK_UPDATED },
    { url: `${BASE_URL}/leak-detection/floor-leak`,         changeFrequency: 'monthly', priority: 0.9, lastModified: LEAK_UPDATED },
    { url: `${BASE_URL}/leak-detection/water-pipe`,         changeFrequency: 'monthly', priority: 0.9, lastModified: LEAK_UPDATED },
    { url: `${BASE_URL}/leak-detection/yard-leak`,          changeFrequency: 'monthly', priority: 0.9, lastModified: LEAK_UPDATED },
    { url: `${BASE_URL}/leak-detection/rain-leak`,          changeFrequency: 'monthly', priority: 0.9, lastModified: LEAK_UPDATED },
    { url: `${BASE_URL}/leak-detection/thermal-camera`,     changeFrequency: 'monthly', priority: 0.9, lastModified: LEAK_UPDATED },
    { url: `${BASE_URL}/leak-detection/thermographic`,      changeFrequency: 'monthly', priority: 0.9, lastModified: LEAK_UPDATED },
    { url: `${BASE_URL}/leak-detection/non-destructive`,    changeFrequency: 'monthly', priority: 0.9, lastModified: LEAK_UPDATED },
    { url: `${BASE_URL}/leak-detection/pre-purchase`,       changeFrequency: 'monthly', priority: 0.8, lastModified: LEAK_UPDATED },
    { url: `${BASE_URL}/leak-detection/court-report`,       changeFrequency: 'monthly', priority: 0.8, lastModified: LEAK_UPDATED },
    { url: `${BASE_URL}/leak-detection/pricing`,            changeFrequency: 'monthly', priority: 0.8, lastModified: LEAK_UPDATED },
    { url: `${BASE_URL}/leak-detection/liquidity-certified`,changeFrequency: 'monthly', priority: 0.8, lastModified: LEAK_UPDATED },
    { url: `${BASE_URL}/leak-detection/sewer-inspection`,   changeFrequency: 'monthly', priority: 0.8, lastModified: LEAK_UPDATED },
    { url: `${BASE_URL}/leak-detection/fiber-optic`,        changeFrequency: 'monthly', priority: 0.8, lastModified: LEAK_UPDATED },
    { url: `${BASE_URL}/leak-detection/gas-leak`,           changeFrequency: 'monthly', priority: 0.8, lastModified: LEAK_UPDATED },
    { url: `${BASE_URL}/leak-detection/sealing-leak`,       changeFrequency: 'monthly', priority: 0.7, lastModified: LEAK_UPDATED },
    { url: `${BASE_URL}/leak-detection/pipe-route`,         changeFrequency: 'monthly', priority: 0.7, lastModified: LEAK_UPDATED },
    { url: `${BASE_URL}/leak-detection/moisture`,           changeFrequency: 'monthly', priority: 0.7, lastModified: LEAK_UPDATED },
    { url: `${BASE_URL}/leak-detection/underfloor-drying`,  changeFrequency: 'monthly', priority: 0.7, lastModified: LEAK_UPDATED },
  ];

  // עמודי ערים — הכי חשובים! (מה שאנשים מחפשים: "איתור נזילות + עיר")
  const leakDetectionCityPages: MetadataRoute.Sitemap = leakDetectionCities.map((city) => ({
    url: `${BASE_URL}/leak-detection/service-areas/${city}`,
    changeFrequency: 'weekly' as const,
    priority: 1.0,
    lastModified: LEAK_UPDATED,
  }));

  // ==========================================
  // אינסטלציה — עדיפות שניה
  // ==========================================

  const plumbingPages: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/plumbing`,                                        changeFrequency: 'weekly',  priority: 0.9, lastModified: SITE_UPDATED },
    { url: `${BASE_URL}/plumbing/water-pipes`,                            changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/plumbing/blockages`,                              changeFrequency: 'monthly', priority: 0.8, lastModified: SITE_UPDATED },
    { url: `${BASE_URL}/plumbing/plumbing-problems`,                      changeFrequency: 'monthly', priority: 0.8, lastModified: SITE_UPDATED },
    { url: `${BASE_URL}/plumbing/sewage-pipes`,                           changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/plumbing/shower-renovation`,                      changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/plumbing/roof-sealing`,                           changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/plumbing/toilet`,                                 changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/plumbing/interputz`,                              changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/plumbing/water-pressure`,                         changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/plumbing/faucets`,                                changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/plumbing/concealed-tank`,                         changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/plumbing/water-manifold`,                         changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/plumbing/water-filter`,                           changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/plumbing/faucets-sp`,                             changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/plumbing/blockages/bath`,                         changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/plumbing/blockages/blockage-roots`,               changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/plumbing/blockages/sewage`,                       changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/plumbing/blockages/shower`,                       changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/plumbing/blockages/sink`,                         changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/plumbing/blockages/toilet`,                       changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/plumbing/plumbing-problems/dripping-faucet`,      changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/plumbing/plumbing-problems/faucet-leak`,          changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/plumbing/plumbing-problems/high-water-bill`,      changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/plumbing/plumbing-problems/low-water-pressure`,   changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/plumbing/plumbing-problems/pipe-burst`,           changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/plumbing/plumbing-problems/shower-sewage-smell`,  changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/plumbing/plumbing-problems/sink-smell`,           changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/plumbing/plumbing-problems/siphon-leak`,          changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/plumbing/plumbing-problems/toilet-smell`,         changeFrequency: 'monthly', priority: 0.6 },
  ];

  const plumbingAreasHub: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/plumbing/areas`, changeFrequency: 'monthly', priority: 0.8, lastModified: SITE_UPDATED },
  ];

  const plumbingCityPages: MetadataRoute.Sitemap = plumbingCities.map((city) => ({
    url: `${BASE_URL}/plumbing/areas/${city}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  // ==========================================
  // דוודי מים — עדיפות שלישית
  // ==========================================
  const waterHeaterPages: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/water-heaters`,                         changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE_URL}/water-heaters/repair`,                  changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/water-heaters/problems`,                changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/water-heaters/solar-installation`,      changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/water-heaters/electric-installation`,   changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/water-heaters/heating-element`,         changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/water-heaters/pressure-relief`,         changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/water-heaters/thermostat`,              changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/water-heaters/flange-replacement`,      changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/water-heaters/solar-collector`,         changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/water-heaters/smart-solar`,             changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/water-heaters/smart-switch`,            changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/water-heaters/quick-heater`,            changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/water-heaters/heat-accelerator`,        changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/water-heaters/electric-timer`,          changeFrequency: 'monthly', priority: 0.5 },
  ];

  // בלוג — תומך ב-SEO
  const blogPages: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/blog`,                                              changeFrequency: 'weekly',  priority: 0.7, lastModified: SITE_UPDATED },
    // leak-detection — הכי רלוונטי לתחום הליבה
    { url: `${BASE_URL}/blog/leak-detection/hidden-leaks`,                  changeFrequency: 'monthly', priority: 0.7, lastModified: BLOG_UPDATED },
    { url: `${BASE_URL}/blog/leak-detection/wall-leaks`,                    changeFrequency: 'monthly', priority: 0.7, lastModified: BLOG_UPDATED },
    { url: `${BASE_URL}/blog/leak-detection/water-pipe-detection`,          changeFrequency: 'monthly', priority: 0.7, lastModified: BLOG_UPDATED },
    { url: `${BASE_URL}/blog/leak-detection/thermal-camera-leak-detection`, changeFrequency: 'monthly', priority: 0.7, lastModified: BLOG_UPDATED },
    { url: `${BASE_URL}/blog/leak-detection/under-floor-moisture`,          changeFrequency: 'monthly', priority: 0.7, lastModified: BLOG_UPDATED },
    { url: `${BASE_URL}/blog/leak-detection/gas-leak-detection`,            changeFrequency: 'monthly', priority: 0.7, lastModified: BLOG_UPDATED },
    { url: `${BASE_URL}/blog/leak-detection/water-bill-jump`,               changeFrequency: 'monthly', priority: 0.7, lastModified: BLOG_UPDATED },
    // plumbing
    { url: `${BASE_URL}/blog/plumbing/fix-leaking-faucet`,                  changeFrequency: 'monthly', priority: 0.6, lastModified: BLOG_UPDATED },
    { url: `${BASE_URL}/blog/plumbing/no-water-at-home`,                    changeFrequency: 'monthly', priority: 0.6, lastModified: BLOG_UPDATED },
    { url: `${BASE_URL}/blog/plumbing/old-pipes-replacement`,               changeFrequency: 'monthly', priority: 0.6, lastModified: BLOG_UPDATED },
    { url: `${BASE_URL}/blog/plumbing/low-water-pressure`,                  changeFrequency: 'monthly', priority: 0.6, lastModified: BLOG_UPDATED },
    { url: `${BASE_URL}/blog/plumbing/hidden-toilet-leaks`,                 changeFrequency: 'monthly', priority: 0.6, lastModified: BLOG_UPDATED },
    // renovations
    { url: `${BASE_URL}/blog/renovations/balcony-waterproofing`,            changeFrequency: 'monthly', priority: 0.6, lastModified: BLOG_UPDATED },
    { url: `${BASE_URL}/blog/renovations/bathroom-renovation-haifa`,        changeFrequency: 'monthly', priority: 0.6, lastModified: BLOG_UPDATED },
    { url: `${BASE_URL}/blog/renovations/complete-apartment-renovation`,    changeFrequency: 'monthly', priority: 0.6, lastModified: BLOG_UPDATED },
    // housekeeping
    { url: `${BASE_URL}/blog/housekeeping/home-systems-maintenance`,        changeFrequency: 'monthly', priority: 0.5, lastModified: BLOG_UPDATED },
    { url: `${BASE_URL}/blog/housekeeping/wall-mounted-toilet-maintenance`, changeFrequency: 'monthly', priority: 0.5, lastModified: BLOG_UPDATED },
    { url: `${BASE_URL}/blog/housekeeping/water-systems-maintenance`,       changeFrequency: 'monthly', priority: 0.5, lastModified: BLOG_UPDATED },
    // tips
    { url: `${BASE_URL}/blog/tips/ac-maintenance-tips`,                     changeFrequency: 'monthly', priority: 0.5, lastModified: BLOG_UPDATED },
    { url: `${BASE_URL}/blog/tips/caustic-soda-dangers`,                    changeFrequency: 'monthly', priority: 0.5, lastModified: BLOG_UPDATED },
    { url: `${BASE_URL}/blog/tips/water-saving-tips`,                       changeFrequency: 'monthly', priority: 0.5, lastModified: BLOG_UPDATED },
  ];

  return [
    ...mainPages,
    ...aboutPages,
    ...leakDetectionPages,
    ...leakDetectionCityPages,
    ...plumbingPages,
    ...plumbingAreasHub,
    ...plumbingCityPages,
    ...waterHeaterPages,
    ...blogPages,
  ];
}
