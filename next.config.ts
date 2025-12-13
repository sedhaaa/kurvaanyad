/** @type {import('next').NextConfig} */
const nextConfig = {
  // Itt engedélyezzük az összes képet a régi WP domainről ÉS az imgur-ról
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'accesstoparis.com', 
        port: '',
        pathname: '/**', 
      },
      {
        protocol: 'https',
        hostname: 'imgur.com', // A logó lapjának domainje
      },
      {
        protocol: 'https',
        hostname: 'i.imgur.com', // A logó közvetlen CDN forrása
      },
    ],
  },
};

module.exports = nextConfig;