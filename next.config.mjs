/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/services/graphic-designing',
        destination: '/services/branding',
        permanent: true,
      },
      {
        source: '/services/business-consultancy',
        destination: '/services/digital-business-growth',
        permanent: true,
      },
      {
        source: '/services/custom-software-development',
        destination: '/services/web-development',
        permanent: true,
      },
      {
        source: '/services/ecommerce-solutions',
        destination: '/services/web-development',
        permanent: true,
      },
    ]
  },
  images: {
    domains: ['localhost', 'ignisis.solutions'], // Add your domain later
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
}

export default nextConfig
