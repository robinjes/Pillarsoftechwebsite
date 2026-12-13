/** @type {import('next').NextConfig} */
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const cloudinaryCloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME?.trim()
let supabasePattern = null

if (supabaseUrl) {
  try {
    const parsed = new URL(supabaseUrl)
    if (parsed.protocol === 'https:' || (parsed.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(parsed.hostname))) {
      supabasePattern = {
        protocol: parsed.protocol.slice(0, -1),
        hostname: parsed.hostname,
        pathname: '/storage/v1/object/**',
      }
    }
  } catch {
    supabasePattern = null
  }
}

// Private draft previews are written as `page.dev.tsx`. Only `next dev` treats
// that extension as a route, so a production build (including hosted preview
// deployments) contains no route, server code, or assets for a draft.
const developmentOnlyPageExtensions = process.env.NODE_ENV === 'development' ? ['dev.tsx'] : []

const nextConfig = {
  poweredByHeader: false,
  pageExtensions: [...developmentOnlyPageExtensions, 'tsx', 'ts', 'jsx', 'js'],
  transpilePackages: ['playcaptcha'],
  async redirects() {
    return [
      { source: '/events/career-panel-granada', destination: '/careerpanel', permanent: true },
      { source: '/events/wildcat-tank-pt-2', destination: '/wildcattankwinter', permanent: true },
    ]
  },
  async rewrites() {
    return [
      { source: '/careerpanel', destination: '/events/career-panel-granada' },
      { source: '/wildcattankwinter', destination: '/events/wildcat-tank-pt-2' },
    ]
  },
  images: {
    remotePatterns: [
      ...(cloudinaryCloudName ? [{
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: `/${cloudinaryCloudName}/image/upload/**`,
      }] : []),
      ...(supabasePattern ? [supabasePattern] : []),
    ],
    contentDispositionType: 'attachment',
    formats: ['image/webp', 'image/avif'],
  },
}

module.exports = nextConfig
