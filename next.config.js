/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.pexels.com' },
      { protocol: 'https', hostname: 'holeinthedonut.com' },
      { protocol: 'https', hostname: 'api-www.louvre.fr' },
      { protocol: 'https', hostname: 'img.goodfon.com' },
      { protocol: 'https', hostname: 'images.locationscout.net' },
      { protocol: 'https', hostname: 'cdn-imgix.headout.com' },
      { protocol: 'https', hostname: 'media.tacdn.com' },
      { protocol: 'https', hostname: 'www.marble-sculpture.com' },
      { protocol: 'https', hostname: 'encrypted-tbn0.gstatic.com' },
      { protocol: 'https', hostname: 'i.imgur.com' }, // A logóhoz
    ],
  },
};

module.exports = nextConfig;