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
}

module.exports = withMDX(nextConfig)