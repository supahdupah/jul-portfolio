import type { NextConfig } from 'next'

const basePath = process.env.BASE_PATH || ''

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  devIndicators: false,
  images: {
    unoptimized: true,
  },
}

export default nextConfig
