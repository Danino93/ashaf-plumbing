/** @type {import('next').NextConfig} */
const withMDX = require('@next/mdx')({
  options: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
})

const nextConfig = {
  pageExtensions: ['ts', 'tsx', 'js', 'jsx', 'md', 'mdx'],
  images: {
    domains: [
      'images.pexels.com',
      'images.unsplash.com'
    ],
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
        source: '/אודות',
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
        source: '/השירותים-שלנו/אזור-שירות/אינסטלטור-בחיפה',
        destination: '/plumbing/areas/haifa',
        permanent: true,
      },
      {
        source: '/אינסטלציה/פתיחת-סתימות',
        destination: '/plumbing/blockages',
        permanent: true,
      },
    ]
  },
}

module.exports = withMDX(nextConfig)