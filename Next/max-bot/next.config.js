/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: process.env.NODE_ENV === 'production' ? '/max-bot' : '', // если используете GitHub Pages с custom domain
  assetPrefix: process.env.NODE_ENV === 'production' ? '/max-bot/' : '',
  images: {
    unoptimized: true
  },
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY,
  }
}

module.exports = nextConfig