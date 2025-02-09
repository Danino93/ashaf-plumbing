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
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    formats: ['image/webp', 'image/avif'],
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
  },
  // הגדרות עבור דפים סטטיים
  output: 'standalone',
  // אופטימיזציה של טעינת דפים
  swcMinify: true,
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  // אופטימיזציה של בקשות רשת
  experimental: {
    optimizeCss: true,
    scrollRestoration: true,
    optimizePackageImports: ['@mui/icons-material', '@mui/material', 'lodash'],
  },
  // אופטימיזציה של webpack
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        module: false,
        path: false,
      };
    }
    // אופטימיזציה בסיסית של webpack
    if (!isServer) {
      config.optimization = {
        ...config.optimization,
        splitChunks: {
          chunks: 'all',
        }
      }
    }
    return config;
  },
}

module.exports = withMDX(nextConfig)