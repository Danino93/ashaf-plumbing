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
}

module.exports = withMDX(nextConfig) 