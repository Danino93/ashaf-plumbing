/** @type {import('next').NextConfig} */
const withMDX = require('@next/mdx')({
  options: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
})

const nextConfig = {
  turbopack: {
    root: __dirname,
  },
  pageExtensions: ['ts', 'tsx', 'js', 'jsx', 'md', 'mdx'],
  compress: true,
  poweredByHeader: false,
  reactStrictMode: false,
  // next-mdx-remote מופיע ברשימת החבילות החיצוניות של Next בשרת, ואז הוא טוען עותק React אחר
  // ("Invalid hook call"). בבנדל הוא משתמש באותו React — וכך גוף מאמרי הבלוג מרונדר בשרת.
  transpilePackages: ['next-mdx-remote'],
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.pexels.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,
  },
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['@mui/icons-material', '@mui/material'],
  },
  eslint: {
    // מתעלם מבדיקות ESLint בזמן הבילד
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  compiler: {
    styledComponents: true
  },
  // הגדרות עבור דפים סטטיים
  output: 'standalone',
  // הגדרות עבור קומפוננטות בצד הלקוח
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        module: false,
        path: false,
      };
    }
    return config;
  },
  // הוספת הגדרות redirects
  async redirects() {
    return [
      {
        source: '/קצת-עלינו',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/צור-קשר',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/גלריה',
        destination: '/gallery',
        permanent: true,
      },
      {
        source: '/אינסטלציה',
        destination: '/plumbing',
        permanent: true,
      },
      {
        source: '/איתור-נזילות',
        destination: '/leak-detection',
        permanent: true,
      },
      {
        source: '/מחירים',
        destination: '/pricing',
        permanent: true,
      },
      {
        source: '/בלוג',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/מבצעים',
        destination: '/hotdeals',
        permanent: true,
      },
      {
        source: '/דוד-שמש',
        destination: '/water-heaters',
        permanent: true,
      },
      {
        source: '/נגישות',
        destination: '/accessibility',
        permanent: true,
      },
      {
        source: '/איתור-נזילות/איתור-נזילות-במצלמה-טרמית',
        destination: '/leak-detection/thermal-camera',
        permanent: true,
      },
      {
        source: '/איתור-נזילות/איתור-נזילות-במצלמה-תרמית',
        destination: '/leak-detection/thermal-camera',
        permanent: true,
      },
      {
        source: '/צילום-קווי-ביוב-במצלמה-סיב-אופטי',
        destination: '/leak-detection/fiber-optic',
        permanent: true,
      },
      {
        source: '/צילום-קווי-ביוב-עם-מצלמת-סיב-אופטי',
        destination: '/leak-detection/fiber-optic',
        permanent: true,
      },
      {
        source: '/איתור-נזילות/איתור-רטיבות',
        destination: '/leak-detection/moisture',
        permanent: true,
      },
      {
        source: '/איתור-נזילות/ייבוש תת-רצפתי',
        destination: '/leak-detection/underfloor-drying',
        permanent: true,
      },
      {
        source: '/איתור-נזילות/איתור-נזילות-בחצר',
        destination: '/leak-detection/yard-leak',
        permanent: true,
      },
      {
        source: '/איתור-נזילות/איתור-תוואי-צנרת',
        destination: '/leak-detection/pipe-route',
        permanent: true,
      },
      {
        source: '/איתור-נזילות/איתור-נזילות-ללא-שבירות-והריסות',
        destination: '/leak-detection/non-destructive',
        permanent: true,
      },
      {
        source: '/השירותים-שלנו/אזור-שירות/אינסטלטור-בחיפה',
        destination: '/plumbing/areas/haifa',
        permanent: true,
      },
      {
        source: '/השירותים-שלנו/אזור-שירות/איתור-נזילות-בחיפה',
        destination: '/leak-detection/service-areas/haifa',
        permanent: true,
      },
      {
        source: '/השירותים-שלנו/אזור-שירות/אינסטלטור-בנהריה',
        destination: '/plumbing/areas/nahariya',
        permanent: true,
      },
      {
        source: '/השירותים-שלנו/אזור-שירות/איתור-נזילות-בנהריה',
        destination: '/leak-detection/service-areas/nahariya',
        permanent: true,
      },
      {
        source: '/השירותים-שלנו/אזור-שירות/אינסטלטור-בכרמיאל',
        destination: '/plumbing/areas/karmiel',
        permanent: true,
      },
      {
        source: '/השירותים-שלנו/אזור-שירות/איתור-נזילות-בכרמיאל',
        destination: '/leak-detection/service-areas/karmiel',
        permanent: true,
      },
      {
        source: '/השירותים-שלנו/אזור-שירות/אינסטלטור-בטבעון',
        destination: '/plumbing/areas/tivon',
        permanent: true,
      },
      {
        source: '/השירותים-שלנו/אזור-שירות/איתור-נזילות-בטבעון',
        destination: '/leak-detection/service-areas/tivon',
        permanent: true,
      },
      {
        source: '/השירותים-שלנו/אזור-שירות/אינסטלטור-בעכו',
        destination: '/plumbing/areas/akko',
        permanent: true,
      },
      {
        source: '/השירותים-שלנו/אזור-שירות/איתור-נזילות-בעכו',
        destination: '/leak-detection/service-areas/akko',
        permanent: true,
      },
      {
        source: '/השירותים-שלנו/אזור-שירות/אינסטלטור-בנשר',
        destination: '/plumbing/areas/nesher',
        permanent: true,
      },
      // כתובות וורדפרס ישנות נוספות (דוח הסריקה 18.11, בעיה 10)
      {
        source: '/איתור-נזילות-בחיפה',
        destination: '/leak-detection/service-areas/haifa',
        permanent: true,
      },
      {
        source: '/איתור נזילות',
        destination: '/leak-detection',
        permanent: true,
      },
      {
        source: '/אינסטלטור-בקריית-אתא',
        destination: '/plumbing/areas/krayot',
        permanent: true,
      },
      {
        source: '/אינסטלטור/אזור-שירות/אינסטלטור-בחיפה',
        destination: '/plumbing/areas/haifa',
        permanent: true,
      },
      {
        source: '/אינסטלטור/אזור-שירות/איתור-נזילות-בחיפה',
        destination: '/leak-detection/service-areas/haifa',
        permanent: true,
      },
      {
        source: '/אינסטלטור/אזור-שירות/אינסטלטור-בנהריה',
        destination: '/plumbing/areas/nahariya',
        permanent: true,
      },
      {
        source: '/אינסטלטור/אזור-שירות/איתור-נזילות-בנהריה',
        destination: '/leak-detection/service-areas/nahariya',
        permanent: true,
      },
      {
        source: '/אינסטלטור/אזור-שירות/אינסטלטור-בכרמיאל',
        destination: '/plumbing/areas/karmiel',
        permanent: true,
      },
      {
        source: '/אינסטלטור/אזור-שירות/איתור-נזילות-בכרמיאל',
        destination: '/leak-detection/service-areas/karmiel',
        permanent: true,
      },
      {
        source: '/אינסטלטור/אזור-שירות/אינסטלטור-בטבעון',
        destination: '/plumbing/areas/tivon',
        permanent: true,
      },
      {
        source: '/אינסטלטור/אזור-שירות/איתור-נזילות-בטבעון',
        destination: '/leak-detection/service-areas/tivon',
        permanent: true,
      },
      {
        source: '/אינסטלטור/אזור-שירות/אינסטלטור-בעכו',
        destination: '/plumbing/areas/akko',
        permanent: true,
      },
      {
        source: '/אינסטלטור/אזור-שירות/איתור-נזילות-בעכו',
        destination: '/leak-detection/service-areas/akko',
        permanent: true,
      },
      {
        source: '/אינסטלטור/אזור-שירות/אינסטלטור-בנשר',
        destination: '/plumbing/areas/nesher',
        permanent: true,
      },
      // אותן כתובות בקידוד URL — בפרודקשן הנתיב מגיע מקודד
      {
        source: '/%D7%90%D7%99%D7%AA%D7%95%D7%A8-%D7%A0%D7%96%D7%99%D7%9C%D7%95%D7%AA-%D7%91%D7%97%D7%99%D7%A4%D7%94',
        destination: '/leak-detection/service-areas/haifa',
        permanent: true,
      },
      {
        source: '/%D7%90%D7%99%D7%AA%D7%95%D7%A8%20%D7%A0%D7%96%D7%99%D7%9C%D7%95%D7%AA',
        destination: '/leak-detection',
        permanent: true,
      },
      {
        source: '/%D7%90%D7%99%D7%A0%D7%A1%D7%98%D7%9C%D7%98%D7%95%D7%A8-%D7%91%D7%A7%D7%A8%D7%99%D7%99%D7%AA-%D7%90%D7%AA%D7%90',
        destination: '/plumbing/areas/krayot',
        permanent: true,
      },
      {
        source: '/%D7%90%D7%99%D7%A0%D7%A1%D7%98%D7%9C%D7%98%D7%95%D7%A8/%D7%90%D7%96%D7%95%D7%A8-%D7%A9%D7%99%D7%A8%D7%95%D7%AA/%D7%90%D7%99%D7%A0%D7%A1%D7%98%D7%9C%D7%98%D7%95%D7%A8-%D7%91%D7%97%D7%99%D7%A4%D7%94',
        destination: '/plumbing/areas/haifa',
        permanent: true,
      },
      {
        source: '/%D7%90%D7%99%D7%A0%D7%A1%D7%98%D7%9C%D7%98%D7%95%D7%A8/%D7%90%D7%96%D7%95%D7%A8-%D7%A9%D7%99%D7%A8%D7%95%D7%AA/%D7%90%D7%99%D7%AA%D7%95%D7%A8-%D7%A0%D7%96%D7%99%D7%9C%D7%95%D7%AA-%D7%91%D7%97%D7%99%D7%A4%D7%94',
        destination: '/leak-detection/service-areas/haifa',
        permanent: true,
      },
      {
        source: '/%D7%90%D7%99%D7%A0%D7%A1%D7%98%D7%9C%D7%98%D7%95%D7%A8/%D7%90%D7%96%D7%95%D7%A8-%D7%A9%D7%99%D7%A8%D7%95%D7%AA/%D7%90%D7%99%D7%A0%D7%A1%D7%98%D7%9C%D7%98%D7%95%D7%A8-%D7%91%D7%A0%D7%94%D7%A8%D7%99%D7%94',
        destination: '/plumbing/areas/nahariya',
        permanent: true,
      },
      {
        source: '/%D7%90%D7%99%D7%A0%D7%A1%D7%98%D7%9C%D7%98%D7%95%D7%A8/%D7%90%D7%96%D7%95%D7%A8-%D7%A9%D7%99%D7%A8%D7%95%D7%AA/%D7%90%D7%99%D7%AA%D7%95%D7%A8-%D7%A0%D7%96%D7%99%D7%9C%D7%95%D7%AA-%D7%91%D7%A0%D7%94%D7%A8%D7%99%D7%94',
        destination: '/leak-detection/service-areas/nahariya',
        permanent: true,
      },
      {
        source: '/%D7%90%D7%99%D7%A0%D7%A1%D7%98%D7%9C%D7%98%D7%95%D7%A8/%D7%90%D7%96%D7%95%D7%A8-%D7%A9%D7%99%D7%A8%D7%95%D7%AA/%D7%90%D7%99%D7%A0%D7%A1%D7%98%D7%9C%D7%98%D7%95%D7%A8-%D7%91%D7%9B%D7%A8%D7%9E%D7%99%D7%90%D7%9C',
        destination: '/plumbing/areas/karmiel',
        permanent: true,
      },
      {
        source: '/%D7%90%D7%99%D7%A0%D7%A1%D7%98%D7%9C%D7%98%D7%95%D7%A8/%D7%90%D7%96%D7%95%D7%A8-%D7%A9%D7%99%D7%A8%D7%95%D7%AA/%D7%90%D7%99%D7%AA%D7%95%D7%A8-%D7%A0%D7%96%D7%99%D7%9C%D7%95%D7%AA-%D7%91%D7%9B%D7%A8%D7%9E%D7%99%D7%90%D7%9C',
        destination: '/leak-detection/service-areas/karmiel',
        permanent: true,
      },
      {
        source: '/%D7%90%D7%99%D7%A0%D7%A1%D7%98%D7%9C%D7%98%D7%95%D7%A8/%D7%90%D7%96%D7%95%D7%A8-%D7%A9%D7%99%D7%A8%D7%95%D7%AA/%D7%90%D7%99%D7%A0%D7%A1%D7%98%D7%9C%D7%98%D7%95%D7%A8-%D7%91%D7%98%D7%91%D7%A2%D7%95%D7%9F',
        destination: '/plumbing/areas/tivon',
        permanent: true,
      },
      {
        source: '/%D7%90%D7%99%D7%A0%D7%A1%D7%98%D7%9C%D7%98%D7%95%D7%A8/%D7%90%D7%96%D7%95%D7%A8-%D7%A9%D7%99%D7%A8%D7%95%D7%AA/%D7%90%D7%99%D7%AA%D7%95%D7%A8-%D7%A0%D7%96%D7%99%D7%9C%D7%95%D7%AA-%D7%91%D7%98%D7%91%D7%A2%D7%95%D7%9F',
        destination: '/leak-detection/service-areas/tivon',
        permanent: true,
      },
      {
        source: '/%D7%90%D7%99%D7%A0%D7%A1%D7%98%D7%9C%D7%98%D7%95%D7%A8/%D7%90%D7%96%D7%95%D7%A8-%D7%A9%D7%99%D7%A8%D7%95%D7%AA/%D7%90%D7%99%D7%A0%D7%A1%D7%98%D7%9C%D7%98%D7%95%D7%A8-%D7%91%D7%A2%D7%9B%D7%95',
        destination: '/plumbing/areas/akko',
        permanent: true,
      },
      {
        source: '/%D7%90%D7%99%D7%A0%D7%A1%D7%98%D7%9C%D7%98%D7%95%D7%A8/%D7%90%D7%96%D7%95%D7%A8-%D7%A9%D7%99%D7%A8%D7%95%D7%AA/%D7%90%D7%99%D7%AA%D7%95%D7%A8-%D7%A0%D7%96%D7%99%D7%9C%D7%95%D7%AA-%D7%91%D7%A2%D7%9B%D7%95',
        destination: '/leak-detection/service-areas/akko',
        permanent: true,
      },
      {
        source: '/%D7%90%D7%99%D7%A0%D7%A1%D7%98%D7%9C%D7%98%D7%95%D7%A8/%D7%90%D7%96%D7%95%D7%A8-%D7%A9%D7%99%D7%A8%D7%95%D7%AA/%D7%90%D7%99%D7%A0%D7%A1%D7%98%D7%9C%D7%98%D7%95%D7%A8-%D7%91%D7%A0%D7%A9%D7%A8',
        destination: '/plumbing/areas/nesher',
        permanent: true,
      },
      {
        source: '/אינסטלציה/פתיחת-סתימות',
        destination: '/plumbing/blockages',
        permanent: true,
      },
      {
        source: '/פתיחת-סתימות',
        destination: '/plumbing/blockages',
        permanent: true,
      },
      {
        source: '/אינסטלציה/שיפוץ-חדר-אמבטיה',
        destination: '/plumbing/shower-renovation',
        permanent: true,
      },
      {
        source: '/הגברת-לחץ',
        destination: '/plumbing/water-pressure',
        permanent: true,
      },
      {
        source: '/תיקוןהתקנת-דודים',
        destination: '/water-heaters',
        permanent: true,
      },
      {
        source: '/תיקון-ניאגרות-סמויות-כל-מה-שחשוב-לדעת',
        destination: '/plumbing/concealed-tank',
        permanent: true,
      },
      {
        source: '/תיקון-ברזים-וניאגרות',
        destination: '/plumbing/faucets',
        permanent: true,
      },
      {
        source: '/אינסטלטור-בחיפה-והקריות-כך-תמנעו-מהפת',
        destination: '/plumbing/areas/haifa',
        permanent: true,
      }
    ]
  },
}

module.exports = withMDX(nextConfig)
