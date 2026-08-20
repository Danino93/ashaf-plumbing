import { MetadataRoute } from 'next';

const BASE_URL = 'https://ashaf-d.com';

const leakDetectionCities = [
  'afula', 'akko', 'bat-yam', 'binyamina', 'bnei-brak', 'caesarea',
  'givatayim', 'hadera', 'haifa', 'herzliya', 'hod-hasharon', 'holon',
  'karmiel', 'kfar-saba', 'kfar-vradim', 'krayot', 'maalot', 'migdal-haemek',
  'nahariya', 'netanya', 'nof-hagalil', 'or-akiva', 'raanana', 'ramat-gan',
  'ramat-yishai', 'shlomi', 'tel-aviv', 'tiberias', 'tivon', 'yokneam',
  'nesher', 'tirat-carmel', 'atlit', 'petah-tikva',
];

const plumbingCities = [
  'akko', 'atlit', 'haifa', 'karmiel', 'krayot', 'maalot', 'nahariya',
  'nesher', 'nof-hagalil', 'ramat-yishai', 'shlomi', 'tirat-carmel', 'tivon', 'yokneam',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // עמודים ראשיים
  const mainPages: MetadataRoute.Sitemap = [
    { url: BASE_URL,                          lastModified: now, changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${BASE_URL}/contact`,             lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/pricing`,             lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/dvinchi-ai`,            lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/hotdeals`,            lastModified: now, changeFrequency: 'weekly',  priority: 0.6 },
    { url: `${BASE_URL}/gallery`,             lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/sitemap`,             lastModified: now, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${BASE_URL}/privacy`,             lastModified: now, changeFrequency: 'yearly',  priority: 0.2 },
    { url: `${BASE_URL}/terms`,               lastModified: now, changeFrequency: 'yearly',  priority: 0.2 },
    { url: `${BASE_URL}/accessibility`,       lastModified: now, changeFrequency: 'yearly',  priority: 0.2 },
  ];

  // עמודי אודות
  const aboutPages: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/about`,                         lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/about/24hours`,                 lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/about/emergency`,               lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/about/expert`,                  lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/about/trusted`,                 lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/about/certified`,               lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/about/professionals`,           lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/about/recommended`,             lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/about/Plumbing-consultant`,     lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
  ];

  // ==========================================
  // איתור נזילות — עדיפות HIGHEST (תחום הליבה)
  // ==========================================

  // עמוד ראשי + שירותים
  const leakDetectionPages: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/leak-detection`,                    lastModified: now, changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${BASE_URL}/leak-detection/Hidden-leak`,        lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/leak-detection/wall-leak`,          lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/leak-detection/floor-leak`,         lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/leak-detection/water-pipe`,         lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/leak-detection/yard-leak`,          lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/leak-detection/rain-leak`,          lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/leak-detection/thermal-camera`,     lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/leak-detection/thermographic`,      lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/leak-detection/non-destructive`,    lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/leak-detection/pre-purchase`,       lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/leak-detection/court-report`,       lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/leak-detection/pricing`,            lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/leak-detection/Liquidity-certified`,lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/leak-detection/sewer-inspection`,   lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/leak-detection/fiber-optic`,        lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/leak-detection/gas-leak`,           lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/leak-detection/sealing-leak`,       lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/leak-detection/pipe-route`,         lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/leak-detection/moisture`,           lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/leak-detection/underfloor-drying`,  lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
  ];

  // עמודי ערים — הכי חשובים! (מה שאנשים מחפשים: "איתור נזילות + עיר")
  const leakDetectionCityPages: MetadataRoute.Sitemap = leakDetectionCities.map((city) => ({
    url: `${BASE_URL}/leak-detection/service-areas/${city}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 1.0,
  }));

  // ==========================================
  // אינסטלציה — עדיפות שניה
  // ==========================================

  const plumbingPages: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/plumbing`,                                        lastModified: now, changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${BASE_URL}/plumbing/water-pipes`,                            lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/plumbing/blockages`,                              lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/plumbing/plumbing-problems`,                      lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/plumbing/sewage-pipes`,                           lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/plumbing/shower-renovation`,                      lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/plumbing/roof-sealing`,                           lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/plumbing/toilet`,                                 lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/plumbing/interputz`,                              lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/plumbing/water-pressure`,                         lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/plumbing/faucets`,                                lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/plumbing/concealed-tank`,                         lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/plumbing/water-manifold`,                         lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/plumbing/Water-filter`,                           lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/plumbing/faucets-sp`,                             lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/plumbing/blockages/bath`,                         lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/plumbing/blockages/blockage-Roots`,               lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/plumbing/blockages/sewage`,                       lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/plumbing/blockages/shower`,                       lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/plumbing/blockages/sink`,                         lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/plumbing/blockages/toilet`,                       lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/plumbing/plumbing-problems/dripping-faucet`,      lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/plumbing/plumbing-problems/faucet-leak`,          lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/plumbing/plumbing-problems/high-water-bill`,      lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/plumbing/plumbing-problems/low-water-pressure`,   lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/plumbing/plumbing-problems/pipe-burst`,           lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/plumbing/plumbing-problems/shower-sewage-smell`,  lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/plumbing/plumbing-problems/sink-smell`,           lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/plumbing/plumbing-problems/siphon-leak`,          lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/plumbing/plumbing-problems/toilet-smell`,         lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
  ];

  const plumbingAreasHub: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/plumbing/areas`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
  ];

  const plumbingCityPages: MetadataRoute.Sitemap = plumbingCities.map((city) => ({
    url: `${BASE_URL}/plumbing/areas/${city}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  // ==========================================
  // דוודי מים — עדיפות שלישית
  // ==========================================
  const waterHeaterPages: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/water-heaters`,                         lastModified: now, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE_URL}/water-heaters/repair`,                  lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/water-heaters/problems`,                lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/water-heaters/solar-installation`,      lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/water-heaters/electric-installation`,   lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/water-heaters/heating-element`,         lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/water-heaters/pressure-relief`,         lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/water-heaters/thermostat`,              lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/water-heaters/flange-replacement`,      lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/water-heaters/solar-collector`,         lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/water-heaters/smart-solar`,             lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/water-heaters/smart-switch`,            lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/water-heaters/quick-heater`,            lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/water-heaters/heat-accelerator`,        lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/water-heaters/electric-timer`,          lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
  ];

  // בלוג — תומך ב-SEO
  const blogPages: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/blog`,                                              lastModified: now, changeFrequency: 'weekly',  priority: 0.7 },
    // leak-detection — הכי רלוונטי לתחום הליבה
    { url: `${BASE_URL}/blog/leak-detection/hidden-leaks`,                  lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/leak-detection/wall-leaks`,                    lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/leak-detection/water-pipe-detection`,          lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/leak-detection/thermal-camera-leak-detection`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/leak-detection/under-floor-moisture`,          lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/leak-detection/gas-leak-detection`,            lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/leak-detection/water-bill-jump`,               lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    // plumbing
    { url: `${BASE_URL}/blog/plumbing/fix-leaking-faucet`,                  lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/blog/plumbing/no-water-at-home`,                    lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/blog/plumbing/old-pipes-replacement`,               lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/blog/plumbing/low-water-pressure`,                  lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/blog/plumbing/hidden-toilet-leaks`,                 lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    // renovations
    { url: `${BASE_URL}/blog/renovations/balcony-waterproofing`,            lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/blog/renovations/bathroom-renovation-haifa`,        lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/blog/renovations/complete-apartment-renovation`,    lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    // housekeeping
    { url: `${BASE_URL}/blog/housekeeping/home-systems-maintenance`,        lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/blog/housekeeping/wall-mounted-toilet-maintenance`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/blog/housekeeping/water-systems-maintenance`,       lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    // tips
    { url: `${BASE_URL}/blog/tips/ac-maintenance-tips`,                     lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/blog/tips/caustic-soda-dangers`,                    lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/blog/tips/water-saving-tips`,                       lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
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
