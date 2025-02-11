/** @type {import('next').NextConfig} */
const withMDX = require('@next/mdx')({
  options: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
})

const nextConfig = {
  pageExtensions: ['ts', 'tsx', 'js', 'jsx', 'md', 'mdx'],
  trailingSlash: true,
  images: {
    domains: [
      'images.pexels.com',
      'images.unsplash.com'
    ],
    formats: ['image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    minimumCacheTTL: 60,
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
    styledComponents: true,
    removeConsole: true,
  },
  // הגדרות עבור דפים סטטיים
  output: 'standalone',
  distDir: '.next',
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
    config.resolve.preserveSymlinks = true;
    config.module = {
      ...config.module,
      rules: [
        ...config.module.rules,
        {
          test: /\.(tsx|ts|js|jsx|md|mdx)$/,
          use: [
            {
              loader: 'string-replace-loader',
              options: {
                multiple: [
                  {
                    search: '/Hidden-leak',
                    replace: '/hidden-leak',
                    flags: 'g'
                  },
                  {
                    search: '/Liquidity-certified',
                    replace: '/liquidity-certified',
                    flags: 'g'
                  }
                ]
              }
            }
          ]
        }
      ]
    };
    config.optimization = {
      ...config.optimization,
      minimize: true,
      splitChunks: {
        chunks: 'all',
        minSize: 20000,
        maxSize: 244000,
      }
    };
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
        destination: '/plumbing/water-heaters',
        permanent: true,
      },
      {
        source: '/תיקון-ניאגרות-סמויות-כל-מה-שחשוב-לדעת',
        destination: '/plumbing/water-heaters',
        permanent: true,
      },
      {
        source: '/תיקון-ברזים-וניאגרות',
        destination: '/plumbing/concealed-tank',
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